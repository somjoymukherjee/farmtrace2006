import React, { createContext, useContext, useEffect, useState } from 'react';
import { LaceWalletConnector, WalletState } from '../midnight/laceConnector';

interface WalletContextType extends WalletState {
  connect: (role?: WalletState['role']) => Promise<void>;
  disconnect: () => void;
  switchRole: (role: WalletState['role']) => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const connector = LaceWalletConnector.getInstance();
  const [walletState, setWalletState] = useState<WalletState>(connector.getState());

  useEffect(() => {
    const unsubscribe = connector.subscribe(state => {
      setWalletState(state);
    });
    return unsubscribe;
  }, [connector]);

  const connect = async (role: WalletState['role'] = 'farmer') => {
    await connector.connect(role);
  };

  const disconnect = () => {
    connector.disconnect();
  };

  const switchRole = async (role: WalletState['role']) => {
    await connector.switchRole(role);
  };

  return (
    <WalletContext.Provider value={{ ...walletState, connect, disconnect, switchRole }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
