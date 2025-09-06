import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNFT } from '../contexts/NFTContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { NFTCard } from './NFTCard';
import { Swords, Trophy, Skull } from 'lucide-react';

export function BattleArena({ selectedNFT }) {
  const { nfts, battleNFTs, isLoading } = useNFT();
  const { createSession } = usePaymentContext();
  const [opponent, setOpponent] = useState(null);
  const [battleResult, setBattleResult] = useState(null);
  const [battling, setBattling] = useState(false);
  const [paid, setPaid] = useState(false);

  const availableOpponents = nfts.filter(nft => nft.tokenId !== selectedNFT?.tokenId);

  const simulateBattle = (nft1, nft2) => {
    const power1 = nft1.strength + nft1.speed + nft1.health;
    const power2 = nft2.strength + nft2.speed + nft2.health;
    
    // Add some randomness but favor the stronger NFT
    const randomFactor1 = Math.random() * 20 + 90; // 90-110%
    const randomFactor2 = Math.random() * 20 + 90;
    
    const finalPower1 = power1 * (randomFactor1 / 100);
    const finalPower2 = power2 * (randomFactor2 / 100);
    
    return {
      winner: finalPower1 > finalPower2 ? nft1 : nft2,
      loser: finalPower1 > finalPower2 ? nft2 : nft1,
      power1: Math.round(finalPower1),
      power2: Math.round(finalPower2),
      close: Math.abs(finalPower1 - finalPower2) < 10
    };
  };

  const handleBattle = async () => {
    if (!selectedNFT || !opponent) return;

    try {
      if (!paid) {
        await createSession();
        setPaid(true);
        return;
      }

      setBattling(true);
      setBattleResult(null);

      // Simulate battle delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const result = simulateBattle(selectedNFT, opponent);
      setBattleResult(result);

      // Call the contract battle function
      await battleNFTs(selectedNFT.tokenId, opponent.tokenId);

    } catch (error) {
      console.error('Battle failed:', error);
    } finally {
      setBattling(false);
    }
  };

  if (!selectedNFT) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <Swords className="w-16 h-16 text-muted mx-auto mb-4" />
        <h3 className="text-display mb-2">Ready to Battle?</h3>
        <p className="text-muted">Select an NFT from your gallery first</p>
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
        <Swords className="w-8 h-8 text-primary mx-auto mb-2" />
        <h2 className="text-display">Battle Arena</h2>
        <p className="text-muted">Choose your opponent and engage in combat</p>
      </div>

      {/* Selected NFT */}
      <div>
        <h3 className="font-bold mb-3">Your Fighter</h3>
        <NFTCard nft={selectedNFT} variant="compact" />
      </div>

      {/* Opponent Selection */}
      <div>
        <h3 className="font-bold mb-3">Choose Opponent</h3>
        {availableOpponents.length === 0 ? (
          <div className="text-center p-6 border-2 border-dashed border-border rounded-lg">
            <p className="text-muted">Create more NFTs to have battle opponents</p>
          </div>
        ) : (
          <div className="space-y-3">
            {availableOpponents.map((nft) => (
              <div
                key={nft.tokenId}
                onClick={() => setOpponent(nft)}
                className={`cursor-pointer transition-all ${
                  opponent?.tokenId === nft.tokenId ? 'opacity-100' : 'opacity-70 hover:opacity-90'
                }`}
              >
                <NFTCard
                  nft={nft}
                  variant="compact"
                  selected={opponent?.tokenId === nft.tokenId}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Battle Button */}
      {opponent && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <button
            onClick={handleBattle}
            disabled={battling || isLoading}
            className="w-full py-4 bg-gradient-to-r from-primary to-accent rounded-lg font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            {battling ? (
              <>
                <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                <span>Battle in Progress...</span>
              </>
            ) : !paid ? (
              <span>Pay to Battle ($0.001)</span>
            ) : (
              <>
                <Swords className="w-5 h-5" />
                <span>BATTLE!</span>
              </>
            )}
          </button>
        </motion.div>
      )}

      {/* Battle Animation */}
      <AnimatePresence>
        {battling && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-8"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 0.5, 
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="text-6xl mb-4"
            >
              ⚔️
            </motion.div>
            <p className="text-accent font-bold">EPIC BATTLE IN PROGRESS!</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Battle Result */}
      <AnimatePresence>
        {battleResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className={`text-center p-6 rounded-lg ${
              battleResult.winner.tokenId === selectedNFT.tokenId
                ? 'bg-green-500/20 border border-green-500/50'
                : 'bg-red-500/20 border border-red-500/50'
            }`}>
              <div className="text-4xl mb-2">
                {battleResult.winner.tokenId === selectedNFT.tokenId ? 
                  <Trophy className="w-12 h-12 text-yellow-400 mx-auto" /> : 
                  <Skull className="w-12 h-12 text-red-400 mx-auto" />
                }
              </div>
              <h3 className="text-display mb-2">
                {battleResult.winner.tokenId === selectedNFT.tokenId ? 'VICTORY!' : 'DEFEAT!'}
              </h3>
              <p className="text-muted mb-4">
                NFT #{battleResult.winner.tokenId} wins with {battleResult.power1} vs {battleResult.power2} power
              </p>
              {battleResult.close && (
                <p className="text-accent text-sm">What a close battle!</p>
              )}
            </div>

            <button
              onClick={() => {
                setBattleResult(null);
                setOpponent(null);
                setPaid(false);
              }}
              className="w-full py-2 bg-surface rounded-lg hover:bg-muted transition-colors"
            >
              Battle Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}