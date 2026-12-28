# Apps and agents

An app or an AI agent can work with your node if you give it a **key**. A key allows only what you choose, and you can remove it at any time.

<figure>

![The Apps screen listing keys](/img/apps.png)

<figcaption>The Apps screen: each key and what it may do. Sample data.</figcaption>
</figure>

## Making a key

On the **Apps** screen choose **Connect an app or agent**.

<figure>

![The dialog for making a key](/img/apps-connect.png)

<figcaption>Choosing what a key may do.</figcaption>
</figure>

| Setting | Choices |
|---|---|
| Files | No access · see files · see and add files |
| Replace the homepage | Off unless ticked. Offered only with "see and add files" |
| Databases | No access · read · read, add and change rows · rows plus sheets, columns and page links |
| One database | The same choices, for a single database, overriding the line above |
| Create databases | Whether it may make new ones, which it then manages |
| Expires after | A number of hours, or never |

The key is shown **once**. Copy it into the app then; the node keeps no copy it can show you again. If you lose it, remove the key and make another.

## Give the least that works

A key is as powerful as what you tick. An agent that only records sales needs one database at "read, add and change rows", and nothing for files.

Replacing the homepage is its own tick box because the homepage is what every visitor's browser runs.

## Removing a key

**Remove** ends that key's access immediately. Nothing else is affected.

## What a key can never do

Log in as you. Open the admin page. Make or remove keys. Delete a database. Decide what visitors of a page may see.

## Agents

AI agents reach the node through Metavinci, on the same computer, using a key you made. See [Agents](/system/agents).

Developers: the routes a key can call are in [The key API](/reference/key-api).
