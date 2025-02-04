# create-svelte

Everything you need to build a Svelte project, powered by [`create-svelte`](https://github.com/sveltejs/kit/tree/main/packages/create-svelte).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```bash
# create a new project in the current directory
npm create svelte@latest

# create a new project in my-app
npm create svelte@latest my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://kit.svelte.dev/docs/adapters) for your target environment.

## Change Default port

in package.json script add port -
"dev": "vite dev --port 3001",

## updated below default to new in pacakge.json

"test": "npm run test:integration && npm run test:unit",
"test:integration": "playwright test",
"test:unit": "vitest"

## Install testing packages

vitest is bedefault installed but need to install below packages -
npm install --save-dev @testing-library/svelte
npm install --save-dev @testing-library/jest-dom
npm i @testing-library/user-event -D
npm install --save-dev @sveltejs/vite-plugin-svelte
npm install --save-dev jsdom
npm install --save-dev vitest-fetch-mock
npm i @vitest/coverage-v8

npm i @types/jest

we need to do some extra setups for testing
add vitest-setup.js file. Inside this file I have configured
testIdAttribute: 'data-test' as well

- update vite.config file as well - to include vitest related configuration and coverage etc

- added lines 4-6 in tsconfig.json file

Added some more packages -
npm install vitest-canvas-mock -D //I think used for charts

## Install tailwind

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

Follow this guide for setup - https://tailwindcss.com/docs/guides/sveltekit

In svelte.config.js add - preprocess: vitePreprocess()
update content in tailwind.config.js file - add your file paths where you will use tailwind

now add - app.css file inside src folder and add the @tailwind directives for each of Tailwind’s layers.
@tailwind base;
@tailwind components;
@tailwind utilities;

Create a ./src/routes/+layout.svelte file and import the newly-created app.css file.

now we are ready to use tailwind classes

npm i tailwind-merge // this is optional to merge tailwind classes
npm install -D @tailwindcss/typography //optional - https://github.com/tailwindlabs/tailwindcss-typography

## Install daisyui

external library - like bootstrap, we can use ready to use classes in our code

https://daisyui.com/blog/how-to-install-sveltekit-and-daisyui/

npm install -D daisyui

In tailwind config add plugin - daisyui

Now we can use daisy ui classes in our project

## Install material icons for icons

npm i svelte-material-icons

## Install jsonweb token for authentication

npm i jsonwebtoken
npm i @types/jsonwebtoken -D

## Install zod for schema validation

npm i zod -D
npm i sveltekit-superforms -D //for validations

## Install storybook

npx storybook@latest init

https://storybook.js.org/blog/storybook-for-svelte/
https://storybook.js.org/docs/get-started/frameworks/sveltekit?renderer=svelte

now we have a storybook folder in rourte dir.
1- here in main.ts add your file path where you will create stories
2- in preview.ts, add this otherwise css classes will not work
import '../src/app.css';
can also add tag here so it will create docs for us

Done setup in TextField component. just run 'npm run storybook' in terminal.
http://localhost:6006/

## Install svelte store

Note - we can directly use svelte store without installing it from
https://svelte.dev/docs/svelte-store

import { writable } from 'svelte/store';

But, If in case you want to persist some data (so next time when you visit the site, it will remember it - ex -theme), for
this we need a store package -
https://github.com/joshnuss/svelte-persisted-store

npm install svelte-persisted-store

Now create a store.ts file inside lib folder - added 2 stores - one writable (userdatastore), another will be persisted in memory

## Grid layout for dashboard

npm i svelte-grid
npm install svelte-grid-extended

## Install chart.js

npm i chart.js
npm install --save @types/chart.js -D
npm i chartjs-adapter-date-fns
npm i chartjs-plugin-autocolors //automatically generate colors for charts

## Install map

npm i leaflet
npm i @types/leaflet -D

## Extra packages - i haven't installed yet

npm i @eslint/js -D
npm i @types/eslint\_\_js -D
npm i @typescript-eslint/eslint-plugin -D

npm i @types/node -D - added now
npm i @vitest/browser -D
npm i @vitest/ui -D

npm i @axe-core/playwright -D
npm i @popperjs/core // for tooltip positioning

npm i d3 //chart library
npm i @joergdietrich/leaflet.terminator //for daynight overaly on map

//for production - trying
npm i dotenv = added now
npm i i - added now
npm npm

## Extra lines in package.json, I haven't added

"files":["dist"],
"svelte": "dist/index.js",
"exports": {
".":{
"svelte": "./dist/index.js"
}
}

removed below, need to add below - type: module
// "eslintConfig": {
// "extends": [
// "plugin:storybook/recommended"
// ]
// },

## updated gitignore file

## add .env file

## add folders

in src/lib add - components, enums, interfaces,utils, stores, models and schemas folders
assets - here we have images folder to add any image.
backend - here we will have our generic function to connect with backend (one api function only)

inside src folder add -
app.css
hooks.server.ts - this will handles navigation to all routes in our app (if token expired or live etc)

## Static folder

added theme folder here
can replace favicon.png (will be shown in browser tab) with our own png and then rename that file as favicon.png

## src/lib/assets/images

here we can add our logo images if required.

## added error.html page

# IMPORTANT

as of now in hook.js file I have commented refresh token logic. that needs to be fixed
