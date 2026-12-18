# Memorial site

Static front end (`public/`) + Vercel Functions (`api/`) + a **private** Vercel Blob store. No guest accounts.

## Deploy (about 10 minutes)
1. Put this folder in a new GitHub repo (or run `npx vercel` inside it).
2. In Vercel: **Add New > Project**, import the repo, deploy.
3. In the project: **Storage > Create > Blob**, choose **Private**, connect it to the project (this adds `BLOB_READ_WRITE_TOKEN`).
4. **Settings > Environment Variables**, add (Production), then redeploy:
   - `ADMIN_CODE`: your code (sees everything, approves, deletes, downloads)
   - `WIFE_CODE`: her code (opens only her letters)
   - `CHILD1_CODE`, `CHILD2_CODE`: one code per child (opens only that child’s letters)
   - `SESSION_SECRET`: any long random string
   Use long passphrases, and keep the codes out of email and chat where you can.
5. **Settings > Domains**: add a custom domain (e.g. inmemoryof-name.com). That is your permanent address.
6. Edit the names and dates in the `CFG` block at the top of the script in `public/index.html`. Optional: add `public/portrait.jpg`.
7. Open `/#family`, sign in with `ADMIN_CODE`, go to **Archive & QR** and save the QR image for printing.

## Notes
- Private memories and letters are never public: media is served only through `/api/media` after a permission check.
- Turn on Vercel Firewall rate limiting for `/api/submit`, `/api/upload` and `/api/family` to slow down spam and code guessing.
- Download the archive zip regularly (large videos are packed in your browser, so use a laptop).
