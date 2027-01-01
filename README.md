# وصفات ماما

A private Arabic recipe app. The repository is private, and the website asks for a password before it sends any recipe or photo.

## Put it online (free)

1. Go to https://vercel.com/new and sign in with GitHub.
2. Pick this repository and tap **Import**.
3. Under **Environment Variables**, add `APP_PASSWORD` and type a long family password.
4. Tap **Deploy**.

To change the password, edit `APP_PASSWORD` in Vercel → Settings → Environment Variables, then redeploy. Everyone has to sign in again.

## Files

- `public/recipes.js`: all the recipes. Add or correct them here.
- `public/pages/`: photos of the notebook pages.
- `public/index.html`: the app.
- `middleware.js`: the password lock.
