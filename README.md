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
npm install --save-dev @sveltejs/vite-plugin-svelte
npm install --save-dev jsdom
npm install --save-dev vitest-fetch-mock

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

## Install daisyui

external library - like bootstrap, we can use ready to use classes in our code

https://daisyui.com/blog/how-to-install-sveltekit-and-daisyui/

npm install -D daisyui

In tailwind config add plugin - daisyui

Now we can use daisy ui classes in our project

## Install storybook

npx storybook@latest init
https://storybook.js.org/docs/get-started/frameworks/sveltekit?renderer=svelte

now we have a storybook folder in rourte dir.
1- here in main.ts add your file path where you will create stories
2- in preview.ts, add this otherwise css classes will not work
import '../src/app.css';
can also add tag here so it will create docs for us

Done setup in TextField component. just run 'npm run storybook' in terminal.
http://localhost:6006/

## Install svelte store

## add .env file

## add folders

in src/lib add - components, enums, interfaces,utils, stores, models and schemas folders
