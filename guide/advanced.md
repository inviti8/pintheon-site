# The advanced section

Most people never need this screen. It holds the parts of Pintheon that work with the Stellar network.

<figure>

![The Advanced screen](/img/advanced.png)

<figcaption>The Advanced screen. Sample data.</figcaption>
</figure>

## Off until you turn it on

A node set up the ordinary way starts with these features **off**. Nothing is missing: files, your homepage, databases and apps do not use them.

<figure>

![The Advanced screen of a new node, showing the wallet address and how to turn network features on](/img/advanced-off.png)

<figcaption>The Advanced screen of a new node.</figcaption>
</figure>

The node has made itself an account address for the Stellar network, which is empty. To turn the features on:

1. Send at least 10 XLM (the Stellar network's currency) to the address shown. The balance on the screen updates within a minute of it arriving.
2. Press **Turn on network features**. The node joins the Heavymeta Collective and creates its own record on the network, paid from that balance. Both are public and cannot be undone.

If a step fails, nothing is lost: fix the cause and press the button again. A node started with a launch token has these features on from the beginning.

## What is here

- **The node's account.** Each node has its own account on the Stellar network, and this screen shows its address and balances.
- **Publishing a file on the network.** Recording a file's address on the network, so others can find it and verify it is yours.
- **Transactions.** What the node has sent, and anything still waiting.

::: warning In progress
The contracts these features use are newly deployed, and turning the features on has not been tested from start to finish yet. Until it has, treat this screen as a preview.
:::

::: info Planned for a later release
Paying other nodes to keep a copy of a file online while your computer is off is not part of this release.
:::

## Why it is tucked away

Running a node, serving a site and keeping databases need none of this. It is here for people who want their node to take part in the network directly and pay for that themselves.
