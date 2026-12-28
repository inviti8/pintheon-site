# Install and start

You install **Metavinci**, and Metavinci installs and runs the node.

::: warning Before a public release
These steps describe Metavinci as it is being built. A release that matches this documentation is not yet published; see [Download](/download).
:::

## What you need first

**Docker.** The node runs inside a container, and Metavinci uses Docker to run it. Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) on Windows or macOS, or Docker Engine on Linux, and start it. Metavinci does not install Docker for you; if it cannot find Docker, its Tools menu says so.

## Install Metavinci

| System | Installer | Notes |
|---|---|---|
| Windows 10 or later, 64-bit | `.msi` | Installs for your user only, with Desktop and Start Menu shortcuts |
| macOS, Apple silicon | `_arm64.dmg` | |
| macOS, Intel | `_amd64.dmg` | |
| Debian and Ubuntu, 64-bit | `.deb` | Needs a system tray. On GNOME, add an AppIndicator extension |

Metavinci has no main window. It lives in the **system tray** (the menu bar on macOS); everything is in its tray menu.

### Windows: if SmartScreen warns

The Windows installer is signed with Heavymeta's own certificate, which Windows does not know. Each release includes the certificate and a small script, `install-win-metavinci-cert.ps1`, that adds it to your computer's trusted publishers. Run it in an administrator PowerShell if Windows warns about the installer.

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
