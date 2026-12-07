# QR puzzle hunt

A phone-first Vue 3 app for a birthday scavenger hunt. 34 QR codes are hidden around the house. Each scan opens an envelope with one jigsaw piece and a funny clue to the next hiding spot. The pieces stay scattered and turned so the player can't guess the prize, and the camera pieces always come last. When the last code is scanned, the puzzle snaps together into a purple phone with confetti.

## Edit the hunt

Everything you'll want to change is in [`src/hunt.config.js`](src/hunt.config.js):

| Field | What it is |
| --- | --- |
| `spot` | Where you hide that card. Only shown on the print page and in test mode. |
| `clue` | The riddle that sends the player to the next spot. The last one points to the real gift. |
| `tease` | Optional funny line for that code. Without it, one from `TEASES` is used. |
| `token` | The secret in the QR link. If you change it, reprint that card. |

The number of entries in `STEPS` is the number of QR codes and puzzle pieces. The puzzle re-cuts itself to match.

## The player's name

Greetings use the player's first name if you set one, and generic wording otherwise. The name is kept out of the repo:

- Locally, create `.env.local` with `VITE_PLAYER_NAME=Sam`. Git ignores it.
- For GitHub Pages, add a repository variable `PLAYER_NAME` under **Settings > Secrets and variables > Actions > Variables**. The deploy workflow passes it to the build.

## Secret organizer links

Add these after the app address:

- `#lab-q7x2` is test mode. A panel lets you scan the next code, undo, try an old or wrong code, jump to any step or the finale. It never touches the player's saved progress.
- `#print-k3m9` shows printable QR cards for every code, made for the address the app is running on. Print, cut along the dashed lines, and cut off the organizer strip before hiding each card.

You can change both codes in `hunt.config.js`.

## Run it

```bash
npm install
npm run dev      # opens on your network too, so you can try it on your phone
npm run build    # production build in dist/
```

## Publish

The workflow in `.github/workflows/deploy.yml` deploys to GitHub Pages on every push to `main`. Turn it on once under **Settings > Pages > Source: GitHub Actions**. GitHub Pages from a private repository needs a paid GitHub plan. On a free plan, make the repo public (the codes are random, so the clues stay hard to guess) or deploy `dist/` to Netlify, Vercel or Cloudflare Pages.

After it's online, open `<your address>#print-k3m9` and print the cards from there. Cards printed for another address won't open this app.

## Notes

- Progress is saved on the player's phone. Each code also implies every code before it, so progress holds up even if the browser forgets.
- The phone illustration is an original drawing with no brand logos.
