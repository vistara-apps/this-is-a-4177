import React from 'react';
import { motion } from 'framer-motion';
import { useNFT } from '../contexts/NFTContext';
import { NFTCard } from './NFTCard';
import { Plus } from 'lucide-react';

export function NFTGallery({ onSelectNFT, selectedNFT }) {
  const { nfts, isLoading } = useNFT();

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-muted">Loading your NFTs...</p>
      </div>
    );
  }

  if (nfts.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <div className="text-6xl mb-4">⚔️</div>
        <h3 className="text-display mb-2">No NFTs Yet</h3>
        <p className="text-muted mb-6">Create your first battle NFT to get started</p>
        <div className="w-16 h-16 border-2 border-dashed border-border rounded-lg flex items-center justify-center mx-auto">
          <Plus className="w-8 h-8 text-muted" />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-display">Your NFTs</h2>
        <span className="text-sm text-muted">{nfts.length} warriors</span>
      </div>

      <div className="space-y-4">
        {nfts.map((nft) => (
          <NFTCard
            key={nft.tokenId}
            nft={nft}
            selected={selectedNFT?.tokenId === nft.tokenId}
            onClick={() => onSelectNFT(nft)}
          />
        ))}
      </div>

      {selectedNFT && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg"
        >
          <p className="text-sm text-center">
            <span className="font-medium">NFT #{selectedNFT.tokenId}</span> selected for battle and upgrades
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}