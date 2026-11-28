# Next Chyaa Is Pending

An illustrated storybook from Abi / Roh to Natasha. It follows nine familiar moments from college, from sitting together in class to making plans for the next chyaa.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Open the local address printed by Vite. On Windows PowerShell, use `npm.cmd` in place of `npm` if execution policy blocks `npm.ps1`.

Use **Open** to start. Tap the dialogue or **Continue** to read at your own pace. The left and right arrow keys go back and forward. Space advances when focus is outside a control. The browser’s reduced-motion setting removes the typing effect and scene fades.

## Personalize the gift

- Edit [`src/data/story.ts`](src/data/story.ts) for the nine scene titles, dialogue beats, illustration cues, handwritten note, and final message. The note appears after the ending beat indexed by `note.afterBeat`, counting from zero.
- Change the title, recipient, narrator, or nicknames in [`src/data/config.ts`](src/data/config.ts). Update the browser title and description in [`index.html`](index.html) if the gift title or recipient changes.
- Add two to four photos in [`public/photos/`](public/photos/) and list their filenames in [`src/data/photos.ts`](src/data/photos.ts). Give each a short description of what’s visible in its `alt` field. The optional `caption` appears on the Polaroid. JPEG and WebP work well. The gallery preserves original proportions. Unconfigured galleries show two illustrative placeholders in development, and the production memories scene keeps its scrapbook illustration and dialogue.
- The original instrumental loop plays only after the reader turns sound on. To swap it, put a local instrumental file in [`public/audio/`](public/audio/) and set `audioFile` to its path, such as `audio/my-track.mp3`. Use music you have permission to share. Set `audioFile` to `null` for a silent gift. Missing files hide the sound control.
- Restart Vite after adding, removing, or renaming files in `public/photos/` or `public/audio/` so it can refresh the local asset list.

The original SVG art lives in [`src/illustrations/`](src/illustrations/). Colors, typography, responsive layouts, and ambient animations are in [`src/styles/global.css`](src/styles/global.css). Fraunces and DM Sans are self-hosted through Fontsource under the SIL Open Font License.

## Test and build

```sh
npx playwright install chromium
npm test
npm run build
npm run preview
```

The browser suite covers the complete story, reverse navigation, rapid taps, the note, replay, the photo lightbox, sound, and widths from 320px to 1440px. Set `STORY_CHROME_CHANNEL=chrome` to run the tests with an existing Chrome installation. The build type-checks TypeScript and writes the static site to `dist/`.

## Deploy to Azure Static Web Apps

1. Create an Azure Static Web App with **Other** as the deployment source. Open its overview and copy the value under **Manage deployment token**.
2. Set `SWA_CLI_DEPLOYMENT_TOKEN` in your shell using that value. Keep the token out of the repository.
3. Run the following from this project directory.

```sh
npm ci
npm run build
npx --yes --package @azure/static-web-apps-cli swa deploy ./dist --env production
```

Azure serves the files in `dist/`, including the copied [`staticwebapp.config.json`](public/staticwebapp.config.json). For Azure’s GitHub build integration, set the app location to `/`, leave the API location empty, and set the output location to `dist`. [Microsoft’s deployment guide](https://learn.microsoft.com/en-us/azure/static-web-apps/static-web-apps-cli-deploy)

The HTML and Azure response headers request `noindex, nofollow`. That directive does not make the website private. Anyone who has the deployment URL can open the story and its public assets, so share the URL carefully if you add personal photos.
