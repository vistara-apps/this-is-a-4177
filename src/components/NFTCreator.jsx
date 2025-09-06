import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNFT } from '../contexts/NFTContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Sword, Zap, Shield } from 'lucide-react';

export function NFTCreator({ onSuccess }) {
  const { createNFT, isLoading } = useNFT();
  const { createSession } = usePaymentContext();
  const [stats, setStats] = useState({
    strength: 30,
    speed: 30,
    health: 40
  });
  const [weaponType, setWeaponType] = useState('sword');
  const [paid, setPaid] = useState(false);

  const totalPoints = stats.strength + stats.speed + stats.health;
  const maxPoints = 100;
  const remainingPoints = maxPoints - totalPoints;

  const weapons = [
    { id: 'sword', name: 'Sword', icon: Sword, bonus: 'Strength +5' },
    { id: 'lightning', name: 'Lightning', icon: Zap, bonus: 'Speed +5' },
    { id: 'shield', name: 'Shield', icon: Shield, bonus: 'Health +5' }
  ];

  const handleStatChange = (stat, value) => {
    const newValue = Math.max(0, Math.min(100, value));
    const currentTotal = Object.values(stats).reduce((sum, val) => sum + val, 0) - stats[stat];
    
    if (currentTotal + newValue <= maxPoints) {
      setStats(prev => ({ ...prev, [stat]: newValue }));
    }
  };

  const handleCreateNFT = async () => {
    try {
      if (!paid) {
        await createSession();
        setPaid(true);
        return;
      }

      await createNFT({
        strength: stats.strength + (weaponType === 'sword' ? 5 : 0),
        speed: stats.speed + (weaponType === 'lightning' ? 5 : 0),
        health: stats.health + (weaponType === 'shield' ? 5 : 0),
        weaponType
      });
      
      onSuccess?.();
    } catch (error) {
      console.error('Failed to create NFT:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="text-center">
        <div className="text-4xl mb-2">⚔️</div>
        <h2 className="text-display">Forge Your Warrior</h2>
        <p className="text-muted">Allocate {maxPoints} stat points to create your battle NFT</p>
      </div>

      {/* Weapon Selection */}
      <div>
        <h3 className="font-bold mb-3">Choose Your Weapon</h3>
        <div className="grid grid-cols-3 gap-3">
          {weapons.map((weapon) => {
            const Icon = weapon.icon;
            return (
              <button
                key={weapon.id}
                onClick={() => setWeaponType(weapon.id)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  weaponType === weapon.id
                    ? 'border-primary bg-primary/20'
                    : 'border-border bg-surface hover:border-muted'
                }`}
              >
                <Icon className="w-6 h-6 mx-auto mb-1" />
                <div className="text-sm font-medium">{weapon.name}</div>
                <div className="text-xs text-muted">{weapon.bonus}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stat Allocation */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">Allocate Stats</h3>
          <span className="text-sm text-muted">
            {remainingPoints} points remaining
          </span>
        </div>
        
        <div className="space-y-4">
          {Object.entries(stats).map(([stat, value]) => (
            <div key={stat} className="space-y-2">
              <div className="flex justify-between">
                <label className="font-medium capitalize">{stat}</label>
                <span className="font-bold">{value}</span>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleStatChange(stat, value - 5)}
                  className="w-8 h-8 rounded-full bg-surface border border-border hover:bg-muted transition-colors"
                  disabled={value <= 0}
                >
                  -
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={value}
                  onChange={(e) => handleStatChange(stat, parseInt(e.target.value))}
                  className="flex-1 accent-primary"
                />
                <button
                  onClick={() => handleStatChange(stat, value + 5)}
                  className="w-8 h-8 rounded-full bg-surface border border-border hover:bg-muted transition-colors"
                  disabled={remainingPoints <= 0}
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className="nft-card rounded-lg p-4">
        <h3 className="font-bold mb-3">Preview</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Strength:</span>
            <span className="font-bold">{stats.strength + (weaponType === 'sword' ? 5 : 0)}</span>
          </div>
          <div className="flex justify-between">
            <span>Speed:</span>
            <span className="font-bold">{stats.speed + (weaponType === 'lightning' ? 5 : 0)}</span>
          </div>
          <div className="flex justify-between">
            <span>Health:</span>
            <span className="font-bold">{stats.health + (weaponType === 'shield' ? 5 : 0)}</span>
          </div>
        </div>
      </div>

      {/* Create Button */}
      <button
        onClick={handleCreateNFT}
        disabled={isLoading || remainingPoints < 0}
        className="w-full py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
      >
        {isLoading ? (
          'Creating NFT...'
        ) : !paid ? (
          'Pay to Create NFT ($0.001)'
        ) : (
          'Forge NFT'
        )}
      </button>
    </motion.div>
  );
}