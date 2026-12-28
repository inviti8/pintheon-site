# Databases

A database is where you keep records: sales, contacts, stock. It looks and works like a spreadsheet, so there is little to learn.

<figure>

![The Data screen listing two databases](/img/data-list.png)

<figcaption>The Data screen. Sample data.</figcaption>
</figure>

## Creating one

On the **Data** screen choose **New database** and give it a name. A database has one or more **sheets**, each with its own columns and rows, shown as tabs along the bottom.

<figure>

![A sheet open as a grid](/img/data-sheet.png)

<figcaption>A sheet. Click a cell to select it; type to change it.</figcaption>
</figure>

## Working in a sheet

| To | Do this |
|---|---|
| Select a cell | Click it, or use the arrow keys |
| Change a cell | Start typing, or double-click, or press F2 |
| Finish and move down | Enter |
| Finish and move right | Tab |
| Cancel a change | Escape |
| Empty a cell | Delete |
| Tick or untick a yes/no cell | Space |
| Add a row | Type in the blank row at the bottom |
| Add many rows | Copy cells from another spreadsheet and paste |
| Delete rows | Tick them on the left, then delete |

Changes are saved as you make them. There is no save button.

## Columns

Click a column's name to rename it, change its type, sort or filter by it, or delete it. The **+** at the right adds a column.

<figure>

![The dialog for one column](/img/data-column.png)

<figcaption>A column's dialog.</figcaption>
</figure>

Every column has a type, and the node checks what you type against it, so a price column cannot end up holding a word. See [Column types](/reference/column-types).

## Finding things

- **Search** looks through every column of the sheet.
- **Sort** and **filter** are in each column's dialog. Active ones show as chips above the grid.
- The bottom row shows totals for number columns.

## Getting data in and out

- **Import CSV** adds rows from a CSV file. If any row is wrong, nothing is imported and you are told which row.
- **Export CSV** saves the sheet.
- **More → Download the database** saves the whole database as one SQLite file, which many programs can open.

## Safety net

Before the first change each day, the node keeps a copy of the database as it was. Seven days of copies are kept on the node.

## Private until you say otherwise

A database is visible only to you. It becomes reachable by others in exactly two ways, both of which you set up: a [key](/guide/apps-and-agents) for an app or agent, or a [linked page](/guide/linked-pages) for visitors.
