# Metavinci

Metavinci is the desktop app you install. It has no main window: it is a tray icon with a menu.

## Its jobs

| Job | Where in the menu |
|---|---|
| Install the node | Tools → Installations → Install Pintheon |
| Start, stop and update it | Tools → Pintheon |
| Open the admin page or the homepage | Tools → Pintheon → Interface |
| Connect the node to the tunnel | Tools → Pintheon → Tunnel |
| Let AI agents on this computer use the node | Agent Access (MCP) |
| Link a Heavymeta Collective account, if you have one | Wallet Management |

## How it runs the node

The node runs in a Docker container that Metavinci creates from the Pintheon image. The image holds the node, the web server in front of it and the IPFS store. Metavinci publishes the node's two ports on this computer only, and keeps the node's data in a folder in your home folder, outside the container, so updating the node does not touch your data.

See [Install and start](/guide/install) for the steps.

## What it needs

Docker, installed and running. Metavinci helps you get it; see [Install and start](/guide/install).

## Why it is separate from the node

The node is a server; Metavinci is what looks after it on a desktop. Keeping them apart means the node can also run without Metavinci, on a server, for people who want that.

## Paying

Installing and starting a node needs no payment and no account. The only thing that is paid for is the tunnel after its free trial, from Metavinci's Tunnel menu; see [Pricing](/pricing).
