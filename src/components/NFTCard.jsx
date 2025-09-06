import React from 'react';
import { motion } from 'framer-motion';
import { StatBar } from './StatBar';
import { Sword, Zap, Heart, Shield } from 'lucide-react';

export function NFTCard({ nft, variant = 'default', selected = false, onClick }) {
  const isCompact = variant === 'compact';
  
  const weaponIcons = {
    sword: Sword,
    lightning: Zap,
    shield: Shield,
  };
  
  const WeaponIcon = weaponIcons[nft.weaponType] || Sword;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`nft-card rounded-lg p-4 cursor-pointer transition-all ${
        selected ? 'ring-2 ring-primary' : ''
      } ${isCompact ? 'p-3' : 'p-4'}`}
    >
      {/* NFT Avatar */}
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-xl">
          <WeaponIcon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-white">NFT #{nft.tokenId}</h3>
          <p className="text-sm text-muted">Level {Math.floor((nft.strength + nft.speed + nft.health) / 10)}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-3">
        <StatBar 
          label="Strength" 
          value={nft.strength} 
          maxValue={100} 
          variant="primary"
          icon="💪"
          compact={isCompact}
        />
        <StatBar 
          label="Speed" 
          value={nft.speed} 
          maxValue={100} 
          variant="secondary"
          icon="⚡"
          compact={isCompact}
        />
        <StatBar 
          label="Health" 
          value={nft.health} 
          maxValue={100} 
          variant="primary"
          icon="❤️"
          compact={isCompact}
        />
      </div>

      {/* Battle Stats */}
      {!isCompact && (
        <div className="mt-4 pt-3 border-t border-border">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Battles Won</span>
            <span className="text-accent font-medium">{nft.battlesWon || 0}</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-muted">Last Updated</span>
            <span className="text-muted">{new Date(nft.lastUpdated).toLocaleDateString()}</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}