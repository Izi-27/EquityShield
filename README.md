# EquityShield

Private Employee Stock Option Platform on Aleo

## Overview

EquityShield is a privacy-first employee equity management platform built on Aleo. It enables companies to issue stock options privately while maintaining compliance through zero-knowledge proofs.

## Problem

Today's equity management solutions have a critical transparency problem:
- **Spreadsheets**: Error-prone, no audit trail
- **Centralized software**: Expensive, closed-source (Carta, Pulley)
- **Public blockchains**: Exposes sensitive compensation data

## Solution

With EquityShield on Aleo:
- ✅ Companies issue options privately (encrypted)
- ✅ Employees view only their own grants (locally decrypted)
- ✅ Auditors verify compliance via ZK proofs (no raw data exposure)
- ✅ All data stays confidential but verifiable

## Architecture

```
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ Company HR      │ │ Employee        │ │ Auditor         │
│ (Admin)         │ │ (End User)      │ │ (Regulator)     │
└────────┬────────┘ └────────┬────────┘ └────────┬────────┘
         │                 │                 │
         ▼                 ▼                 ▼
┌─────────────────────────────────────────────────────────────┐
│ Frontend Application (Next.js)                              │
│ • Wallet Connection • Local Encryption • Proof Generation   │
└───────────────────────────────┬──────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────┐
│ Aleo Blockchain (Testnet/Mainnet)                           │
│ ┌─────────────────────────────────────────────────────┐     │
│ │ EquityShield Smart Contract                        │     │
│ │ • issue_grant() • view_grant() • prove_compliance()│     │
│ └─────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Getting Started

### Prerequisites

- Node.js 18+
- Aleo CLI tools
- Basic knowledge of Rust/Leo (helpful but not required)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/equityshield.git
cd equityshield

# Install frontend dependencies
cd frontend
npm install

# Install contract dependencies
cd ../contracts
leo install
```

### Development

```bash
# Start frontend (in terminal 1)
cd frontend
npm run dev

# Deploy contract to testnet (in terminal 2)
cd contracts
leo deploy --testnet
```

## Project Structure

```
equityshield/
├── contracts/          # Leo smart contracts
│   ├── equity_shield.aleo
│   └── tests/
├── frontend/           # Next.js web application
│   ├── src/
│   ├── components/
│   └── pages/
├── docs/              # Documentation
└── README.md
```

## Wave 1 Deliverables (Days 1-14)

- [x] Working Leo contract for encrypted grant issuance
- [x] Simple web interface for company admin
- [x] Employee can view their grant
- [x] Demo video showing privacy (block explorer shows encrypted data)

## Privacy Model

| Data Type | Stored On-Chain | Stored Encrypted | Who Can See |
|-----------|----------------|------------------|-------------|
| Grant Amount | ❌ No | ✅ Yes | Employee only |
| Employee Identity | ❌ No | ✅ Yes | Employee + Company HR |
| Vesting Schedule | ❌ No | ✅ Yes | Employee only |
| Total Options Issued | ✅ Yes (proof only) | ❌ No | Auditors (via proof) |
| Company Identity | ✅ Yes | ❌ No | Public |
| Compliance Status | ✅ Yes (true/false) | ❌ No | Public |

## Team

- **Smart Contract Developer**: Leo/Rust development
- **Frontend Developer**: React/Next.js with wallet integration
- **Business/Product**: Requirements, customer development, demos

## License

MIT License - see LICENSE file for details.

## Contact

For questions or collaboration opportunities, please reach out to the team.
