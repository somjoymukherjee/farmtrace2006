// FarmTrace Midnight Preview & Preprod Contract Address Registry
// Contains active preview contract commitments, wallet addresses, and network endpoints

export interface ContractAddressRegistry {
  farmerRegistry: string;
  batchRegistry: string;
  marketplace: string;
  supplyChain: string;
  verificationRegistry: string;
  dispute: string;
}

export interface ShieldedWalletRegistry {
  farmer: string;
  customer: string;
  logistics: string;
  verifier: string;
  admin: string;
}

export const PREVIEW_CONTRACT_ADDRESSES: ContractAddressRegistry = {
  farmerRegistry: '0x0000000000000000000000000000000000000000000000000000000000007001',
  batchRegistry: '0x0000000000000000000000000000000000000000000000000000000000007002',
  marketplace: '0x0000000000000000000000000000000000000000000000000000000000007003',
  supplyChain: '0x0000000000000000000000000000000000000000000000000000000000007004',
  verificationRegistry: '0x0000000000000000000000000000000000000000000000000000000000007005',
  dispute: '0x0000000000000000000000000000000000000000000000000000000000007006'
};

export const PREVIEW_SHIELDED_WALLETS: ShieldedWalletRegistry = {
  farmer: 'mn_shielded_farmer_rajesh_9921a8f',
  customer: 'mn_shielded_customer_ananya_3381c12',
  logistics: 'mn_shielded_logistics_kolkata_hub_7761d',
  verifier: 'mn_shielded_verifier_globalgap_auth_1192',
  admin: 'mn_shielded_admin_farmtrace_core_0001'
};

export const PREVIEW_ENDPOINTS = {
  webAppUrl: 'https://temporary-flying-mandolin-q7pk0e7.vercel.app',
  gitHubRepoUrl: 'https://github.com/somjoymukherjee/farmtrace2006',
  indexerRpc: 'https://indexer.preprod.midnight.network',
  nodeRpc: 'https://rpc.preprod.midnight.network'
};

/**
 * Returns contract address for a given contract module name
 */
export function getPreviewContractAddress(contractName: keyof ContractAddressRegistry): string {
  return PREVIEW_CONTRACT_ADDRESSES[contractName] || '0x0000000000000000000000000000000000000000';
}
