# The tunnel

::: warning In testing
The tunnel in this form has been tested end to end on one machine. The production tunnel server is still to be updated to it.
:::

## The problem it solves

A computer at home usually cannot be reached from the internet. Home routers refuse incoming connections, and making an exception means changing router settings and exposing the computer directly.

## How it works

Metavinci opens a connection **outwards**, from your computer to the Heavymeta tunnel server, and keeps it open. Outgoing connections are allowed by every router. When a visitor asks for your node's address, the server passes the request down that open connection, Metavinci hands it to your node's public door on this computer, and the answer goes back the same way.

```mermaid
flowchart LR
  v([Visitor]) -->|your address| t[Tunnel server]
  t <-->|one link, opened by you| m[Metavinci]
  m --> p[Node, public door]
```

Nothing listens on your home network.

## Your address

A tunnelled node gets an address under `tunnel.hvym.link`, made from the node's own account address on the Stellar network. Metavinci proves to the tunnel server that it speaks for that node by signing in with the node's key.

If you own a domain name, your node can answer at it instead: see [Your own domain name](/guide/custom-domain).

## Turning it on

1. Link your Heavymeta Collective account in Metavinci (**Wallet Management**).
2. Start the node.
3. **Tools → Pintheon → Tunnel → Connect Pintheon Tunnel**.

Metavinci shows the address in a notification, and you can copy it from the menu afterwards.

The tunnel needs a Collective membership, and how many tunnels you can have depends on its level.

## What passes through, and what does not

Only requests for the public door go through the tunnel. The admin page is not reachable through it: the node refuses any admin request that did not arrive on the node's own computer by its own name.

The tunnel tells the node each visitor's address, which the node uses to limit how much any one visitor can do.

## What it means for you

- No ports to open, no router settings.
- When your computer, the node or Metavinci is off, the link is closed and your site is unreachable.
- Traffic passes through the tunnel server, so your site is as fast as your home connection and that server allow.
