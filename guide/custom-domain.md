# Your own domain name

A tunnelled node gets an address under `tunnel.hvym.link` made from its account address, which is long and not something you would print on a card. If you own a domain name, you can make your node answer at it instead, for example `gallery.example.com`.

::: info What has been tried
These steps have been tried from start to finish with a name such as `gallery.example.com`, and with a bare domain such as `example.com`. A domain behind a proxy, such as Cloudflare's, has not been tried yet.
:::

## What you need

- A domain name you own, and the login for wherever its DNS records are managed (usually the company you bought it from).
- A node that is [connected to the tunnel](/system/tunnel).

You keep your domain and its DNS. Pintheon never manages them for you; you add one or two records that point the name at the tunnel.

## The steps

### 1. Add the name in Metavinci

In Metavinci's window, on the **Address** page, type the name under **Your own domain**, such as `gallery.example.com`, and press **Add domain**.

Metavinci lists the DNS records to create, each with a button to copy it.

### 2. Create the records where you manage your DNS

Use exactly what Metavinci shows. What it is depends on the name:

| Your name | Type | Host | Value |
|---|---|---|---|
| With something in front, such as `gallery.example.com` | CNAME | `gallery` | Your node's own address, ending in `.tunnel.hvym.link` |
| Bare, such as `example.com` | A | `@` | The tunnel server's number |
| | and TXT | `_hvym-verify` | The `hvym-verify=...` text |

Leave the domain's other records as they are. Only an A or CNAME record that has the same host already has to be replaced. Some providers want the host field empty instead of `@`.

### 3. Wait until it is ready

There is nothing to press. While the Address page is open, Metavinci looks every 30 seconds, and **Check now** looks at once. The name goes through these states:

| Shown | Meaning |
|---|---|
| Waiting for DNS | The records cannot be seen yet. New ones take from a few minutes to a few hours |
| Getting a certificate | The records are right, and the tunnel server is getting a security certificate. Usually a minute or two |
| Ready until a date | Your site opens at the name over HTTPS. The certificate is renewed by itself |
| Failed | With the reason. Put it right, then try again on the same page |

By default the records must be found within 72 hours, or the name has to be added again.

### 4. Keep the records

Keep all of them for as long as you use the name.

### 5. Tell your node its name

In the node's admin page, under **Settings → Public address**, enter the name. Links the node hands out, such as **Copy link** on the Files screen, then use your domain. The node also records the name on its own network account and in the description it publishes about itself.

Your site is now at `https://gallery.example.com`.

## How it works

```mermaid
flowchart LR
  v([Visitor]) -->|gallery.example.com| dns[(Your DNS)]
  dns -->|points at| t[Tunnel server]
  t -->|knows whose name it is| m[Metavinci]
  m --> n[Your node]
```

Your record sends visitors of your name to the tunnel server. The server keeps a list of which verified name belongs to which node, and passes the request down that node's tunnel. Only the holder of the node's key can register a name for it, and only someone who controls the domain's DNS can make it verify, so nobody else can point your name at their node or their name at yours.

## Managing names

The **Address** page lists every name with its state. **Remove…** takes a name off your node, together with its certificate. Delete its DNS records afterwards, so that they do not point at a server that no longer knows the name. By default a node can have up to five names.

## Things that trip people up

**The name does not open, although it is ready.** The tunnel has to be connected. The Address page says so when it is not.

**A bare domain and `www`.** They are two names. Add both if both should work.

**A bare domain stops working one day.** Its A record holds the tunnel server's number, which could change. Metavinci's Address page always shows the current one.

**Cloudflare and similar proxies.** Switch the proxy off for this record, so that it is "DNS only". If you want to keep it on, tick **Prove ownership with a TXT record** before you add the name, because the CNAME cannot be seen from outside then.

**The name was registered before.** A name can belong to one node. If it is on another node, remove it there first.

**Names under `tunnel.hvym.link`.** Those are assigned automatically and cannot be added.

## If the computer is off

The name still leads to the tunnel server, but there is no node behind it to answer. Visitors see an error until your node is running and connected again.
