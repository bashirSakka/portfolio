# Putting the portfolio and demos online

One domain, two hosts:

| Address | What | Where |
|---|---|---|
| `yourdomain.com` | Portfolio | Cloudflare Pages (free) |
| `demos.yourdomain.com/musaed` | Musaed | Paid cPanel hosting |
| `demos.yourdomain.com/blog` | Bashir Blog | Paid cPanel hosting |
| `demos.yourdomain.com/toyup` | ToyUp | Paid cPanel hosting |

The three demos share one subdomain and one upload, but each has its own database. Button names may differ slightly between providers.

## 1. Buy the domain and hosting

Before paying for hosting, check that the plan has:

- cPanel, PHP 8.3 and MySQL or MariaDB
- at least 1 subdomain and 3 databases
- free SSL (often called AutoSSL)
- a renewal price you are happy with (the first-year price is usually lower)

Give the host `yourdomain.com` as the account's main domain, even though the portfolio lives elsewhere.

## 2. Put the portfolio on Cloudflare

1. Merge the finished portfolio into the `main` branch on GitHub. The admin panel saves to `main`, so that is the branch to publish.
2. In Cloudflare, add `yourdomain.com` on the free plan. Where you bought the domain, change the nameservers to the two Cloudflare gives you.
3. Create a Pages project from the `bashirSakka/portfolio` repo:
   - Production branch: `main`
   - Build command: `npm run build`
   - Output folder: `dist`
4. In the project's custom domains, add `yourdomain.com`.

## 3. Point `demos` at the paid hosting

1. In cPanel, open **Domains** and create `demos.yourdomain.com` with its own folder, for example `/demos`.
2. Copy the server's IP address from cPanel (usually "Shared IP Address").
3. In Cloudflare's DNS page, add a record: type `A`, name `demos`, value that IP address, proxy **off** ("DNS only"). With the proxy off, the host can issue its own SSL certificate.

## 4. Build the demo package

Start Laragon's MySQL, then run this from the portfolio folder with your real domain:

```powershell
python deploy/build.py yourdomain.com
```

Enter the main domain only; the script adds `demos.` itself. These files appear in `deploy/out/`, which git ignores:

- `demos.zip`: all three sites
- `musaed.sql`, `blog.sql`, `toyup.sql`: one database each
- `PASSWORDS.txt`: new admin passwords for the blog and ToyUp. Keep it private and never upload it.

Each build makes new passwords, so always use files from the same build.

## 5. Create the databases

In cPanel, do this once for each of Musaed, the blog and ToyUp:

1. **MySQL Databases**: create a database and a user with a strong password, then add the user to the database with all privileges.
2. **phpMyAdmin**: open the new, empty database and import the matching `.sql` file.

## 6. Upload the sites

1. In **File Manager**, turn on **Show Hidden Files**.
2. Upload `demos.zip` into the `demos` folder and extract it there. You should see `musaed`, `blog`, `toyup` and `.htaccess`. Delete the zip from the server.
3. Replace each `CHANGE_ME` with that site's database name, user and password:
   - `musaed/Config/config.local.php`
   - `blog/src/app/core/config.local.php`
   - `toyup/wp-config.php`
4. **MultiPHP Manager**: set `demos.yourdomain.com` to PHP 8.3.
5. Check that these PHP extensions are on: `pdo_mysql`, `mysqli`, `mbstring`, `fileinfo`, `gd`, `intl`, `curl`.
6. **SSL/TLS Status**: run AutoSSL. When it finishes, turn on **Force HTTPS Redirect** under Domains.

## 7. Check everything

- [ ] `yourdomain.com` shows the portfolio
- [ ] `demos.yourdomain.com` sends you to the portfolio
- [ ] `/musaed`: sign in with the details shown on its login page. Search works, and deleting something shows the read-only message.
- [ ] `/musaed/Config/config.local.php` says Forbidden
- [ ] `/blog`: the home page loads, and you can sign in with the details in `PASSWORDS.txt`
- [ ] `/toyup`: the shop, a product, the cart and the checkout load, and you can sign in at `/toyup/wp-admin/`

Then add the three links to the portfolio's projects.

## Good to know

- **Updating a demo later:** upload only the changed files. Extracting a new `demos.zip` over the old one resets the three settings files to `CHANGE_ME`.
- **Musaed** is read-only and uses made-up people. Never import the real database into it.
- **Blog** visitors can sign up and comment, so look in now and then for spam.
- **ToyUp** is hidden from search engines because it is a demo shop. Keep WordPress and WooCommerce updated.
- The build only reads your local databases. Readers' names, emails, birthdays and photos are removed from the blog copy; posts and comment text are kept as they are.
