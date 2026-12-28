# The key API

For apps and agents that hold a [key](/guide/apps-and-agents). All of it is under `/data/v1` on the node's admin port, which answers only on the node's own computer.

```
https://127.0.0.1:9999/data/v1/...
Authorization: Bearer pk_...
```

Requests and answers are JSON. Sheets can be named by id or by name, columns by name. A refusal is `{"error": "..."}` with one of these statuses:

| Status | Meaning |
|---|---|
| 400 | The request, or a value in it, is not acceptable. The message says why |
| 401 | No key, or not a working one |
| 403 | The key is not allowed to do that |
| 404 | No such database, sheet, column or row |
| 413 | Too large (8 MB at most) |
| 429 | Too many requests |

## The key itself

| | |
|---|---|
| `GET /key` | The key's name, permissions and expiry |

## Files

| | Needs |
|---|---|
| `GET /files` | Files: see. Lists name, type, size, address, directory, encrypted |

Adding files uses the upload routes: `POST /api_upload` (form field `file`, optional `directory`) and `POST /api/upload_folder` (form fields `files[]`), with the same `Authorization` header. They need Files: see and add. `POST /api_upload_homepage` (form field `file`, a ZIP) also needs the key's "replace the homepage" permission.

## Databases

| | Needs |
|---|---|
| `GET /databases` | Lists the databases the key may read |
| `POST /databases` `{name}` | "Create databases". The key then manages what it created |
| `GET /databases/<db>` | Read. Sheets and columns |

## Sheets and columns

All need "rows, plus sheets, columns and page links" on the database.

| | |
|---|---|
| `POST /databases/<db>/sheets` | `{name, columns: [{name, type, options}]}` |
| `PATCH /databases/<db>/sheets/<sheet>` | `{name}` |
| `DELETE /databases/<db>/sheets/<sheet>` | |
| `POST /databases/<db>/sheets/<sheet>/columns` | `{name, type, options}` |
| `PATCH /databases/<db>/sheets/<sheet>/columns/<column>` | `{name, type, options}`, any of them |
| `DELETE /databases/<db>/sheets/<sheet>/columns/<column>` | |

Types are listed in [Column types](/reference/column-types).

## Rows

| | Needs |
|---|---|
| `GET /databases/<db>/sheets/<sheet>/rows` | Read |
| `POST /databases/<db>/sheets/<sheet>/rows` `{rows: [{Column: value}]}` | Read, add and change rows |
| `PATCH /databases/<db>/sheets/<sheet>/rows/<row>` `{values: {Column: value}}` | Read, add and change rows |
| `DELETE /databases/<db>/sheets/<sheet>/rows/<row>` | Read, add and change rows |

Reading takes these query parameters:

| Parameter | Meaning |
|---|---|
| `limit` | Rows to return, 100 unless given, 500 at most |
| `offset` | Rows to skip |
| `sort`, `descending=true` | A column name |
| `search` | Text to look for in every column |
| `filters` | JSON: `[{"column": "Price", "op": "gt", "value": 10}]` |

Filter operations: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `contains`, `empty`, `notempty`.

The answer is `{rows, total, offset, limit}`. Adding rows is all or nothing: if one row is refused, none are added.

```bash
curl -k https://127.0.0.1:9999/data/v1/databases/<db>/sheets/Sales/rows \
  -H "Authorization: Bearer pk_..." -H "Content-Type: application/json" \
  -d '{"rows": [{"Item": "Harbour print", "Quantity": 1, "Price": 45}]}'
```

## Page links

| | Needs |
|---|---|
| `GET /links` | Lists links to databases the key may read, and whether each page is ready |
| `PUT /links` `{page, database}` | Sheets, columns and page links, on that database |
| `DELETE /links` `{page}` | The same |

`page` is `"homepage"` or a file's content address. A key can link a page; only the owner, in the admin page, decides what its visitors may see or add.

## The certificate

The admin port uses a certificate the node made for itself. Verify it against the node's own certificate file rather than switching verification off; Metavinci does this for the agent tools.
