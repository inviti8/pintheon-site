# The page script

For pages served by a node and [linked to a database](/guide/linked-pages).

```html
<script src="/data/client.js"></script>
```

The script defines one object, `Pintheon`. It holds no secret: the node decides what each page may do.

## `Pintheon.sheets()`

Resolves to what this page may use:

```js
[
  { name: 'Products', see: ['Name', 'Price'], add: null },
  { name: 'Orders', see: null, add: [{ name: 'Buyer', type: 'text', options: [] }] },
]
```

`see` and `add` are `null` where that is not allowed. Sheets with neither are not listed.

## `Pintheon.sheet(name).rows(options)`

Reads rows of a sheet visitors may see.

| Option | Meaning |
|---|---|
| `limit` | Up to 100 |
| `offset` | Rows to skip |
| `sort`, `descending` | A column name; `true` for largest first |
| `search` | Text to look for |
| `filters` | `[{ column: 'Price', op: 'lt', value: 50 }]` |

Resolves to `{ rows: [{ id, added, values: { Column: value } }], total, offset, limit }`. Only columns ticked for visitors are returned, and only those can be sorted, searched or filtered on.

## `Pintheon.sheet(name).add(values)`

Adds one row: `{ Column: value }`. Resolves to `{ added: true }`. The new row is not returned.

## `Pintheon.text(element, value)`

Puts a value into an element as plain text. Use it, or `textContent`, for anything a visitor wrote. Never put visitors' text into `innerHTML`.

## Errors

A failed call rejects with an `Error` whose `message` can be shown to the visitor and whose `status` is one of:

| Status | Meaning |
|---|---|
| 400 | A value was not acceptable, or no such column |
| 403 | Not open to visitors of this page |
| 404 | This page is not linked to a database |
| 429 | Too many requests for now |
| 0 | The node could not be reached |

## A complete example

```html
<ul id="products"></ul>
<form id="order"><input name="buyer" required> <button>Order</button></form>
<p id="message"></p>

<script src="/data/client.js"></script>
<script>
  const list = document.getElementById('products');
  Pintheon.sheet('Products').rows({ sort: 'Price' }).then(({ rows }) => {
    for (const row of rows) {
      const item = list.appendChild(document.createElement('li'));
      Pintheon.text(item, row.values.Name + ', ' + row.values.Price);
    }
  });

  document.getElementById('order').onsubmit = async (event) => {
    event.preventDefault();
    const message = document.getElementById('message');
    try {
      await Pintheon.sheet('Orders').add({ Buyer: event.target.buyer.value });
      Pintheon.text(message, 'Thank you.');
    } catch (error) {
      Pintheon.text(message, error.message);
    }
  };
</script>
```
