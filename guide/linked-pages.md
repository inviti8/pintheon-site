# Pages that use a database

A page on your node can show rows from a database, or let visitors add rows: an order form, a guestbook, a price list that updates when you edit the sheet.

It takes three steps, all from the database's **More** menu, under **Pages that use this database**.

<figure>

![A database's More menu](/img/data-menu.png)

<figcaption>The More menu of a database.</figcaption>
</figure>

## 1. Link the page

Choose the homepage or an HTML file on your node, and **Link**. A page uses one database.

<figure>

![The dialog listing linked pages](/img/data-pages.png)

<figcaption>The linked pages of a database, and whether each is ready.</figcaption>
</figure>

## 2. Add one line to the page

The page needs this line inside it:

```html
<script src="/data/client.js"></script>
```

Add it yourself, or press **Add it for me**:

- For an uploaded website, the node adds the line to the site's `index.html`.
- For a single HTML file, the node makes a copy with the line added and links that copy instead. The copy has a **new address**, which the node tells you; the original file is unchanged.

The dialog shows **Ready** once the page has the line.

## 3. Choose what visitors may do

Press **Visitors** beside the page. For each sheet, tick:

- **Visitors can see its rows**, and which columns they see.
- **Visitors can add rows**, and which columns they fill in.

<figure>

![Choosing what visitors of a page can see and add](/img/data-visitors.png)

<figcaption>What visitors of the homepage may do, sheet by sheet.</figcaption>
</figure>

Nothing is open until you tick it. Unticking, unlinking the page or deleting the database closes it at once.

::: warning What you let visitors see is public
Anyone who opens the page can read every row of the columns you tick, not only the rows your page chooses to show. Leave private columns unticked: they are never sent, and cannot be searched, sorted or filtered by a visitor.
:::

## What visitors can never do

Change a row. Delete a row. See a sheet or column you did not tick. Read back a row they just added, unless you also let them see that sheet.

## Using it in the page

With the line in place, the page can call:

```js
// show products, cheapest first
const { rows } = await Pintheon.sheet('Products').rows({ sort: 'Price' });

// take an order
await Pintheon.sheet('Orders').add({ Buyer: 'Ada', Item: 'Harbour print' });
```

Sheets and columns are called by the names you see in the admin page. The full list is in [The page script](/reference/page-script).

::: tip Showing what visitors typed
Text that came from a visitor should be put on the page as text, never as HTML. `Pintheon.text(element, value)` does that.
:::

## Limits that protect you

A visitor can add 20 rows an hour from one page view, and 60 an hour from one address; all visitors of a page together can add 1,000 rows a day to a sheet. Rows visitors add are marked as theirs in the sheet. See [Limits](/reference/limits).
