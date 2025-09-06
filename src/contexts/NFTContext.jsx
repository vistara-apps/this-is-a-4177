import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

const NFTContext = createContext();

export function useNFT() {
  const context = useContext(NFTContext);
  if (!context) {
    throw new Error('useNFT must be used within NFTProvider');
  }
  return context;
}

export function NFTProvider({ children }) {
  const { address, isConnected } = useAccount();
  const [nfts, setNfts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock NFT data for demonstration
  useEffect(() => {
    if (isConnected && address) {
      // Simulate loading existing NFTs
      const mockNFTs = [
        {
          tokenId: 1,
          ownerAddress: address,
          strength: 45,
          speed: 65,
          health: 80,
          weaponType: 'sword',
          lastUpdated: Date.now(),
          battlesWon: 3
        },
        {
          tokenId: 2,
          ownerAddress: address,
          strength: 75,
          speed: 40,
          health: 55,
          weaponType: 'lightning',
          lastUpdated: Date.now() - 86400000,
          battlesWon: 1
        }
      ];
      
      // Only set mock data if no NFTs exist
      if (nfts.length === 0) {
        setNfts(mockNFTs);
      }
    } else {
      setNfts([]);
    }
  }, [isConnected, address]);

  const createNFT = async (traits) => {
    setIsLoading(true);
    try {
      // Simulate blockchain transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newNFT = {
        tokenId: nfts.length + 1,
        ownerAddress: address,
        ...traits,
        lastUpdated: Date.now(),
        battlesWon: 0
      };

      setNfts(prev => [...prev, newNFT]);
      return newNFT;
    } catch (error) {
      console.error('Failed to create NFT:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const upgradeNFT = async (tokenId, stat, amount) => {
    setIsLoading(true);
    try {
      // Simulate blockchain transaction delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      setNfts(prev => prev.map(nft => 
        nft.tokenId === tokenId 
          ? {
              ...nft,
              [stat]: Math.min(100, nft[stat] + amount),
              lastUpdated: Date.now()
            }
          : nft
      ));
    } catch (error) {
      console.error('Failed to upgrade NFT:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const battleNFTs = async (tokenId1, tokenId2) => {
    setIsLoading(true);
    try {
      // Simulate blockchain battle transaction
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Update battle statistics
      setNfts(prev => prev.map(nft => {
        if (nft.tokenId === tokenId1 || nft.tokenId === tokenId2) {
          return {
            ...nft,
            lastUpdated: Date.now(),
            // Randomly increment battles won for demo
            battlesWon: Math.random() > 0.5 ? (nft.battlesWon || 0) + 1 : (nft.battlesWon || 0)
          };
        }
        return nft;
      }));

      return { success: true };
    } catch (error) {
      console.error('Battle failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const contextValue = {
    nfts,
    isLoading,
    createNFT,
    upgradeNFT,
    battleNFTs
  };

  return (
    <NFTContext.Provider value={contextValue}>
      {children}
    </NFTContext.Provider>
  );
}