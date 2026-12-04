# HYDRA Mining Frontend

React + Vite frontend preview for the HYDRA TON mining Telegram Mini App.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build
```bash
npm run build
```

## Important: preview only
This frontend currently uses demonstration UI state. It does **not**:
- connect a real TON wallet;
- create or verify TON transactions;
- save users, balances, rigs, claims, referrals, tasks or contests;
- submit requests to an admin bot;
- pay withdrawals or rewards.

Do not treat the displayed demo balance, demo owned rig, or button responses as real assets or transactions. The backend and Supabase integration must be implemented before public launch.

## HYDRA configuration represented in this UI
- Token: HYDRA
- Joining bonus: 5 HYDRA
- Referral reward: 10 HYDRA after referred user wallet verification
- Referral mining commission: none
- Minimum withdrawal: 100 HYDRA
- Withdrawal fee: 0 HYDRA
- Withdrawal processing: manual admin approval and payout
- Contest reward: 12.5 HYDRA per approved post; one submission per user per day
- Mining accrual: continuous, every second; no expiry; manual claim
- Rig purchases activate only after backend on-chain payment verification

### Mining rigs
| Rig | Price | Production |
|---|---:|---:|
| Nebula | 2 TON | 3 HYDRA/day |
| Vortex | 5 TON | 7.5 HYDRA/day |
| Titan | 10 TON | 13 HYDRA/day |
| Pulsar | 20 TON | 25 HYDRA/day |
| Obsidian | 30 TON | 50 HYDRA/day |

The frontend must later receive verified data from the FastAPI backend. Never put Supabase service-role keys, Telegram bot tokens, wallet private keys or other secrets in frontend code.
