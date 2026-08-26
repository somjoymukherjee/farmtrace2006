import type { InitialAPI, ConnectedAPI } from '@midnight-ntwrk/dapp-connector-api';

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  network: 'devnet' | 'preprod' | 'mainnet';
  balance: number;
  isSimulated: boolean;
  role: 'farmer' | 'customer' | 'logistics' | 'verifier' | 'admin';
}

export class LaceWalletConnector {
  private static instance: LaceWalletConnector;

  private state: WalletState = {
    isConnected: false,
    address: null,
    network: 'preprod',
    balance: 1450, // Midnight DUST/tNIGHT tokens
    isSimulated: true,
    role: 'farmer'
  };

  private listeners: ((state: WalletState) => void)[] = [];

  private constructor() {
    this.checkExtensionAvailability();
  }

  public static getInstance(): LaceWalletConnector {
    if (!LaceWalletConnector.instance) {
      LaceWalletConnector.instance = new LaceWalletConnector();
    }
    return LaceWalletConnector.instance;
  }

  public subscribe(callback: (state: WalletState) => void): () => void {
    this.listeners.push(callback);
    callback(this.state);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notify() {
    this.listeners.forEach(l => l(this.state));
  }

  public async checkExtensionAvailability(): Promise<boolean> {
    if (typeof window !== 'undefined' && window.midnight?.lace) {
      return true;
    }
    return false;
  }

  public async connect(requestedRole: 'farmer' | 'customer' | 'logistics' | 'verifier' | 'admin' = 'farmer'): Promise<WalletState> {
    const hasExtension = await this.checkExtensionAvailability();

    if (hasExtension && window.midnight?.lace) {
      try {
        const laceApi: InitialAPI = window.midnight.lace;
        const api: ConnectedAPI = await laceApi.connect('preprod');
        const addresses = await api.getShieldedAddresses();

        this.state = {
          isConnected: true,
          address: addresses.shieldedAddress || 'mn_shielded_1q9x82y7z...',
          network: 'preprod',
          balance: 2850,
          isSimulated: false,
          role: requestedRole
        };
        this.notify();
        return this.state;
      } catch (err) {
        console.warn('Lace extension authorization pending/failed, switching to Midnight Lace Simulator:', err);
      }
    }

    // Fallback Simulator Mode for Seamless Demo Experience
    const demoAddresses = {
      farmer: 'mn_shielded_farmer_rajesh_9921a8f',
      customer: 'mn_shielded_customer_ananya_3381c12',
      logistics: 'mn_shielded_logistics_kolkata_hub_7761d',
      verifier: 'mn_shielded_verifier_globalgap_auth_1192',
      admin: 'mn_shielded_admin_farmtrace_core_0001'
    };

    this.state = {
      isConnected: true,
      address: demoAddresses[requestedRole],
      network: 'preprod',
      balance: 1450,
      isSimulated: true,
      role: requestedRole
    };

    this.notify();
    return this.state;
  }

  public async switchRole(role: 'farmer' | 'customer' | 'logistics' | 'verifier' | 'admin'): Promise<WalletState> {
    this.state.role = role;
    if (this.state.isSimulated) {
      const demoAddresses = {
        farmer: 'mn_shielded_farmer_rajesh_9921a8f',
        customer: 'mn_shielded_customer_ananya_3381c12',
        logistics: 'mn_shielded_logistics_kolkata_hub_7761d',
        verifier: 'mn_shielded_verifier_globalgap_auth_1192',
        admin: 'mn_shielded_admin_farmtrace_core_0001'
      };
      this.state.address = demoAddresses[role];
    }
    this.notify();
    return this.state;
  }

  public disconnect(): void {
    this.state = {
      isConnected: false,
      address: null,
      network: 'preprod',
      balance: 0,
      isSimulated: true,
      role: 'farmer'
    };
    this.notify();
  }

  public getState(): WalletState {
    return { ...this.state };
  }
}
