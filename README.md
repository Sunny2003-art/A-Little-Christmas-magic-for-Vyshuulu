# A Little Christmas Magic for Vyshuulu

A Christmas gift with two personal photographs transformed into animated ASCII art.
The first memory is displayed on load; the small heart button transitions to the second memory and back.

## Run
Serve this folder with any static web server (for example, `python3 -m http.server 8000`), then open its address.
On GitHub Pages, publish the root of the main branch. No dependencies, build process, server-side code or API keys are required.

The original photos are in `assets/`. This page frames and masks them only in the browser.
Facial landmarks, crops and silhouettes are configured independently in `portrait.js`.
A public deployment makes the photos accessible to anyone with the URL.

## Credits
Adapted from [animated-ASCII-portrait](https://github.com/aiwithaarzoo/animated-ASCII-portrait)
by aiwithaarzoo and its contributors, under the MIT License. The original LICENSE is retained.
