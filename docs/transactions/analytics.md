# Analytics Dashboard

The **Analytics Dashboard** transforms raw ledger data into actionable insights through sophisticated visualizations and trend mapping.

## The Layered Pulse

Our signature **Layered Pulse** chart provides a high-fidelity view of network activity over time:

- **Trend Detection** — Compare transaction counts, fees, and volumes across configurable time windows.
- **Segmented Data** — Visualize how different transaction types (Simple vs. Smart Contract) contribute to the network's overall load.
- **Interactive Hover** — Hover over any point in the wave to see the exact values for that slot.

## Key Metrics

| Metric | Description |
|---|---|
| **TPS** | Real-time transactions per second across the Cardano network. |
| **ADA Velocity** | Rate of ADA movement — a proxy for network economic activity. |
| **Fee Dynamics** | Average and peak fees during selected time periods. |
| **Script Execution Rate** | Proportion of blocks that include Plutus smart contract calls. |

## Chart Types

The dashboard renders multiple chart variants depending on the selected metric:

- **Area Chart** — Default view for volume-over-time data (e.g., total ADA moved per block).
- **Bar Chart** — Compare discrete metrics across blocks or epochs.
- **Candlestick** _(Coming Soon)_ — OHLC-style view for fee ranges within an epoch.

## Filters & Controls

Use the control panel in the top-right corner of the dashboard to:

1. Select a **time window** — Last 100 blocks, Last 24 hours, Last epoch.
2. Toggle between **transaction types** — All, Simple, Script-based.
3. Switch the **base unit** — Display values in Lovelace or converted ADA.

---
