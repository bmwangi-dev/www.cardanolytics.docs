# Query Studio

The **Query Studio** is a professional-grade analytics environment designed for developers, researchers, and power users who need raw, unfiltered access to the Cardanolytics data lake.

## Getting Started

Open the Query Studio from the left sidebar under **Transactions → Query Studio**. The environment is split into three panels:

1. **Data Catalog** _(left)_ — Browse all available tables, columns, and data types.
2. **SQL Editor** _(center)_ — Write and execute PostgreSQL queries.
3. **Results & Visualizer** _(right/bottom)_ — View, chart, and export your results.

## Features

### 1. Raw SQL Execution

Write and execute native **PostgreSQL** queries directly against the indexed blockchain database. The Data Catalog sidebar lets you explore table structures, column types, and sample records before you write a single line.

```sql
-- Example: Top 10 most active addresses by output value
SELECT
  address,
  SUM(value) / 1000000.0 AS total_ada,
  COUNT(*)              AS tx_count
FROM transaction_outputs
GROUP BY address
ORDER BY total_ada DESC
LIMIT 10;
```

Press **Ctrl+Enter** (or the **Run** button) to execute. Results appear in the panel below.

### 2. Smart Visualizer

The Studio isn't just for text results. The built-in **Smart Visualizer** analyses the columns in your result set and automatically suggests the best chart type:

| Result Shape | Suggested Chart |
|---|---|
| Two numeric columns | Bar or Line chart |
| Time column + numeric | Area / Time-series chart |
| Category + proportion | Donut chart |
| Free-form | Raw table (default) |

Large Lovelace values are automatically converted to human-readable **ADA** and long hashes are truncated for a clean display.

### 3. CSV Export

Once you've crafted the perfect query, click **Export CSV** to download the full dataset:

- Human-readable column headers.
- Force-string formatting for long hashes (prevents scientific notation in Excel).
- UTF-8 BOM encoding for universal spreadsheet compatibility (Excel, Google Sheets).

## Available Tables

| Table | Description |
|---|---|
| `transactions` | Core transaction metadata |
| `transaction_inputs` | Input UTxOs per transaction |
| `transaction_outputs` | Output addresses and values |
| `blocks` | Block headers, slot numbers, epoch info |
| `scripts` | Plutus script executions |
| `metadata` | On-chain arbitrary metadata |

> **Note:** More tables will be added as Cardanolytics indexes additional on-chain data (governance actions, DRep votes, stake pool stats).

## Security

The Query Studio enforces **READ-ONLY** access. Any attempt to modify the database state (`INSERT`, `UPDATE`, `DELETE`, `DROP`) will be automatically rejected by the safety engine before it reaches the database.

---
