# FARMTRACE

## Privacy-First Farmer-to-Consumer Agricultural Marketplace on Midnight

> **"From Farm to City. Verified by Trust."**

FarmTrace is a production-grade Web3 application built for the Midnight blockchain ecosystem. It connects smallholder agricultural producers directly with urban city consumers while enforcing privacy-preserving zero-knowledge verification, transparent pricing, supply-chain traceability, and automated weight discrepancy detection.


---

## 🌐 Live Public Vercel Deployment

- **Live Web App**: [https://temporary-flying-mandolin-q7pk0e7.vercel.app](https://temporary-flying-mandolin-q7pk0e7.vercel.app)
- **Deployment Platform**: Vercel
- **Status**: Active & Operational

---

## 1. Problem & Vision

### Problem
* **Intermediary Exploitation**: Farmers lose up to 50% of produce value to opaque middlemen.
* **Consumer Uncertainty**: Urban consumers cannot verify where food was grown, harvest dates, or whether organic certifications are authentic.
* **Logistics Discrepancy & Spoilage**: Transport weight losses and quality downgrades lack tamper-evident proof records.

### Vision
FarmTrace establishes a direct, verifiable link:
$$\text{FARMER} \xrightarrow{\quad\text{FARMTRACE}\quad} \text{COLLECTION HUB} \xrightarrow{\quad} \text{CITY HUB} \xrightarrow{\quad} \text{CITY CUSTOMER}$$

---

## 2. Why Midnight & Privacy Model

Conventional public ledgers leak sensitive identity, phone numbers, exact GPS coordinates, and private farm business documents.

Midnight's **Compact smart contract architecture** provides:
* **Private State & Shielded Commitments**: Store sensitive farmer credentials off-chain while committing cryptographic hashes to the Midnight ledger.
* **Zero-Knowledge Selective Disclosure**: A customer or verifier can check **"Certification Verified ✓"** without receiving raw certificate registration numbers or farmer identity details.
* **Tamper-Evident Supply Chain**: Weight logs recorded during custody handovers immediately flag quantity mismatches on-chain.

```mermaid
graph TD
    A[Farmer Personal Data] -->|ZK Prover Circuit| B(Commitment Hash)
    B -->|Midnight Compact Contract| C{Ledger State}
    C -->|Selective Disclosure| D[Public Verification: Verified ✓]
```

### 🛡️ Security & Access Control Model
- **Role-Based Authorization**: Distinct circuit permissions for Farmers, Logistics Operators, Verifiers, and Admins.
- **Witness State Isolation**: Private witness data never leaves client local prover runtime.
- **Escrow Settlement Safeguards**: Funds remain locked in Compact contract escrow state until custody delivery is logged without open dispute.

---

## 3. Transparent Pricing Economics

FarmTrace enforces transparent price realization:
* **Farmer Direct Realization**: **85%** (8,500 bps)
* **Collection & City Logistics**: **10%** (1,000 bps)
* **FarmTrace Protocol Fee**: **5%** (500 bps)

> *"FarmTrace does not promise to eliminate every cost. It makes the price flow visible."*

---

## 4. Midnight Compact Smart Contracts

Located in `contracts/`:
1. `FarmerRegistry.compact`: ZK identity commitment, verifier signatures, and role authorization.
2. `BatchRegistry.compact`: Agricultural batch lifecycle (`REGISTERED`, `VERIFIED`, `LISTED`, `ORDERED`, `COLLECTED`, `IN_TRANSIT`, `CITY_HUB`, `OUT_FOR_DELIVERY`, `DELIVERED`, `COMPLETED`).
3. `Marketplace.compact`: Transparent price escrow enforcement and buyer/seller settlements.
4. `SupplyChain.compact`: Custody transfer proofs, weight logging, and automatic discrepancy detection.
5. `VerificationRegistry.compact`: Organic/GlobalGAP ZK certificate claims and revocation registry.
6. `Dispute.compact`: Dispute filings, evidence hashes, and escrow refunds.

---

## 5. Technology Stack

* **Frontend**: React 18, TypeScript, Vite, TailwindCSS, Lucide Icons, Recharts.
* **3D Visualizations**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), Framer Motion.
* **Blockchain & Web3**: Midnight Compact, `@midnight-ntwrk/dapp-connector-api`, Lace Wallet Connector (with built-in interactive simulator fallback).
* **Backend & Server**: Node.js, Express API server (`server/server.js`).
* **Testing**: Vitest (`npm run test`).
* **CI/CD**: GitHub Actions (`.github/workflows/ci.yml`).

---

## 6. Development & Setup

### Prerequisites
* Node.js v18+ & npm v9+

### Quick Start
```bash
# 1. Install dependencies
npm install

# 2. Run unit & contract tests
npm run test

# 3. Start local development server
npm run dev

# 4. Build production bundle
npm run build
```

---

## 7. Judge Demo Storytelling Flow

Click the floating **Judge Demo Bar** at the bottom of the UI to step through the 12-step storytelling sequence:
1. **3D Story Hero**: Interactive Farm-to-City 3D landscape with animated cargo truck.
2. **Farmer Dashboard**: Connect Lace Wallet & review active batches.
3. **Create Tomato Batch**: Register batch `FT-2026-00124` (500 kg Vine Tomatoes).
4. **Verify Privacy Claims**: Issue ZK verified identity claim without exposing PII.
5. **Marketplace Listing**: View transparent price breakdown (Customer: ₹40, Farmer: ₹34).
6. **Customer Order**: Place order for 5 kg fresh tomatoes.
7. **City Logistics Track**: View live 3D supply-chain node map.
8. **Discrepancy Alert**: Simulate 30 kg weight discrepancy (500 kg sent vs 470 kg received).
9. **Dispute Investigation**: Review Midnight tamper-evident audit timeline in Admin Hub.
10. **QR Provenance Scan**: Inspect QR code modal for verifiable harvest timeline.
11. **ZK Selective Proof**: Confirm *"Verified without exposing unnecessary private data"*.
12. **3D Trust Visual**: Conclude on the interactive 3D Privacy Vault.
