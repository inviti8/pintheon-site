# pintheon-site

The Pintheon site: front page, downloads, pricing and documentation. Built with VitePress.

    npm install
    npm run dev        # a local copy that updates as you edit
    npm run build      # the finished site, in .vitepress/dist

## Screenshots

The pictures in public/img are taken from a Pintheon preview, so they can be remade when the admin page changes:

    # in the pintheon repository
    python pintheon.py --preview
    # here
    npm run shots

Set PREVIEW if the preview is not at http://127.0.0.1:5000/preview. The script drives a Chromium browser (Edge by default; set BROWSER to another) and uses ImageMagick.

## Downloads

Installers are published by the public repository inviti8/hvym-apps, which describes the current Metavinci release in releases/metavinci.json. The download page reads that file in the browser. data/downloads.json is the copy built into the page, used until the answer arrives or if it cannot be had. Bring it up to date with:

    curl -f https://raw.githubusercontent.com/inviti8/hvym-apps/main/releases/metavinci.json -o data/downloads.json

## Publishing

Every push to main builds the site and publishes it to https://pintheon.com through GitHub Pages (.github/workflows/pages.yml).
