# Your own domain name

A tunnelled node gets an address under `tunnel.hvym.link` made from its account address, which is long and not something you would print on a card. If you own a domain name, you can make your node answer at it instead, for example `gallery.example.com`.

::: info What has been tried
These steps have been tried from start to finish with a CNAME record on a name such as `gallery.example.com`, and with a bare domain that uses a plain A record and the TXT method. ALIAS and ANAME records have not been tried yet.
:::

## What you need

- A domain name you own, and the login for wherever its DNS records are managed (usually the company you bought it from).
- A node that is [connected to the tunnel](/system/tunnel).

You keep your domain and its DNS. Pintheon never manages them for you; you add one record that points a name at the tunnel.

## The steps

### 1. Register the name in Metavinci

In Metavinci's tray menu: **Warren → Custom Domains → Add Domain...**

Type the name you want, such as `gallery.example.com`, leave **Verification** on **CNAME (Recommended)**, and press **Register Domain**.

Metavinci shows the DNS record to create.

### 2. Add the record at your DNS provider

Log in to your DNS provider and add the record Metavinci showed. It will look like this, for example:

| Type | Host (name) | Value (target) |
|---|---|---|
| CNAME | `gallery` | `tunnel.hvym.link` |

The value can differ; use exactly what Metavinci shows. Most providers want only the first part of the name (`gallery`) in the Host box, and add your domain themselves.

### 3. Verify

Back in Metavinci, press **Verify Domain**. The tunnel server looks up your record. If it is there, the name is verified.

A new DNS record can take from a few minutes to a few hours to be visible everywhere. If verification says the record was not found or does not match, and the record is right, wait half an hour and press **Verify** again: after a change, the old answer can linger that long. By default a registered name must be verified within 72 hours, or it has to be registered again.

### 4. Wait for the certificate

Once the name is verified, Metavinci says "Domain verified! SSL is being provisioned." The tunnel server then gets a security certificate for the name by itself, so your site opens over HTTPS. There is nothing for you to do, and it usually takes a minute or two.

Until the certificate exists, opening the name gives a security error in the browser. **Manage Domains...** has an SSL column that shows when it is ready. If it is still not ready after an hour, something went wrong on the server that Metavinci cannot show you: remove the name and register it again, or ask for help.

### 5. Tell your node its name

In the node's admin page, under **Settings → Public address**, enter the name. Links the node hands out, such as **Copy link** on the Files screen, then use your domain. The node also records the name on its own network account and in the description it publishes about itself.

Your site is now at `https://gallery.example.com`.

## How it works

```mermaid
flowchart LR
  v([Visitor]) -->|gallery.example.com| dns[(Your DNS: CNAME)]
  dns -->|points at| t[Tunnel server]
  t -->|knows whose name it is| m[Metavinci]
  m --> n[Your node]
```

Your record sends visitors of your name to the tunnel server. The server keeps a list of which verified name belongs to which node, and passes the request down that node's tunnel. Only the holder of the node's key can register a name for it, and only someone who controls the domain's DNS can make it verify, so nobody else can point your name at their node or their name at yours.

## Managing names

**Warren → Custom Domains → Manage Domains...** lists every name with its status, whether its certificate is ready and when it was verified, and lets you verify a pending one or remove one. Removing a name also retires its certificate. By default a node can have up to five names.

## Things that trip people up

**A bare domain, such as `example.com`.** DNS does not allow a CNAME record on a bare domain. The simplest answer is a name with something in front, such as `www.example.com` or `shop.example.com`. A bare domain can still work in two ways, both verified the ordinary way, with **CNAME (Recommended)** selected, or with a [TXT record](#the-other-way-to-verify-a-txt-record):

- Many providers offer a record for bare domains that behaves like a CNAME, called ALIAS, ANAME or "CNAME flattening". Point it at the value Metavinci shows. This is the better choice.
- A plain A record with the tunnel server's address also verifies. It will stop working if that address ever changes, so use it only if your provider offers nothing else.

**Cloudflare and similar proxies.** If your DNS provider offers to proxy the record (Cloudflare's orange cloud), turn that off for this record so it is "DNS only". With proxying on, the record no longer looks like a CNAME from outside, and verification and the certificate both fail.

**A name already in use.** A name can belong to one node. If it is registered to another node, remove it there first.

**Names under `tunnel.hvym.link`.** Those are assigned automatically and cannot be registered.

## The other way to verify: a TXT record

Choose **TXT Record** in the Add Domain dialog when you cannot create a plain CNAME for the name. Metavinci shows a second record to add, which proves the domain is yours:

| Type | Host (name) | Value |
|---|---|---|
| TXT | `_hvym-verify.gallery` | The `hvym-verify=...` text Metavinci shows |

That record only proves ownership. The name itself must still point at the tunnel server, by whatever record your provider offers for that.

## If the computer is off

The name still leads to the tunnel server, but there is no node behind it to answer. Visitors see an error until your node is running and connected again.
