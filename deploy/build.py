"""Build the upload package for the three demo sites (Musaed, Bashir Blog, ToyUp).

Usage:  python deploy/build.py example.com
Makes demos.zip (demos.example.com/musaed, /blog and /toyup) and one .sql per site in deploy/out/.

Local databases are only read. Clean-up of private data happens in a temporary MySQL server
that is deleted at the end.
"""
import re, secrets, shutil, socket, subprocess, sys, tempfile, time, zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

LARAGON = Path("C:/laragon")
MYSQL = LARAGON / "bin/mysql/mysql-8.4.3-winx64/bin"
PHP = next((LARAGON / "bin/php").glob("*/php.exe"))
WP_CLI = LARAGON / "bin/wp-cli/wp-cli.phar"
BLOG = LARAGON / "www/Blog_System"
TOYUP = LARAGON / "www/toyshop-wp"
MUSAED = Path(__file__).resolve().parents[2] / "Furqan1"  # the repo keeps its old name
LOCAL_PORT = 3308
OUT = Path(__file__).resolve().parent / "out"


def run(cmd, **kw):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, **kw)
    if r.returncode:
        sys.exit(f"Failed: {Path(str(cmd[0])).name}\n{r.stderr.decode('utf-8', 'replace')}")
    return r.stdout


def dump(port, db, *extra):
    sql = run([MYSQL / "mysqldump.exe", "-h127.0.0.1", f"-P{port}", "-uroot", "--single-transaction",
               "--no-tablespaces", "--set-gtid-purged=OFF", "--default-character-set=utf8mb4", *extra, db])
    # Shared hosts often run MariaDB, which may not know MySQL 8's default collation.
    return sql.replace(b"utf8mb4_0900_ai_ci", b"utf8mb4_unicode_ci")


def sql(port, text, db=None):
    if isinstance(text, str):
        text = text.encode("utf-8")
    cmd = [MYSQL / "mysql.exe", "-h127.0.0.1", f"-P{port}", "-uroot", "--default-character-set=utf8mb4", "-N"]
    return run(cmd + ([db] if db else []), input=text).decode("utf-8")


