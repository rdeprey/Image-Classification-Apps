# Plant Classifier mobile demo

Use Node 24 (`nvm install && nvm use`) and Expo SDK 58.

```sh
npm ci
npm test
npm start
npm run android        # Open in Expo Go on a device or emulator
npm run ios
npm run web            # Mobile-layout browser preview, not PlantClassifierWeb
npm run export:android # Check the production Android JS bundle
```

On the Camera tab, grant camera permission, wait for the preview, and take a
photo. The Photo tab shows a cache-backed preview. Saving to the photo library
is a separate action on Android and iOS, so declining library permission does
not block capture or preview. The web preview keeps the photo in the browser
session and does not offer device-library saving.

The Expo 34 app did not display a classification on its photo screen. The
original classifier experiment is retained under `legacy/`, outside the runtime
imports. This upgrade does not add an inference pipeline.

Native projects are generated from `app.json`. The package identifiers are for
local development builds; this does not configure a store release or deployment.
The separate `PlantClassifierWeb` app is unchanged.
