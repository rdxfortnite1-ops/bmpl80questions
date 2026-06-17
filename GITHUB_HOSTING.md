# GitHub Pages + Free Google Sheets Database

This site can run on GitHub Pages and save everyone's assessment results into a free Google Sheet using Google Apps Script.

## 1. Create the Google Sheet database

1. Open Google Sheets.
2. Create a new blank spreadsheet.
3. Rename it something like `Biozenises Competency Results`.
4. Go to `Extensions > Apps Script`.
5. Delete any starter code.
6. Paste the full code from `google-apps-script.js`.
7. Click `Save`.

## 2. Deploy the Apps Script API

1. In Apps Script, click `Deploy > New deployment`.
2. Click the gear icon and choose `Web app`.
3. Set `Execute as` to `Me`.
4. Set `Who has access` to `Anyone`.
5. Click `Deploy`.
6. Authorize permissions when Google asks.
7. Copy the `Web app URL`.

## 3. Connect the website to the database

Open `config.js` and paste the Web app URL into `apiUrl`:

```js
window.APP_CONFIG = {
  adminUser: "admin-26345a6b",
  adminPass: "",
  apiUrl: "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE"
};
```

Keep `adminPass` empty in `config.js`. The real password is checked inside Apps Script, not in the public website files.

## 4. Upload to GitHub

Upload these files to your GitHub repository:

- `index.html`
- `styles.css`
- `script.js`
- `config.js`

Do not upload preview screenshots unless you want them in the repo. `google-apps-script.js` is only for Google Apps Script setup.

## 5. Enable GitHub Pages

1. Open your GitHub repository.
2. Go to `Settings > Pages`.
3. Under `Build and deployment`, choose `Deploy from a branch`.
4. Select your main branch and root folder.
5. Save.

## Public test link

Share this normal site link with users:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
```

## Private admin link

Use the same link with `#admin` at the end:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/#admin
```

## Admin credentials

```text
Admin ID: admin-26345a6b
Password: qQhuqqlzkZAqBOHo
```

## Notes

- User results are saved into your Google Sheet.
- The admin panel fetches results from that Sheet.
- Export to Excel downloads the currently loaded admin table as a CSV file.
- If `apiUrl` is empty, the website falls back to browser-only local storage, which will not collect everyone's responses.
