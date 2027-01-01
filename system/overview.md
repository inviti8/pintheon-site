# The whole system

Pintheon is the node. Around it are a few other parts, each with one job.

```mermaid
flowchart LR
  visitor([Visitor's browser]) -->|your public address| tunnel[Tunnel server]
  tunnel -->|encrypted link, opened from your side| mv[Metavinci]
  subgraph yours [Your computer]
    mv --> pub[Public port]
    owner([You]) --> admin[Admin page]
    agent([AI agent]) -->|key| mv
    pub --> node[Pintheon node]
    admin --> node
    mv -->|key| node
    node --> ipfs[(IPFS store: files)]
    node --> dbs[(Databases)]
  end
  node -.->|optional| stellar[(Stellar network)]
```

| Part | What it is | Where it runs |
|---|---|---|
| [The node](/system/node) | Pintheon itself: files, homepage, databases, keys | Your computer |
| [Metavinci](/system/metavinci) | The desktop app that installs, starts and connects the node | Your computer |
| [The tunnel](/system/tunnel) | Carries visitors' requests to your node | A server on the internet, plus Metavinci |
| [Agents](/system/agents) | AI agents working with the node through Metavinci | Your computer |
| [Contracts and the collective](/system/contracts) | Optional network features and membership | The Stellar network |

## Two doors

The node has two doors, and keeping them apart is the centre of its design.

**The admin door** is for you. It opens only on the computer the node runs on, and needs your keystore. Everything that changes the node goes through it, or through a key you made there.

**The public door** is for everyone else. Through it, visitors can fetch your files and pages, and do what you allowed on linked pages. Nothing else is behind it.

## A visitor's request

```mermaid
sequenceDiagram
  participant V as Visitor
  participant T as Tunnel server
  participant M as Metavinci
  participant N as Node, public door
  V->>T: open your address
  T->>M: pass it down the link
  M->>N: hand it to the node
  N-->>V: your page
  V->>N: page script asks for a pass
  N-->>V: pass, and what this page may do
  V->>N: read rows / add a row
  N-->>V: only what you ticked
```

## Your request

You open the admin page on the node's own computer and log in with the keystore. From then on every request your browser sends is signed and usable once, so a copy of one cannot be sent again.

## What is live today

| Part | State |
|---|---|
| The node | <span class="status live">Built</span> and tested, including on the container image |
| Metavinci | <span class="status live">Built</span>; the release with the current node is still to come |
| The tunnel | <span class="status soon">In progress</span>: tested end to end on one machine, production server to be updated |
| Agent tools | <span class="status live">Built</span>, in the next Metavinci release |
| Contracts | <span class="status live">Deployed</span> on the Stellar main network; a node joining through them is still being tested |
