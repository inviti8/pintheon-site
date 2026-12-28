# Keeping your node safe

## The three things to keep

1. **Your keystore file and its password.** The only way to log in. Keep a copy away from this computer.
2. **Your databases.** Download each one from its **More** menu now and then. The file is ordinary SQLite.
3. **Your files.** A node is not a backup. Keep the originals of anything that matters.

## Who can do what

| Who | Can |
|---|---|
| You, with the keystore | Everything |
| An app or agent with a key | Only what that key allows |
| A visitor to a linked page | See or add what you ticked for that page |
| Anyone else on the internet | Fetch your public files and pages |
| Another computer on your network | Nothing on the admin page: it answers only on the node's own machine |

## Good habits

- **Only add HTML files you trust.** Every page on your node is, to a browser, part of the same site, so any HTML file you add can do what your linked pages can.
- **Give keys the least they need**, and remove the ones you no longer use.
- **Tick as few columns as possible** for visitors. What they can see is public.
- **Treat published files as permanent.** Deleting your copy does not delete copies others made.

## If something goes wrong

- **Lost password or keystore:** it cannot be recovered. This is deliberate: nobody else can get in either.
- **A key got out:** remove it on the Apps screen. Access ends at once.
- **Visitors are adding junk:** untick "Visitors can add rows" for that page. Then delete the rows.

The reasoning behind all of this is in the [Security model](/system/security).
