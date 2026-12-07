# Isha's Daybook

A small, installable daily planner for study, food, training and time. It is a static progressive web app, so it can run on GitHub Pages without a server.

## Run locally

Serve the folder over HTTP (service workers do not work from `file://`):

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. The app has no build step or third-party dependencies.

## Publish on GitHub Pages

Push the contents of this folder to a public GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, the `main` branch and `/(root)`. Open the resulting `https://<username>.github.io/<repo>/` URL. All asset paths are relative, so project Pages URLs work.

On iPhone, open the published URL in Safari, tap **Share → Add to Home Screen**. On Android, use the browser's **Install app** or **Add to Home screen** command.

## Data and estimates

Entries stay in this browser's local storage. Installing on another device does not sync them. Use **Goals → Export backup** and **Import backup** to move data between devices; the import replaces the current browser's planner data after confirmation. GitHub Pages serves the app publicly, so do not put private entries in the repository itself.

The food list contains approximate per-serving protein and calories, intended for quick self-logging. Recipes, brands, cooked weights and portion sizes vary. Choose a custom food to enter the values from a package label. Protein target starts unset until you enter one.

The workout split is a flexible example, with four strength days and recovery days. In **Train**, choose a different workout for the selected date when plans change, then check the exercises you did or tap **Mark workout done**. This updates the day's cards and weekly goal; changing the chosen workout clears that day's exercise checkmarks. Adjust load, range and exercises to your comfort; skip a movement that causes pain. The plan follows the general recommendation to include strength work for major muscle groups on at least two days each week.

Sources: [WHO physical activity recommendations](https://www.who.int/initiatives/behealthy/physical-activity/) and [USDA FoodData Central](https://fdc.nal.usda.gov/).
