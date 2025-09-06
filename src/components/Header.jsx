import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { motion } from 'framer-motion';

export function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="py-6 border-b border-border"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">⚔️</div>
          <div>
            <h1 className="text-display text-primary">Trait Battle Arena</h1>
            <p className="text-sm text-muted">Forge NFTs • Battle On-Chain</p>
          </div>
        </div>
        
        <ConnectButton 
          showBalance={false}
          chainStatus="icon"
          accountStatus="avatar"
        />
      </div>
    </motion.header>
  );
}