import React from 'react';

const StatCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  color = 'gold',
  active = false,
  onClick
}) => {
  const colorMap = {
    gold: "text-luxury-gold bg-luxury-gold/10 border-luxury-gold/30",
    blue: "text-blue-400 bg-blue-950/40 border-blue-800/40",
    amber: "text-amber-400 bg-amber-950/40 border-amber-800/40",
    purple: "text-purple-400 bg-purple-950/40 border-purple-800/40",
    emerald: "text-emerald-400 bg-emerald-950/40 border-emerald-800/40",
    teal: "text-teal-400 bg-teal-950/40 border-teal-800/40",
    cyan: "text-cyan-400 bg-cyan-950/40 border-cyan-800/40",
    rose: "text-rose-400 bg-rose-950/40 border-rose-800/40"
  };

  const isClickable = typeof onClick === 'function';

  return (
    <div 
      onClick={onClick}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={(e) => {
        if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`bg-luxury-surface border rounded-xl p-4 sm:p-5 shadow-luxury flex items-start justify-between transition-all select-none ${
        isClickable ? 'cursor-pointer hover:border-luxury-gold/70 hover:scale-[1.02] active:scale-[0.98]' : ''
      } ${
        active 
          ? 'border-luxury-gold shadow-luxury-glow ring-2 ring-luxury-gold/40 bg-luxury-card/90' 
          : 'border-luxury-border'
      }`}
    >
      <div className="min-w-0 pr-2">
        <span className="text-[11px] uppercase tracking-wider text-luxury-textMuted font-medium block mb-1 truncate">
          {title}
        </span>
        <div className="text-2xl sm:text-3xl font-bold text-luxury-textPrimary tracking-tight">
          {value}
        </div>
        {subtitle && (
          <p className="text-[11px] text-luxury-textSecondary mt-1 truncate">
            {subtitle}
          </p>
        )}
      </div>

      {Icon && (
        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center shrink-0 ${colorMap[color] || colorMap.gold}`}>
          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      )}
    </div>
  );
};

export default StatCard;
