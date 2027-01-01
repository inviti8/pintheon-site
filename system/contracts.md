# Contracts and the collective

::: warning In progress
The contracts are deployed on the Stellar main network. A node joining through them has not been tested from start to finish yet.
:::

Running a node, serving a site and keeping databases need none of this. It is the optional layer for people who want their node to take part in a shared network, on the [Stellar](https://stellar.org) network.

## What it adds

| Feature | What it does |
|---|---|
| A node account | Each node has its own account, which it controls |
| Publishing a file | Recording a file's address on the network, as yours |
| The collective | Membership, which a node takes up when its owner turns network features on |

Paying other nodes to keep a copy of a file online when yours is off is planned for a later release.

## Addresses

On the Stellar main network. A node is built with the registry's address and reads the others from it when it starts.

| Contract | What it is for | Address |
|---|---|---|
| Registry | Lists the addresses of the others | `CABA6PSIFRW6AANXRLMMGDXRYQPAX3KDFJ7AK5ZLOE7W3KJF5ZZRVTUD` |
| Collective | Membership, and recording published files | `CA5JPWSM33MDUE55UOXG3AF3REN476OQP3SNPARR3G4QPVH27KVB4LHK` |

## Where to find it in the node

Under [Advanced](/guide/advanced) in the admin page.

## Paying for it yourself

You pay for these features yourself: you send funds to the node's own account, and the node spends from it. No card and no payment company are involved. A new node starts with them off; [The advanced section](/guide/advanced) says how to turn them on.
