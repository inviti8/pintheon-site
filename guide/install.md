# Install and start

You install **Metavinci**, and Metavinci installs and runs the node.

Get the installer for your system from [Download](/download).

## What you need first

**Docker.** The node runs inside a container, and Metavinci uses Docker to run it. If Docker is missing or not running, an entry in Metavinci's **Tools** menu says so and helps:

- **Windows and macOS:** **Tools → Install Docker...** opens Docker's own download page. Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) and start it. Metavinci notices by itself.
- **Debian, Ubuntu and Raspberry Pi OS:** **Tools → Install Docker...** offers to install Docker from your system's own package source. It asks for your password and adds your user to the `docker` group, which lets programs you run control Docker without a password. That is as powerful as administrator access, so Metavinci asks you first. Log out and back in afterwards.
- **Other Linux systems:** install [Docker Engine](https://docs.docker.com/engine/install/) yourself.

## Install Metavinci

| System | Installer | Notes |
|---|---|---|
| Windows 10 or later, 64-bit | `.msi` | Installs for your user only, with Desktop and Start Menu shortcuts |
| macOS, Apple silicon | `_arm64.dmg` | |
| macOS, Intel | `_amd64.dmg` | |
| Debian and Ubuntu, 64-bit | `_amd64.deb` | Needs a system tray. On GNOME, add an AppIndicator extension |
| Raspberry Pi, 64-bit system | `_arm64.deb` | A 32-bit system is not supported |

Metavinci has no main window. It lives in the **system tray** (the menu bar on macOS); everything is in its tray menu.

### Windows: if SmartScreen warns

The Windows installer is signed with Heavymeta's own certificate, which Windows does not know, so it may warn you. Check the file's SHA-256 against the list on the [Download](/download) page; if it matches, choose **More info**, then **Run anyway**.

## Install the node

In the tray menu: **Tools → Installations → Install Pintheon**, and confirm.

Metavinci then:

1. Checks that Docker is running.
2. Makes a security certificate for the node, so your browser can open its admin page over HTTPS. This adds a local certificate authority to your system's trusted list, which is what lets the browser accept it.
3. Downloads the Pintheon image, which includes the node, its web server and its IPFS store.
4. Creates the node's container, reachable **only from this computer**, with its data in a `pintheon_data` folder in your home folder.
5. Adds the name `local.pintheon.com` for this computer to your hosts file. Your system may ask for an administrator password.

## Start the node

**Tools → Pintheon → Start Pintheon**, and confirm. Your browser opens the node's admin page:

```
https://local.pintheon.com:9999/admin
```

Later, **Tools → Pintheon → Interface** has **Open Admin** and **Open Homepage**. The same menu has **Stop Pintheon**, **Update Pintheon**, **Settings** and **Tunnel**.

## Next

[Set up a node](/guide/setup).
