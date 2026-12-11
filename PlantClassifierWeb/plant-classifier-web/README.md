# Image Classifier (web)

Use Node.js 24.15 or newer in the 24.x line (`nvm install && nvm use`).

```sh
npm ci
npm start            # http://localhost:3000
npm test             # run tests once
npm run test:watch   # rerun tests while editing
npm run build        # output: build/
npm run preview      # serve the production build locally
```

Use the committed npm lockfile for this app. Vite bundles the React app, Dart
Sass compiles the styles, and Vitest runs the render tests. The app still
uses the same React and TensorFlow.js versions. Firebase Hosting still serves
`build/`; build it before deploying. Building or previewing does not deploy.
A real camera requires HTTPS or localhost and browser permission.

The Expo app in `../../PlantClassifierApp` has its own tooling and is unchanged.
