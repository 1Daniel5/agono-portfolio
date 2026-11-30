# Run Daniel's portfolio on your computer

This is a standalone copy of the portfolio frontend. It does not include or call
the Replit API server, a database, or any Replit plugins or credentials.

## Start it locally

1. Install the current Node.js LTS release from <https://nodejs.org/>. npm is
   included with Node.js.
2. Copy or download this entire `agono-portfolio` folder to your computer.
3. Open Terminal (macOS/Linux) or PowerShell (Windows) in this folder.
4. Install the site's frontend packages once:

   ```sh
   npm install
   ```

5. Start the local preview:

   ```sh
   npm run dev
   ```

6. Open <http://localhost:5173> in your browser. The projects page is at
   <http://localhost:5173/projects>.

Keep the terminal window open while using the preview. Press `Ctrl+C` in that
window to stop it.

## Build a static copy

To create optimized files for a static web host:

```sh
npm run build
```

The generated site is written to `dist/`. To preview that build on your own
computer:

```sh
npm run preview
```

## What still opens outside the site

- The contact form opens a pre-filled email in your email app. It does not send
  or store anything until you choose to send it.
- Project cards link to the live project websites when clicked.
- DM Sans and Playfair Display are loaded from Google Fonts while you have an
  internet connection. The site itself does not make API calls.
