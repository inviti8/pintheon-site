# How it compares

Pintheon overlaps with three kinds of service. It replaces none of them completely, and it is worth knowing where each is the better choice.

## Pinning services

Pinning services keep your IPFS files online on their servers and charge by storage and traffic, usually monthly.

| | Pinning service | Pintheon |
|---|---|---|
| Where files are | Their servers | Your computer |
| Online when your computer is off | Yes | No |
| Cost grows with | Storage and traffic | Your own disk |
| Account needed | Yes | No account holds your files |
| Speed for far-away visitors | Usually better | Depends on your connection |

**Choose a pinning service** when files must stay online regardless of your computer. The two also work together: a file on your node has the same address anywhere it is pinned.

## Website hosts

Static site hosts serve a folder of files from their network.

| | Website host | Pintheon |
|---|---|---|
| Publishing | Upload or connect a code repository | Upload a ZIP, or pick a file |
| Data behind the page | A separate service you connect | Built in: a database linked to the page |
| Traffic a site can take | Large | What a home connection can carry |

**Choose a website host** for a site that must stay fast under heavy traffic.

## Online spreadsheets and form builders

Online database tools give you tables with public forms.

| | Online database tool | Pintheon |
|---|---|---|
| Where the data is | Their servers | A file on your disk |
| Public forms | A form they host, with a share link | Your own page, with one line of script |
| What visitors can do | Fill a form; sometimes view a table | See or add rows, column by column, as you allow. Never edit or delete |
| Limits | Rows and users, by plan | [Fixed limits](/reference/limits) sized for one node |
| Taking your data out | Export | It is already yours: SQLite and CSV |

**Choose an online tool** when several people need to edit the same tables together. A Pintheon node has one owner.

## Where Pintheon fits

One person, or a small business, who wants a website with some data behind it (orders, bookings, a mailing list) and wants to hold that data themselves.
