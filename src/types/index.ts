// FarmTrace Global TypeScript Interfaces & Domain Models

export type MidnightNetwork = 'devnet' | 'preprod' | 'mainnet';

export type UserRole = 'farmer' | 'customer' | 'logistics' | 'verifier' | 'admin';

export type BatchLifecycleState =
  | 'REGISTERED'
  | 'VERIFIED'
  | 'LISTED'
  | 'ORDERED'
  | 'COLLECTED'
  | 'IN_TRANSIT'
  | 'CITY_HUB'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'COMPLETED';

export interface ZKProofMetadata {
  proofHash: string;
  commitment: string;
  issuer: string;
  timestamp: number;
  isVerified: boolean;
}

export interface CustodyDiscrepancyLog {
  batchId: string;
  expectedQtyKg: number;
  actualReceivedQtyKg: number;
  differenceKg: number;
  location: string;
  timestamp: string;
}
