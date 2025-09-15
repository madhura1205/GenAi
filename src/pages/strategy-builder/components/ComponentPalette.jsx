import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ComponentPalette = ({ onDragStart, isCollapsed, onToggleCollapse }) => {
  const [activeCategory, setActiveCategory] = useState('indicators');

  const componentCategories = {
    indicators: {
      name: 'Technical Indicators',
      icon: 'TrendingUp',
      components: [
        { id: 'sma', name: 'Simple Moving Average', icon: 'Activity', description: 'Calculate average price over time' },
        { id: 'ema', name: 'Exponential Moving Average', icon: 'TrendingUp', description: 'Weighted moving average' },
        { id: 'rsi', name: 'RSI', icon: 'BarChart3', description: 'Relative Strength Index' },
        { id: 'macd', name: 'MACD', icon: 'GitBranch', description: 'Moving Average Convergence Divergence' },
        { id: 'bollinger', name: 'Bollinger Bands', icon: 'Layers', description: 'Price volatility bands' },
        { id: 'stochastic', name: 'Stochastic', icon: 'Zap', description: 'Momentum oscillator' }
      ]
    },
    conditions: {
      name: 'Conditions',
      icon: 'GitBranch',
      components: [
        { id: 'price-above', name: 'Price Above', icon: 'ArrowUp', description: 'Price crosses above level' },
        { id: 'price-below', name: 'Price Below', icon: 'ArrowDown', description: 'Price crosses below level' },
        { id: 'crossover', name: 'Crossover', icon: 'Shuffle', description: 'Line A crosses above Line B' },
        { id: 'crossunder', name: 'Crossunder', icon: 'ArrowDownUp', description: 'Line A crosses below Line B' },
        { id: 'and', name: 'AND Logic', icon: 'Plus', description: 'All conditions must be true' },
        { id: 'or', name: 'OR Logic', icon: 'GitMerge', description: 'Any condition must be true' }
      ]
    },
    actions: {
      name: 'Actions',
      icon: 'Play',
      components: [
        { id: 'buy', name: 'Buy Order', icon: 'ShoppingCart', description: 'Execute buy order' },
        { id: 'sell', name: 'Sell Order', icon: 'DollarSign', description: 'Execute sell order' },
        { id: 'stop-loss', name: 'Stop Loss', icon: 'Shield', description: 'Risk management order' },
        { id: 'take-profit', name: 'Take Profit', icon: 'Target', description: 'Profit taking order' },
        { id: 'alert', name: 'Alert', icon: 'Bell', description: 'Send notification' },
        { id: 'close-position', name: 'Close Position', icon: 'X', description: 'Close all positions' }
      ]
    },
    risk: {
      name: 'Risk Management',
      icon: 'Shield',
      components: [
        { id: 'position-size', name: 'Position Size', icon: 'Percent', description: 'Calculate position size' },
        { id: 'max-drawdown', name: 'Max Drawdown', icon: 'TrendingDown', description: 'Limit maximum loss' },
        { id: 'daily-loss', name: 'Daily Loss Limit', icon: 'Calendar', description: 'Daily risk limit' },
        { id: 'correlation', name: 'Correlation Filter', icon: 'Link', description: 'Avoid correlated trades' },
        { id: 'volatility', name: 'Volatility Filter', icon: 'Zap', description: 'Filter by market volatility' }
      ]
    }
  };

  const handleDragStart = (e, component) => {
    e?.dataTransfer?.setData('application/json', JSON.stringify({
      ...component,
      category: activeCategory
    }));
    onDragStart(component);
  };

  if (isCollapsed) {
    return (
      <div className="w-12 bg-card border-r border-border flex flex-col items-center py-4">
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-md hover:bg-muted transition-colors duration-150"
        >
          <Icon name="ChevronRight" size={20} />
        </button>
        {Object.entries(componentCategories)?.map(([key, category]) => (
          <button
            key={key}
            onClick={() => {
              setActiveCategory(key);
              onToggleCollapse();
            }}
            className={`p-2 mt-2 rounded-md transition-colors duration-150 ${
              activeCategory === key ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
            }`}
            title={category?.name}
          >
            <Icon name={category?.icon} size={20} />
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h2 className="text-lg font-semibold text-card-foreground">Components</h2>
        <button
          onClick={onToggleCollapse}
          className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
        >
          <Icon name="ChevronLeft" size={20} />
        </button>
      </div>
      {/* Category Tabs */}
      <div className="flex border-b border-border">
        {Object.entries(componentCategories)?.map(([key, category]) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`flex-1 px-3 py-2 text-sm font-medium transition-colors duration-150 ${
              activeCategory === key
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon name={category?.icon} size={16} className="mx-auto" />
          </button>
        ))}
      </div>
      {/* Components List */}
      <div className="flex-1 overflow-y-auto p-4">
        <h3 className="text-sm font-medium text-card-foreground mb-3">
          {componentCategories?.[activeCategory]?.name}
        </h3>
        <div className="space-y-2">
          {componentCategories?.[activeCategory]?.components?.map((component) => (
            <div
              key={component?.id}
              draggable
              onDragStart={(e) => handleDragStart(e, component)}
              className="p-3 bg-muted rounded-lg cursor-move hover:bg-muted/80 transition-colors duration-150 group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-150">
                  <Icon name={component?.icon} size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-card-foreground truncate">
                    {component?.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {component?.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComponentPalette;