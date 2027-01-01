# The tunnel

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

A tunnelled node gets an address under `tunnel.hvym.link`, made from an account address that Metavinci holds for the tunnel. Metavinci proves to the tunnel server that the address is its own by signing in with that account's key. If you have no such account, Metavinci makes one for you.

If you own a domain name, your node can answer at it instead: see [Your own domain name](/guide/custom-domain).

## Turning it on

1. Start the node.
2. **Tools → Pintheon → Tunnel → Connect Pintheon Tunnel**.

Metavinci shows the address in a notification, and you can copy it from the menu afterwards.

::: warning First connection with Metavinci 1.2.1 {#first-connection}
In version 1.2.1 the first connection fails with "Tunnel server address not configured". The next version, 1.2.2, fixes this.

If you have linked a Collective account, you can get past it now: open **Warren → Settings → Configure...**, leave the address as it is, press **OK**, and connect again. You only need to do this once.
:::

## Who may use it

The tunnel server lets a node in on any one of three grounds:

- **A free trial** of 14 days or 5 GB, whichever ends first. It starts by itself the first time you connect. No checkout, no card.
- **Node Access**, a subscription of $39 a year. After paying you receive a licence key, which you enter in the same Tunnel menu.
- **Membership of the Heavymeta Collective**, for accounts that are members.

The Tunnel menu shows which of these you are on and how much of a trial is left. See [Pricing](/pricing).

## What passes through, and what does not

Only requests for the public door go through the tunnel. The admin page is not reachable through it: the node refuses any admin request that did not arrive on the node's own computer by its own name.

The tunnel tells the node each visitor's address, which the node uses to limit how much any one visitor can do.

## What it means for you

- No ports to open, no router settings.
- When your computer, the node or Metavinci is off, the link is closed and your site is unreachable.
- Traffic passes through the tunnel server, so your site is as fast as your home connection and that server allow.
