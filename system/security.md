# Security model

What Pintheon protects, from whom, and what it does not promise.

## The rules it is built on

1. **The data belongs to the node's owner.** Nothing is readable by anyone else unless the owner opened it.
2. **Closed until opened.** A new database, sheet, column or key allows nothing by default.
3. **A page holds no secret.** Anything inside a web page can be read by whoever opens it, so the node never trusts a page. It checks every request against what the owner allowed.
4. **Least power.** Keys carry only what was ticked. Visitors can never change or delete.

## Who is kept out, and how

| Someone who | Is stopped by |
|---|---|
| Opens the admin page from another computer | The admin door answers only on the node's own machine, to its own name |
| Points their own web address at your machine to reach the admin page | The same check: any other name is refused |
| Copies the node's disk | The node's secrets are sealed with a key that needs the keystore |
| Records one of your admin requests and sends it again | Every request is signed and accepted once |
| Guesses at login | Login attempts are limited, and need the keystore itself |
| Has a key and tries more than it allows | Every request is checked against the key's permissions |
| Finds a key in the node's files | Keys are stored only as fingerprints |
| Visits a linked page and asks for hidden columns | Hidden columns are never sent, and cannot be sorted, filtered or searched on |
| Makes another website send requests to your linked page | Requests a browser marks as coming from another site are refused |
| Floods a form | Limits per page view, per visitor address and per day |
| Uploads an archive built to fill the disk | Archives are measured before anything is unpacked |

## What it does not protect against

- **A page you added yourself.** Every page on your node is, to a browser, one site. An HTML file you add can do whatever your linked pages can. Only add pages you trust.
- **What you made public.** Columns ticked for visitors can be read in full by anyone.
- **Your computer being taken over.** Someone in control of the machine controls the node.
- **Losing the keystore.** There is no recovery.
- **Being offline.** The node is as available as the computer it runs on.

## Checked independently

The node was put through a security audit with a test suite that attacks each of the protections above. The weaknesses it found in the node were fixed, and the suite is run again after changes.

## Reporting a problem

Open an issue at [github.com/inviti8/pintheon](https://github.com/inviti8/pintheon/issues). For something that should not be public yet, say only that you have a security report and ask for a private contact.
