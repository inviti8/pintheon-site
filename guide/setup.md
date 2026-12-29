# Set up a node

The first time the admin page opens, it walks you through setup. It takes a few minutes and you do it once.

<figure>

![The first setup screen: a short explanation, the terms, and a Continue button](/img/setup.png)

<figcaption>The first screen of setup.</figcaption>
</figure>

Setup needs no account anywhere, costs nothing, and contacts nobody. The node is yours from the first screen.

## 1. Accept the terms

Read the terms, tick the box, and continue.

::: details If you have a launch token
Members of the Heavymeta Collective can start a node on their member account. Open **I have a launch token** on this screen and paste the launch token and the launch key. Everyone else leaves it closed. You can turn the same features on later without one; see [The advanced section](/guide/advanced).
:::

## 2. Name your node

Give the node a name and a short description. Visitors may see these.

## 3. Your keystore

Choose a password of at least ten characters and press **Download keystore**. The node makes a **keystore file**, locked with that password, and your browser saves it. Tick the box to say you have stored it, and press **Finish setup**.

::: danger Keep the keystore file and its password
They are the only way to log in. The node does not store your password and cannot reset it. Without the keystore file, nobody can open the node's protected data, including you. Keep a copy somewhere other than this computer.
:::

## Logging in afterwards

<figure>

![The login screen, asking for the keystore file and its password](/img/login.png)

<figcaption>Logging in takes the keystore file and its password.</figcaption>
</figure>

To log in, choose your keystore file and type its password. A session lasts an hour, and stays open across a page reload in the same browser.

Only one browser is logged in at a time. Logging in elsewhere with the keystore takes the session over.

## Where the admin page is

The admin page is at `https://local.pintheon.com:9999/admin`, a name that points at your own computer. It answers only there: it cannot be opened from another machine or through your public address. Metavinci opens it for you.
