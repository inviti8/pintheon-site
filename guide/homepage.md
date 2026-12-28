# Your homepage

The homepage is what visitors see at your node's public address. You set it under **Settings**.

<figure>

![The Settings screen](/img/settings.png)

<figcaption>Settings, where the homepage is chosen. Sample data.</figcaption>
</figure>

There are three choices.

| Choice | What visitors see |
|---|---|
| Nothing | A plain default page |
| An HTML file on this node | That file. Upload it under Files first |
| An uploaded website | A whole site, from a ZIP file |

## Uploading a website

Choose **An uploaded website**, pick a ZIP file, and upload. The ZIP must contain an `index.html`.

- The ZIP itself can be up to 1 GB.
- Unpacked, a site can be up to 4 GB and 100,000 files.
- The node refuses a site that would leave less than 500 MB free on its disk.
- A new upload replaces the whole site. The old one is only removed once the new one has passed these checks.

Large sites take a while to upload and unpack. The admin page waits until it is done.

## Using one file

Choose **An HTML file on this node** and pick the file. Visitors are sent to that file's address.

## Making the page interactive

A homepage can read from and add to a database on your node. See [Pages that use a database](/guide/linked-pages).
