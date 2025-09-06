import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { Header } from './components/Header';
import { NFTCreator } from './components/NFTCreator';
import { NFTGallery } from './components/NFTGallery';
import { BattleArena } from './components/BattleArena';
import { TraitUpgrade } from './components/TraitUpgrade';
import { NFTProvider } from './contexts/NFTContext';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('gallery');
  const [selectedNFT, setSelectedNFT] = useState(null);

  const tabs = [
    { id: 'gallery', label: 'My NFTs', icon: '🏛️' },
    { id: 'create', label: 'Create', icon: '⚔️' },
    { id: 'battle', label: 'Battle', icon: '⚡' },
    { id: 'upgrade', label: 'Upgrade', icon: '📈' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'create':
        return <NFTCreator onSuccess={() => setActiveTab('gallery')} />;
      case 'battle':
        return <BattleArena selectedNFT={selectedNFT} />;
      case 'upgrade':
        return <TraitUpgrade selectedNFT={selectedNFT} />;
      default:
        return <NFTGallery onSelectNFT={setSelectedNFT} selectedNFT={selectedNFT} />;
    }
  };

  return (
    <NFTProvider>
      <div className="min-h-screen bg-bg text-white">
        <div className="max-w-md mx-auto px-4">
          <Header />
          
          {!isConnected ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">⚔️</div>
              <h2 className="text-display mb-4">Welcome to Trait Battle Arena</h2>
              <p className="text-body text-muted mb-8">
                Connect your wallet to start forging NFTs and battling on-chain
              </p>
            </motion.div>
          ) : (
            <>
              {/* Navigation Tabs */}
              <div className="flex space-x-1 bg-surface rounded-lg p-1 mb-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-md'
                        : 'text-muted hover:text-white hover:bg-surface'
                    }`}
                  >
                    <div className="text-lg mb-1">{tab.icon}</div>
                    <div className="text-xs">{tab.label}</div>
                  </button>
                ))}
              </div>

              {/* Content Area */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </div>
      </div>
    </NFTProvider>
  );
}

export default App;