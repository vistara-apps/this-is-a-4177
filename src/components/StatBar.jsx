import React from 'react';
import { motion } from 'framer-motion';

export function StatBar({ label, value, maxValue, variant = 'primary', icon, compact = false }) {
  const percentage = (value / maxValue) * 100;
  
  const getBarColor = () => {
    switch (variant) {
      case 'secondary':
        return 'from-accent to-accent/70';
      default:
        return 'from-primary to-primary/70';
    }
  };

  return (
    <div className={compact ? 'space-y-1' : 'space-y-2'}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {icon && <span className="text-sm">{icon}</span>}
          <span className={`font-medium ${compact ? 'text-sm' : 'text-base'}`}>{label}</span>
        </div>
        <span className={`text-white font-bold ${compact ? 'text-sm' : 'text-base'}`}>
          {value}/{maxValue}
        </span>
      </div>
      
      <div className="w-full bg-surface rounded-full h-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`h-full bg-gradient-to-r ${getBarColor()} rounded-full`}
        />
      </div>
    </div>
  );
}