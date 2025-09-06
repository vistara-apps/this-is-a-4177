import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNFT } from '../contexts/NFTContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { StatBar } from './StatBar';
import { TrendingUp, Coins } from 'lucide-react';

export function TraitUpgrade({ selectedNFT }) {
  const { upgradeNFT, isLoading } = useNFT();
  const { createSession } = usePaymentContext();
  const [selectedStat, setSelectedStat] = useState(null);
  const [upgradeAmount, setUpgradeAmount] = useState(5);
  const [paid, setPaid] = useState(false);

  const stats = [
    { key: 'strength', label: 'Strength', icon: '💪', color: 'from-red-500 to-red-600' },
    { key: 'speed', label: 'Speed', icon: '⚡', color: 'from-yellow-500 to-yellow-600' },
    { key: 'health', label: 'Health', icon: '❤️', color: 'from-green-500 to-green-600' }
  ];

  const calculateCost = (amount) => {
    return (amount * 0.001).toFixed(3);
  };

  const handleUpgrade = async () => {
    if (!selectedNFT || !selectedStat) return;

    try {
      if (!paid) {
        await createSession();
        setPaid(true);
        return;
      }

      await upgradeNFT(selectedNFT.tokenId, selectedStat, upgradeAmount);
      setSelectedStat(null);
      setPaid(false);
    } catch (error) {
      console.error('Upgrade failed:', error);
    }
  };

  if (!selectedNFT) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <TrendingUp className="w-16 h-16 text-muted mx-auto mb-4" />
        <h3 className="text-display mb-2">Enhance Your NFT</h3>
        <p className="text-muted">Select an NFT from your gallery to upgrade its traits</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="text-center">
        <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
        <h2 className="text-display">Trait Upgrade</h2>
        <p className="text-muted">Enhance your NFT's battle capabilities</p>
      </div>

      {/* Current NFT Stats */}
      <div className="nft-card rounded-lg p-4">
        <h3 className="font-bold mb-4">NFT #{selectedNFT.tokenId} - Current Stats</h3>
        <div className="space-y-3">
          {stats.map((stat) => (
            <StatBar
              key={stat.key}
              label={stat.label}
              value={selectedNFT[stat.key]}
              maxValue={100}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>

      {/* Stat Selection */}
      <div>
        <h3 className="font-bold mb-3">Choose Stat to Upgrade</h3>
        <div className="space-y-3">
          {stats.map((stat) => {
            const canUpgrade = selectedNFT[stat.key] < 100;
            return (
              <button
                key={stat.key}
                onClick={() => canUpgrade && setSelectedStat(stat.key)}
                disabled={!canUpgrade}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                  selectedStat === stat.key
                    ? 'border-primary bg-primary/20'
                    : canUpgrade
                    ? 'border-border bg-surface hover:border-muted'
                    : 'border-border bg-surface opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{stat.icon}</span>
                    <div>
                      <div className="font-medium">{stat.label}</div>
                      <div className="text-sm text-muted">
                        Current: {selectedNFT[stat.key]}/100
                      </div>
                    </div>
                  </div>
                  {!canUpgrade && (
                    <span className="text-xs text-muted bg-muted/20 px-2 py-1 rounded">
                      MAX
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Upgrade Amount */}
      {selectedStat && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-4"
        >
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold">Upgrade Amount</h3>
              <span className="text-sm text-muted">
                Cost: ${calculateCost(upgradeAmount)}
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setUpgradeAmount(Math.max(1, upgradeAmount - 1))}
                  className="w-8 h-8 rounded-full bg-surface border border-border hover:bg-muted transition-colors"
                >
                  -
                </button>
                <input
                  type="range"
                  min="1"
                  max={Math.min(20, 100 - selectedNFT[selectedStat])}
                  value={upgradeAmount}
                  onChange={(e) => setUpgradeAmount(parseInt(e.target.value))}
                  className="flex-1 accent-primary"
                />
                <button
                  onClick={() => setUpgradeAmount(Math.min(20, upgradeAmount + 1, 100 - selectedNFT[selectedStat]))}
                  className="w-8 h-8 rounded-full bg-surface border border-border hover:bg-muted transition-colors"
                >
                  +
                </button>
                <span className="w-8 text-center font-bold">{upgradeAmount}</span>
              </div>
              
              <div className="flex space-x-2">
                {[1, 5, 10].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setUpgradeAmount(Math.min(amount, 100 - selectedNFT[selectedStat]))}
                    className="px-3 py-1 text-sm rounded-md bg-surface border border-border hover:bg-muted transition-colors"
                  >
                    +{amount}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="nft-card rounded-lg p-4">
            <h4 className="font-bold mb-3 flex items-center space-x-2">
              <span>Preview</span>
              <TrendingUp className="w-4 h-4 text-accent" />
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Current {selectedStat}:</span>
                <span className="font-bold">{selectedNFT[selectedStat]}</span>
              </div>
              <div className="flex justify-between text-accent">
                <span>After upgrade:</span>
                <span className="font-bold">{selectedNFT[selectedStat] + upgradeAmount}</span>
              </div>
              <div className="flex justify-between text-sm text-muted">
                <span>Improvement:</span>
                <span>+{upgradeAmount} points</span>
              </div>
            </div>
          </div>

          {/* Upgrade Button */}
          <button
            onClick={handleUpgrade}
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <>
                <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                <span>Upgrading...</span>
              </>
            ) : !paid ? (
              <>
                <Coins className="w-5 h-5" />
                <span>Pay to Upgrade (${calculateCost(upgradeAmount)})</span>
              </>
            ) : (
              <>
                <TrendingUp className="w-5 h-5" />
                <span>Upgrade {selectedStat.charAt(0).toUpperCase() + selectedStat.slice(1)}</span>
              </>
            )}
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}