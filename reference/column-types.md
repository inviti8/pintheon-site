# Column types

Every column has a type. The node checks each value against it when the value is written, whether you typed it, an app sent it, or a visitor's form did.

| Type | Shown as | Holds | Accepts |
|---|---|---|---|
| `text` | Text | Up to 2,000 characters | Anything |
| `longtext` | Long text | Up to 60,000 characters | Anything |
| `number` | Number | Whole or decimal numbers | `12`, `8.5`, `1,000` |
| `boolean` | Yes / no | A tick box | `true`/`false`, `yes`/`no`, `1`/`0` |
| `date` | Date | A day | `2026-01-31` |
| `datetime` | Date and time | A moment | `2026-01-31T14:30` |
| `choice` | Choice | One of a list you set, up to 200 | Only values on the list |

An empty value is always allowed.

## Changing a column's type

A type can be changed only if every value already in the column fits the new one. If one does not, the node refuses and says which.
