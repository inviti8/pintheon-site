# The node

The node is one program with a web server in front of it. It holds three kinds of thing.

| Thing | Where it is kept | Notes |
|---|---|---|
| Files | The IPFS store ([Kubo](https://docs.ipfs.tech/install/command-line/)) beside the node | Addressed by content |
| Databases | One SQLite file per database, in the node's data folder | Download any of them from the admin page |
| The node's own records | An encrypted file in the data folder | Its identity, settings and file list |

## Ports

| Port | Who it is for | Reachable from |
|---|---|---|
| 9999 | The admin page and keys | This computer only |
| 9998 | Visitors: files, the homepage, linked-page requests | This computer, and the internet through the tunnel |

The web server in front of the node lets through, on the public port, only an exact list of addresses: the homepage, files under `/ipfs/`, the page script, and the three requests linked pages make. Everything else is refused there before it reaches the node.

## Identity and login

During setup the node makes a keystore file, locked with your password. Logging in proves you hold it. The node's own secrets are sealed with a key that can only be worked out from the keystore, so the files on disk cannot be opened without it, even by someone who copies the disk.

A session belongs to one browser and lasts an hour. Each request carries a signed number the node accepts once.

## Files

Adding a file hands it to the IPFS store, which works out its content address. Uploads are passed along as they arrive, so a large file does not need to fit in memory.

Files are fetched by visitors from the public port. The node's IPFS store is set not to fetch other people's content on request: your node serves what you added, not the whole network.

## Databases

Each database is a separate SQLite file, so one cannot affect another and each can be downloaded whole. Values are checked against their column's type when they are written, whoever writes them. Before the first change each day the node keeps a copy; seven are kept.

## Keys, links and visitor settings

A small registry beside the databases records:

- **Keys**: stored only as a fingerprint, with what each may do.
- **Links**: which page uses which database.
- **Visitor settings**: for each linked page and sheet, what may be seen or added.

## Source

[github.com/inviti8/pintheon](https://github.com/inviti8/pintheon)
