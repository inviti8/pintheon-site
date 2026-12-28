# What Pintheon is

Pintheon is a **node**: a program that runs on a computer you own and serves your files, your website and your data to the internet.

Three things make it different from renting space on someone else's server.

**It is on your computer.** The files and the databases are on your disk. Nobody else holds a copy unless you give them one.

**Files have permanent addresses.** Pintheon stores files with [IPFS](https://ipfs.tech). Each file's address is worked out from its contents, so a link opens exactly the file you published and nothing else. Change the file and it gets a new address.

**You need no technical setup to be reachable.** Normally a home computer cannot be reached from the internet without changing router settings. Pintheon's desktop app, Metavinci, connects your node to a tunnel instead, so visitors can reach your pages while your router stays closed.

## What you can do with it

- **Publish files.** Add a file, copy its link, share it.
- **Serve a website.** Upload a site as a ZIP file, or choose one HTML file, as your homepage.
- **Keep records.** Create databases that work like spreadsheets: sales, sign-ups, stock, anything in rows and columns.
- **Make pages interactive.** Link a database to a page and let its visitors see some rows, or add rows, such as an order or a guestbook entry. You choose exactly which columns.
- **Let apps and agents help.** Give an app or an AI agent a key that allows only what you pick.

<figure>

![The Files screen](/img/files.png)

<figcaption>The Files screen. Sample data.</figcaption>
</figure>

## The parts, in one paragraph

**Pintheon** is the node. **Metavinci** is the desktop app that installs it, starts it, and opens its admin page. The **tunnel** carries visitors' requests to your node. The **admin page** is where you manage everything, and only the computer the node runs on can open it. [The whole system](/system/overview) has the full picture.

## What it is not

- It is not a backup. If your disk fails, what was only on your node is gone. See [Keeping your node safe](/guide/safety).
- It is not always on unless your computer is. When the computer sleeps, your site is unreachable.
- It is not anonymous hosting. What you publish is public, and its address can be shared by anyone.
