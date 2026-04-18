# Discovery & Search

Cardanolytics provides powerful discovery tools to find exactly what you're looking for within the massive Cardano ledger.

## Global Search Bar

At the top of the platform you'll find the **Global Discovery Bar**. Paste any of the following identifiers and press **Enter** to instantly navigate to the relevant view:

- **Transaction Hash** — Direct access to inputs, outputs, fees, and metadata.
- **Block Hash** — Explore all transactions included in a specific block.
- **Block Height** — Jump to a block by its position in the chain.
- **Stake Address** _(Coming Soon)_ — View account history and staking rewards.

## How It Works

```
User pastes hash → Type detection → Redirect to correct view
```

1. You paste a 64-character hex string into the search bar.
2. The engine inspects the prefix and length to determine whether it is a transaction hash or block hash.
3. You are instantly redirected to the appropriate detail page — no extra clicks required.

## Intelligent Redirection

The search engine is designed to detect the type of identifier provided and redirect you to the most relevant analytics view. This **zero-click** approach minimizes the time between discovery and insight.

## Transaction Detail View

Once a transaction hash is resolved, you'll see:

- **Inputs** — Source UTxOs and their addresses.
- **Outputs** — Destination addresses and ADA amounts.
- **Contract Scripts** — Any Plutus scripts that were executed.
- **Metadata** — Arbitrary on-chain data attached to the transaction.
- **Fees & Deposit** — Full cost breakdown.

---
