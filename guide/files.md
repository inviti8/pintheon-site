# Files

The Files screen lists everything on your node.

<figure>

![The Files screen with four files](/img/files.png)

<figcaption>Files, with a directory, a pinned file and an encrypted one. Sample data.</figcaption>
</figure>

## Adding a file

Choose **Upload**, pick a file, and it is added. Each file gets a **content address**: a long identifier worked out from the file's contents. **Copy link** gives you the address to share.

Because the address comes from the contents, it never points at anything else. If you change a file and add it again, the new version has a new address and the old one still opens the old version.

A single upload can be up to 1 GB.

## Directories

**New directory** makes a folder to keep files together. A directory can be published under one stable name, so the name stays the same while the files in it change.

## Encrypted files

When uploading, you can encrypt a file for one receiver. The node seals it so that only the holder of that receiver's key can open it. Anyone can fetch the sealed file; only the receiver can read it.

## Deleting

**Delete** removes the file from your node. If someone else has already fetched and kept a copy, deleting yours does not remove theirs. Treat anything you publish as public for good.

## What visitors see

Files are served at your node's public address under `/ipfs/<address>`.