def start_mysql(tmp):
    """Start an empty, private MySQL server and return (process, port)."""
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        port = s.getsockname()[1]
    data = tmp / "mysql"
    base = [MYSQL / "mysqld.exe", "--no-defaults", f"--datadir={data}"]
    run(base + ["--initialize-insecure"])
    proc = subprocess.Popen([str(c) for c in base + [f"--port={port}", "--bind-address=127.0.0.1", "--mysqlx=OFF"]],
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(240):
        if proc.poll() is not None:
            sys.exit("Temporary MySQL stopped while starting")
        ok = subprocess.run([str(MYSQL / "mysqladmin.exe"), "-h127.0.0.1", f"-P{port}", "-uroot", "ping"],
                            capture_output=True).returncode == 0
        if ok:
            return proc, port
        time.sleep(0.25)
    proc.kill()
    sys.exit("Temporary MySQL did not start")


def make_zip(target, files):
    """files: iterable of (path on disk or bytes, name in the zip)"""
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        for src, name in files:
            info = zipfile.ZipInfo(name, time.localtime()[:6]) if isinstance(src, bytes) else zipfile.ZipInfo.from_file(src, name)
            info.compress_type = zipfile.ZIP_DEFLATED
            # Readable by the web server: with Python's default (0600) it ignores .htaccess files.
            info.external_attr = 0o100644 << 16
            z.writestr(info, src if isinstance(src, bytes) else src.read_bytes(), compresslevel=6)


def tree(root, sub="", skip=lambda rel: False):
    for p in sorted((root / sub).rglob("*")):
        rel = p.relative_to(root).as_posix()
        if p.is_file() and not skip(rel):
            yield p, rel


def build_musaed(port, domain):
    schema = (MUSAED / "database/schema.sql").read_text("utf-8")
    # The host creates the database, and its user may not create others.
    schema = re.sub(r"CREATE DATABASE.*?;|USE `furqan`;", "", schema, flags=re.S)
    data = "\n".join((MUSAED / f"database/{n}.sql").read_text("utf-8") for n in ("seed", "demo"))
    full = schema + "\n" + data
    sql(port, "CREATE DATABASE musaed")
    sql(port, full, "musaed")  # proves the import works
    (OUT / "musaed.sql").write_text(full, "utf-8", newline="\n")

    files = []
    for folder in ("Assets", "Components", "Config", "Controller", "Lang", "Model", "Views",
                   "node_modules/bootstrap/dist", "node_modules/bootstrap-icons/font"):
        files += tree(MUSAED, folder, lambda r: r.endswith(("config.local.php", ".map")))
    files += [(MUSAED / n, n) for n in ("index.php", ".htaccess")]
    files.append(((MUSAED / "Config/config.local.example.php").read_bytes(), "Config/config.local.php"))
    return "", files


def build_blog(port, domain):
    sql(port, "CREATE DATABASE blog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
    sql(port, dump(LOCAL_PORT, "blog"), "blog")
    admin_pw = secrets.token_urlsafe(12)
    hashed = run([PHP, "-r", "echo password_hash($argv[1], PASSWORD_DEFAULT);", "--", admin_pw]).decode()
    sql(port, f"""
        -- Readers: no real names, emails, birthdays, bios or photos, and no working passwords.
        UPDATE comments c JOIN accounts a ON a.id = c.user_id
           SET c.author = CONCAT('Reader ', a.id) WHERE a.status <> 'admin' OR a.status IS NULL;
        UPDATE accounts SET name = CONCAT('Reader ', id), email = CONCAT('reader', id, '@example.com'),
               dob = '2000-01-01 12:00:00', bio = '', profession = 'Reader', avatar = NULL, pass = '!'
         WHERE status <> 'admin' OR status IS NULL;
        UPDATE accounts SET pass = '{hashed}', dob = '2000-01-01 12:00:00', avatar = NULL WHERE status = 'admin';
    """, "blog")
    (OUT / "blog.sql").write_bytes(dump(port, "blog"))
    admins = sql(port, "SELECT email FROM accounts WHERE status = 'admin'", "blog").split()

    files = list(tree(BLOG, "src", lambda r: r.endswith("config.local.php") or "/avatars/avatar_" in r))
    files += tree(BLOG, "vendor", lambda r: "/.git/" in r)
    files += [(BLOG / "index.php", "index.php"), (BLOG / ".htaccess", ".htaccess")]
    config = (BLOG / "src/app/core/config.local.example.php").read_text("utf-8")
    config = config.replace("blog.example.com", f"demos.{domain}/blog").replace("no-reply@example.com", f"no-reply@{domain}")
    files.append((config.encode(), "src/app/core/config.local.php"))
    return f"Bashir Blog  https://demos.{domain}/blog/Login\n  email: {' or '.join(admins)}\n  password: {admin_pw}\n", files


WP_HTACCESS = b"""# BEGIN WordPress
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]
RewriteBase /toyup/
RewriteRule ^index\\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /toyup/index.php [L]
</IfModule>
# END WordPress
"""


def build_toyup(port, domain, stage):
    def skip(rel):
        return (rel.startswith("wp-content/uploads/wc-logs/") and not rel.endswith((".htaccess", "index.html"))
                or re.match(r"wp-content/(upgrade|themes/(ipsum|twentytwentythree|twentytwentyfour))/", rel)
                or rel == "wp-config.php")

    config = (TOYUP / "wp-config.php").read_text("utf-8")
    config = re.sub(r"(define\(\s*'(?:AUTH|SECURE_AUTH|LOGGED_IN|NONCE)_(?:KEY|SALT)',\s*)'[^\n]*'",
                    lambda m: f"{m[1]}'{secrets.token_urlsafe(48)}'", config)

    def with_db(name, user, password, host):
        text = config
        for key, value in dict(DB_NAME=name, DB_USER=user, DB_PASSWORD=password, DB_HOST=host).items():
            text, n = re.subn(rf"define\(\s*'{key}',\s*'[^']*'\s*\)", f"define( '{key}', '{value}' )", text)
            assert n == 1, key
        return text

    files = list(tree(TOYUP, "", skip))
    for src, rel in files:
        dest = stage / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dest)
    (stage / "wp-config.php").write_text(with_db("toyup", "root", "", f"127.0.0.1:{port}"), "utf-8")

    sql(port, "CREATE DATABASE toyup CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
    sql(port, dump(LOCAL_PORT, "toyshop_wp"), "toyup")
    sql(port, """
        DELETE m FROM wp_postmeta m JOIN wp_posts p ON p.ID = m.post_id
         WHERE p.post_type IN ('toyshop_message', 'toyshop_subscriber');
        DELETE FROM wp_posts WHERE post_type IN ('toyshop_message', 'toyshop_subscriber');
        DELETE FROM wp_woocommerce_sessions;
        DELETE FROM wp_usermeta WHERE meta_key = 'session_tokens';
        DELETE FROM wp_options WHERE option_name LIKE '%\\_transient\\_%';
        DELETE FROM wp_options WHERE option_name = 'rewrite_rules'; -- WordPress rebuilds these on the first visit
        UPDATE wp_comments SET comment_author_IP = '';
        UPDATE wp_options SET option_value = '0' WHERE option_name = 'blog_public'; -- demo: keep out of search
    """, "toyup")
    admin_pw = secrets.token_urlsafe(12)
    wp = [PHP, "-d", "memory_limit=512M", WP_CLI, f"--path={stage}"]
    old, new = "http://localhost:8080", f"https://demos.{domain}/toyup"
    for a, b in ((old, new), (old.replace("/", "\\/"), new.replace("/", "\\/"))):  # plain, then escaped JSON
        run(wp + ["search-replace", a, b, "--all-tables-with-prefix", "--skip-plugins", "--skip-themes"])
    run(wp + ["user", "update", "admin", f"--user_pass={admin_pw}", "--skip-email", "--skip-plugins", "--skip-themes"])
    out = dump(port, "toyup")
    assert b"localhost:8080" not in out, "local address left in the ToyUp database"
    (OUT / "toyup.sql").write_bytes(out)

    live = with_db("CHANGE_ME", "CHANGE_ME", "CHANGE_ME", "localhost")
    live = live.replace("require_once ABSPATH . 'wp-settings.php';",
                        "define( 'DISALLOW_FILE_EDIT', true );\n\nrequire_once ABSPATH . 'wp-settings.php';")
    files += [(live.encode(), "wp-config.php"), (WP_HTACCESS, ".htaccess")]
    return f"ToyUp  https://demos.{domain}/toyup/wp-admin/\n  user: admin\n  password: {admin_pw}\n", files


def main():
    if len(sys.argv) != 2 or not re.fullmatch(r"[a-z0-9-]+(\.[a-z0-9-]+)+", sys.argv[1]):
        sys.exit("Usage: python deploy/build.py example.com")
    domain = sys.argv[1]
    OUT.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t:
        tmp = Path(t)
        proc, port = start_mysql(tmp)
        try:
            with ThreadPoolExecutor(3) as pool:
                jobs = {"musaed": pool.submit(build_musaed, port, domain), "blog": pool.submit(build_blog, port, domain),
                        "toyup": pool.submit(build_toyup, port, domain, tmp / "toyup")}
                built = {name: job.result() for name, job in jobs.items()}
        finally:
            subprocess.run([str(MYSQL / "mysqladmin.exe"), "-h127.0.0.1", f"-P{port}", "-uroot", "shutdown"],
                           capture_output=True)
            try:
                proc.wait(30)
            except subprocess.TimeoutExpired:
                proc.kill()
    # The bare demos address has no page of its own, so send visitors to the portfolio.
    root = f"Options -Indexes\nRedirectMatch 302 ^/$ https://{domain}/\n".encode()
    files = [(src, f"{name}/{rel}") for name, (_, site) in built.items() for src, rel in site]
    make_zip(OUT / "demos.zip", [(root, ".htaccess")] + files)
    (OUT / "PASSWORDS.txt").write_text("\n".join(n for n, _ in built.values() if n), "utf-8")
    for f in sorted(OUT.iterdir()):
        print(f"{f.name:15} {f.stat().st_size / 1e6:8.2f} MB")


if __name__ == "__main__":
    main()
