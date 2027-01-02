# Install and start

You install **Metavinci**, and Metavinci installs and runs the node.

Get the installer for your system from [Download](/download).

## What you need first

**Docker.** The node runs inside a container, and Metavinci uses Docker to run it. If Docker is missing or not running, the first step in Metavinci's window says so and helps:

- **Windows and macOS:** **Install Docker…** opens Docker's own download page. Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) and start it. Metavinci notices by itself.
- **Debian, Ubuntu and Raspberry Pi OS:** **Install Docker…** offers to install Docker from your system's own package source. It asks for your password and adds your user to the `docker` group, which lets programs you run control Docker without a password. That is as powerful as administrator access, so Metavinci asks you first. Log out and back in afterwards.
- **Other Linux systems:** install [Docker Engine](https://docs.docker.com/engine/install/) yourself.

## Install Metavinci

| System | Installer | Notes |
|---|---|---|
| Windows 10 or later, 64-bit | `.msi` | Installs for your user only, with Desktop and Start Menu shortcuts |
| macOS, Apple silicon | `_arm64.dmg` | |
| macOS, Intel | `_amd64.dmg` | |
| Debian and Ubuntu, 64-bit | `_amd64.deb` | Needs a system tray. On GNOME, add an AppIndicator extension |
| Raspberry Pi, 64-bit system | `_arm64.deb` | Raspberry Pi OS based on Debian 12 or newer, or Ubuntu 24.04 or newer. A 32-bit system is not supported |

Metavinci lives in the **system tray** (the menu bar on macOS). A coloured dot on its icon shows how the node is doing. Click the icon to open the window; right-click it for a short menu. On macOS a click shows the menu, and **Open Metavinci…** in it opens the window.

### Windows: if SmartScreen warns

The Windows installer is signed with Heavymeta's own certificate, which Windows does not know, so it may warn you. Check the file's SHA-256 against the list on the [Download](/download) page; if it matches, choose **More info**, then **Run anyway**.

## Install the node

Open the window. Until the node is set up, its **Home** page shows the steps, one at a time: Docker, Pintheon, your node, and going online.

At the step **Pintheon**, press **Install Pintheon**.

If this computer still has the data of an earlier node, Metavinci asks whether to keep it or to start fresh.

Metavinci then:

1. Checks that Docker is running.
2. Makes a security certificate for the node, so your browser can open its admin page over HTTPS. This adds a local certificate authority to your system's trusted list, which is what lets the browser accept it.
3. Downloads the Pintheon image, which includes the node, its web server and its IPFS store.
4. Creates the node's container, reachable **only from this computer**, with its data in a `pintheon_data` folder in your home folder.
5. Adds the name `local.pintheon.com` for this computer to your hosts file. Your system may ask for an administrator password.

## Start the node

At the step **Create your node**, press **Start node**. When it is running, **Open node admin** opens its admin page in your browser:

```
https://local.pintheon.com:9999/admin
```

Set the node up there, as described in [Set up a node](/guide/setup). The last two steps, choosing how to go online and connecting the [tunnel](/system/tunnel), can wait: press **Not now**.

Afterwards, Home shows the state of the node, with buttons to start, stop and update it. **Open node admin** and **Open my site** are there and in the tray menu.

On the **Settings** page you can have Metavinci start when you log in, start the node with it, and connect the tunnel.

## Next

[Set up a node](/guide/setup).
