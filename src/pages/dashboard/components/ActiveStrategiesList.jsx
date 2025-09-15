import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveStrategiesList = () => {
  const [strategies] = useState([
    {
      id: 1,
      name: 'Momentum Breakout',
      status: 'active',
      performance: '+12.5%',
      performanceType: 'positive',
      trades: 24,
      winRate: '68%',
      lastSignal: '2 hours ago',
      riskLevel: 'Medium',
      allocation: '$25,000'
    },
    {
      id: 2,
      name: 'Mean Reversion',
      status: 'active',
      performance: '+8.3%',
      performanceType: 'positive',
      trades: 18,
      winRate: '72%',
      lastSignal: '4 hours ago',
      riskLevel: 'Low',
      allocation: '$15,000'
    },
    {
      id: 3,
      name: 'Volatility Scalping',
      status: 'paused',
      performance: '-2.1%',
      performanceType: 'negative',
      trades: 45,
      winRate: '58%',
      lastSignal: '1 day ago',
      riskLevel: 'High',
      allocation: '$10,000'
    },
    {
      id: 4,
      name: 'Trend Following',
      status: 'active',
      performance: '+15.7%',
      performanceType: 'positive',
      trades: 12,
      winRate: '75%',
      lastSignal: '30 minutes ago',
      riskLevel: 'Medium',
      allocation: '$30,000'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-success text-success-foreground';
      case 'paused': return 'bg-warning text-warning-foreground';
      case 'stopped': return 'bg-error text-error-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getPerformanceColor = (type) => {
    return type === 'positive' ? 'text-success' : 'text-error';
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'Low': return 'text-success';
      case 'Medium': return 'text-warning';
      case 'High': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Layers" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Active Strategies</h3>
            <p className="text-sm text-muted-foreground">Monitor and manage your trading strategies</p>
          </div>
        </div>
        
        <Button variant="outline" size="sm" iconName="Plus" iconPosition="left">
          New Strategy
        </Button>
      </div>
      <div className="space-y-4">
        {strategies?.map((strategy) => (
          <div key={strategy?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors duration-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <h4 className="font-medium text-card-foreground">{strategy?.name}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(strategy?.status)}`}>
                  {strategy?.status?.charAt(0)?.toUpperCase() + strategy?.status?.slice(1)}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" iconName="Edit2" />
                <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Performance</p>
                <p className={`font-semibold ${getPerformanceColor(strategy?.performanceType)}`}>
                  {strategy?.performance}
                </p>
              </div>
              
              <div>
                <p className="text-muted-foreground mb-1">Trades</p>
                <p className="font-semibold text-card-foreground">{strategy?.trades}</p>
              </div>
              
              <div>
                <p className="text-muted-foreground mb-1">Win Rate</p>
                <p className="font-semibold text-card-foreground">{strategy?.winRate}</p>
              </div>
              
              <div>
                <p className="text-muted-foreground mb-1">Risk Level</p>
                <p className={`font-semibold ${getRiskColor(strategy?.riskLevel)}`}>
                  {strategy?.riskLevel}
                </p>
              </div>
              
              <div>
                <p className="text-muted-foreground mb-1">Allocation</p>
                <p className="font-semibold text-card-foreground">{strategy?.allocation}</p>
              </div>
              
              <div>
                <p className="text-muted-foreground mb-1">Last Signal</p>
                <p className="font-semibold text-card-foreground">{strategy?.lastSignal}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" iconName="Play">
                  {strategy?.status === 'paused' ? 'Resume' : 'Running'}
                </Button>
                <Button variant="ghost" size="sm" iconName="Pause">
                  Pause
                </Button>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" iconName="BarChart3">
                  Analytics
                </Button>
                <Button variant="ghost" size="sm" iconName="Settings">
                  Configure
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {strategies?.length} of {strategies?.length} strategies
          </p>
          <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
            View All Strategies
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ActiveStrategiesList;