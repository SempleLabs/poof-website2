# The link preview image

`og-image.html` is the source of `public/og-image-v2.png`, the image every page shows when a
link to poofai.com is shared (Facebook, LinkedIn, X, iMessage, Slack). It is 1200 × 630, ink
ground, the lockup and the brand sentence centered.

Keep everything inside the middle third. Facebook's comment previews and WhatsApp crop to the
center, so anything near an edge gets cut off (the first OG image lost its wordmark that way).

## Render

From the repo root, on a Mac with Chrome:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=8000 --screenshot="$PWD/public/og-image-v2.png" "file://$PWD/scripts/og-image/og-image.html"
```

The virtual time budget gives Google Fonts time to load Bricolage Grotesque before the
screenshot. Check the result is 1200 × 630 (`sips -g pixelWidth -g pixelHeight public/og-image-v2.png`).

## After a change

Platforms keep the old image for days. Give the new file a new name (`og-image-v3.png`), update
every reference (`grep -rn og-image src`), and after it deploys press **Scrape Again** in
Facebook's Sharing Debugger (developers.facebook.com/tools/debug) for poofai.com.
