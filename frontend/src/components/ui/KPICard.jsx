import React from 'react';

export default function KPICard({ title, value, subtitle, trend, trendType, icon }) {
  const isPositive = trendType === 'positive';
  const isNegative = trendType === 'negative';
  
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-sm font-medium text-on-surface-variant block mb-1 uppercase tracking-wider">{title}</span>
          <span className="text-3xl font-bold text-on-surface tracking-tight">{value}</span>
        </div>
        {icon && (
          <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            <span className="material-symbols-outlined text-xl">{icon}</span>
          </div>
        )}
      </div>
      
      {(subtitle || trend) && (
        <div className="flex items-center gap-2 mt-4 text-sm">
          {trend && (
            <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-semibold ${
              isPositive ? 'bg-secondary-container text-on-secondary-container' : 
              isNegative ? 'bg-error-container text-on-error-container' : 
              'bg-surface-container-high text-on-surface-variant'
            }`}>
              <span className="material-symbols-outlined text-xs">
                {isPositive ? 'trending_up' : isNegative ? 'trending_down' : 'trending_flat'}
              </span>
              {trend}
            </span>
          )}
          {subtitle && <span className="text-on-surface-variant/80">{subtitle}</span>}
        </div>
      )}
    </div>
  );
}
