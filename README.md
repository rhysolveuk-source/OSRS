# Rhysolve's road to raids

An illustrated Old School RuneScape ironman guide that keeps its ticks on the server and updates as you play.
It runs on Cloudflare's free plan as one Worker.

## Put it online

1. In the [Cloudflare dashboard](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create), choose **Create application**, then **GitHub**, and pick this repository.
2. Set the project name to `osrs`. It must match `name` in `wrangler.jsonc`. Leave the build command empty and the deploy command as `npx wrangler deploy`.
3. Press **Save and Deploy**. Every later push to `main` deploys by itself.
4. In the Worker, open **Settings**, then **Variables and Secrets**. Add a **Secret** named `EDIT_PASSWORD` with a 4-digit PIN as its value, and deploy.
5. Open the `workers.dev` address and sign in with that PIN.

Never put the PIN or the Dink address in this repository.

## Connect Dink

Sign in on the site and open **Dink setup**. It has a button that copies ready-made settings, and the steps to import them in RuneLite.

## How it works

- `public/` is the page. `data.js` holds the guide's content. Box ids must never change, because saved ticks use them.
- `src/worker.js` handles sign-in, ticks and Dink. One Durable Object stores everything.
- `src/match.js` turns Dink messages into ticks, using the names in `src/guide-map.js`.
- Levels come from the official hiscores every 15 minutes, and from Dink when you log in or level up.
- Anyone with the link can view the page. Only someone signed in can change ticks or see the Dink address.
- Wrong PINs are limited to 5 an hour for each visitor and 20 a day for the whole site. Changing the PIN resets the count and signs every device out.
- WikiSync is not used, because the wiki asks other projects not to.

## Work on it

```
npm install
echo 'EDIT_PASSWORD="1234"' > .dev.vars
npm run dev
npm test
```

## Credits

Quest order is a personal remix of [ironman.guide](https://ironman.guide/quests) by @OzirisLoL. Requirements come from the [OSRS Wiki](https://oldschool.runescape.wiki). Item images © Jagex, through the OSRS Wiki (CC BY-NC-SA 3.0), OSRSBox and RuneLite. This is a fan project, not made by Jagex.
