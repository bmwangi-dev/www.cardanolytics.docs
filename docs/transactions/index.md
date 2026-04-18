# Transactions Overview

The **Transaction Browser** is the heart of the Cardanolytics live experience. It provides a real-time, high-fidelity view of the pulse of the Cardano network.

## Live Pulse

The browser displays a continuous stream of transactions as they are indexed by our backend services. Each entry provides immediate access to:

- **Transaction Hash** — Unique identifier for the transaction.
- **Block Height** — The specific block in which the transaction was included.
- **ADA Values** — Clear breakdown of output amounts and fees.
- **Metadata** — Insights into Plutus scripts, UTXO counts, and validity status.

## Interaction

- **Click to Inspect** — Selecting any hash navigates to the [Discovery & Search](/docs/transactions/searching) view for a deep dive into that specific action.
- **Real-time Sync** — The browser automatically updates as new blocks are minted, ensuring you always have the latest data at your fingertips.

## Data Points at a Glance

Each transaction row in the live feed surfaces the following fields:

| Field | Description |
|---|---|
| `tx_hash` | 64-character hex identifier |
| `block` | Block height and slot number |
| `output_amount` | Total ADA transferred (in Lovelace) |
| `fees` | Network fee charged for the transaction |
| `script_count` | Number of Plutus smart contract scripts involved |

---
