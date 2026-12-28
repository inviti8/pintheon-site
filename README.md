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

data/downloads.json lists the installers shown on the download page. An installer with no "url" is shown as not yet available.
