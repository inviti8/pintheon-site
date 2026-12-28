# Agents

An AI agent can work with your node: keep a sales sheet up to date, add files, set up a database for a page it is building.

::: warning Not in a released installer yet
Agent Access is built in Metavinci and will be in its next release.
:::

## How it is wired

Agents do not talk to the node directly. Metavinci offers them a set of tools over the Model Context Protocol (MCP), and Metavinci makes the requests to the node with a [key](/guide/apps-and-agents) you created.

```mermaid
flowchart LR
  a([Agent]) -->|tools, with an access token| m[Metavinci]
  m -->|key| n[Node, admin door]
```

## Turning it on

It is off until you turn it on.

1. In the node's admin page, on the **Apps** screen, make a key with what the agent should be allowed to do.
2. In Metavinci's tray menu: **Agent Access (MCP) → Set Pintheon Key**, and paste it.
3. **Agent Access (MCP) → Turn On**, and confirm.
4. **Copy Connection Details**, and paste them into your agent app.

The connection details hold an address on this computer and an access token. The token is only ever copied to your clipboard, never shown on screen. **Replace Access Token** makes a new one and ends the old.

It works with any agent app that supports MCP over HTTP with a header. The copied text includes a ready-made line for Claude Code and a block for other apps.

## What that gives you

- **Only on your computer.** The tools listen on this machine alone and refuse requests that come from a web page or another machine.
- **Only what the key allows.** An agent can do exactly what the key you pasted permits.
- **A check before removing structure.** Deleting a sheet or a column asks you first, in a Metavinci dialog, and the answer defaults to No.
- **Two switches to stop it.** Turn Agent Access off in Metavinci, or remove the key on the Apps screen.

## The tools

**The app** (7): the node's status; start, stop and update the node; the tunnel's status; connect and disconnect the tunnel.

**The node** (21), all bounded by the key:

| Area | Tools |
|---|---|
| Key | What this key may do |
| Files | List files, list directories, create a directory, upload a file |
| Databases | List, describe, create |
| Sheets | Create, rename, delete |
| Columns | Add, change, delete |
| Rows | List, add (up to 5,000 at once, all or none), change, delete |
| Pages | List links, link a page, unlink a page |

Deleting a row does not ask first; deleting a sheet or column does.

## What agents cannot do

Log in as you, make or remove keys, delete a database, or decide what visitors of a page may see or add. Those stay with you, in the admin page.
