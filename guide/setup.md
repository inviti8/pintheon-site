# Set up a node

The first time the admin page opens, it walks you through setup. It takes a few minutes and you do it once.

<figure>

![The first setup screen, asking for a launch token and launch key](/img/setup.png)

<figcaption>The first screen of setup.</figcaption>
</figure>

## 1. Launch token and launch key

A node needs a **launch credential** to start: a launch token and a launch key. Today they come from the Heavymeta Collective: its launch page gives you the token and emails you the key. Paste both, accept the terms, and continue.

## 2. Your keystore

The node then makes a **keystore file** and asks you for a password to lock it. Download the file and keep it.

::: danger Keep the keystore file and its password
They are the only way to log in. The node does not store your password and cannot reset it. Without the keystore file, nobody can open the node's protected data, including you. Keep a copy somewhere other than this computer.
:::

## 3. Name your node

Give the node a name and a short description. Visitors may see these.

## Logging in afterwards

<figure>

![The login screen, asking for the keystore file and its password](/img/login.png)

<figcaption>Logging in takes the keystore file and its password.</figcaption>
</figure>

To log in, choose your keystore file and type its password. A session lasts an hour, and stays open across a page reload in the same browser.

Only one browser is logged in at a time. Logging in elsewhere with the keystore takes the session over.

## Where the admin page is

The admin page is at `https://local.pintheon.com:9999/admin`, a name that points at your own computer. It answers only there: it cannot be opened from another machine or through your public address. Metavinci opens it for you.
