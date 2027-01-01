# Download

You install one thing: **Metavinci**, a desktop app. Metavinci installs and runs the Pintheon node on your computer, opens its admin page, and connects it to the tunnel that lets visitors reach it.

<Downloads />

The files are published at [github.com/inviti8/hvym-apps](https://github.com/inviti8/hvym-apps/releases). To check one you downloaded, compare its SHA-256 with the list: `Get-FileHash <file>` in PowerShell, `shasum -a 256 <file>` on macOS, `sha256sum <file>` on Linux.

## What you need

- Docker, installed and running. Metavinci helps you get it. See [Install and start](/guide/install).
- A computer that can stay on while your site should be reachable. A node that is switched off serves nothing.
- Disk space for what you plan to store. The node itself is small; your files are what take room.
- An internet connection. You do not need a fixed address or any change to your router.

Details for each system are in [Install and start](/guide/install).

## After installing

Continue with [Set up a node](/guide/setup).

## Running the node without Metavinci

The node's source is public at [github.com/inviti8/pintheon](https://github.com/inviti8/pintheon), under the [Business Source License](https://github.com/inviti8/pintheon/blob/master/LICENSE). Developers can run it from source; see [Configuration](/reference/configuration). A node others can reach needs a web server and TLS in front of it, which is what the container image Metavinci uses provides.
