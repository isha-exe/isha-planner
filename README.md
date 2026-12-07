# Isha's Daybook

A small, installable daily planner for study, food, training and time. It is a static progressive web app, so it can run on GitHub Pages without a server.

## Run locally

Serve the folder over HTTP (service workers do not work from `file://`):

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. The app has no build step. It bundles Supabase JS for account sync.

## Publish on GitHub Pages

Push the contents of this folder to a public GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, the `main` branch and `/(root)`. Open the resulting `https://<username>.github.io/<repo>/` URL. All asset paths are relative, so project Pages URLs work.

On iPhone, open the published URL in Safari, tap **Share → Add to Home Screen**. On Android, use the browser's **Install app** or **Add to Home screen** command.

## Data and estimates

Entries are first saved in this browser's local storage. In **Goals → Cloud account**, enter an email address and open the sign-in link on that device. The first sign-in asks whether to upload the existing study, food, workout, time and note entries. If the cloud already has entries for the same dates, choose which copy wins on those dates. Changes then sync across signed-in devices when online. Changes to the same day on two offline devices trigger a choice when they reconnect. Export a backup occasionally, especially before importing a backup; importing replaces the local data and syncs the replacement if signed in. Signing out clears this device's planner copy after pending changes finish.

The database schema in `schema.sql` restricts each authenticated account to its own records with row level security. `cloud-config.js` contains a public browser key, not a privileged secret. To recreate this deployment, run `schema.sql` in the Supabase SQL editor, set the Supabase Auth site URL and allowed redirect URL to the Pages URL, and set the project URL and publishable key in `cloud-config.js`. GitHub Pages serves app code publicly; private entries belong in the account database, not in the repository.

The food list contains approximate per-serving protein and calories, intended for quick self-logging. Recipes, brands, cooked weights and portion sizes vary. Choose a custom food to enter the values from a package label. Protein target starts unset until you enter one.

The workout split is a flexible example, with four strength days and recovery days. In **Train**, choose a different workout for the selected date when plans change, then check the exercises you did or tap **Mark workout done**. This updates the day's cards and weekly goal; changing the chosen workout clears that day's exercise checkmarks. Adjust load, range and exercises to your comfort; skip a movement that causes pain. The plan follows the general recommendation to include strength work for major muscle groups on at least two days each week.

Sources: [WHO physical activity recommendations](https://www.who.int/initiatives/behealthy/physical-activity/) and [USDA FoodData Central](https://fdc.nal.usda.gov/).
