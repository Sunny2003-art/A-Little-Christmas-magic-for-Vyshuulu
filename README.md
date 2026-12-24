# A Little Christmas Magic for Vyshuulu

A Christmas gift with two personal photographs transformed into animated ASCII art.
The first memory is displayed on load; the small heart button transitions to the second memory and back. A midnight-blue sky with gently falling snowflakes and golden twinkling stars frames the bright portraits.

## Run
Serve this folder with any static web server (for example, `python3 -m http.server 8000`), then open its address.
On GitHub Pages, publish the root of the main branch. No dependencies, build process, server-side code or API keys are required.

The two photo assets are in `assets/`. The second is a transparent WebP optimized from the supplied cutout; the first photo is unchanged. This page frames them only in the browser.
Facial landmarks, crops and silhouettes are configured independently in `portrait.js`.
A public deployment makes the photos accessible to anyone with the URL.

## Credits
Adapted from [animated-ASCII-portrait](https://github.com/aiwithaarzoo/animated-ASCII-portrait)
by aiwithaarzoo and its contributors, under the MIT License. The original LICENSE is retained.
