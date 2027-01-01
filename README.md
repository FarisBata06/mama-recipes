# وصفات ماما

A private Arabic recipe app. The repository is private, and the website asks for a password before it sends any recipe or photo.

## Set up on Vercel

1. **Password (required).** Settings → Environment Variables: add `APP_PASSWORD`.
2. **Storage (needed so added and edited recipes show on every phone).** Storage → Create → Blob → access **Private** → connect it to this project. Without it, new recipes stay on the phone that wrote them.
3. **AI helper (optional, paid per use).** Environment Variables: add `ANTHROPIC_API_KEY`. It answers any substitution question and types out recipes from photos. Questions and the photos you ask it to read are sent to Anthropic. Without it, the built-in substitution guide still works.

Redeploy after changing any of these.

## Files

- `public/recipes.js`: the recipes typed from the notebook. Once a recipe is edited in the app, the app's version is the one shown.
- `public/pages/`: photos of the notebook pages.
- `public/kitchen.js`: ingredient names and the substitution guide.
- `public/logic.js`: search, scaling, timers and ingredient matching.
- `public/app.js`, `public/style.css`, `public/index.html`: the app.
- `api/`: saving recipes and photos, and the AI helper.
- `middleware.js`: the password lock.
