import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 1,
      title: 'Strategy Builder',
      description: 'Create new trading strategies with drag-and-drop interface',
      icon: 'Layers',
      iconColor: 'bg-primary',
      action: () => navigate('/strategy-builder'),
      buttonText: 'Build Strategy'
    },
    {
      id: 2,
      title: 'Backtesting Engine',
      description: 'Test your strategies against historical market data',
      icon: 'BarChart3',
      iconColor: 'bg-accent',
      action: () => console.log('Navigate to backtesting'),
      buttonText: 'Run Backtest'
    },
    {
      id: 3,
      title: 'Community Marketplace',
      description: 'Browse and share strategies with other traders',
      icon: 'Users',
      iconColor: 'bg-success',
      action: () => console.log('Navigate to marketplace'),
      buttonText: 'Explore Market'
    },
    {
      id: 4,
      title: 'Risk Analysis',
      description: 'Analyze portfolio risk and stress test scenarios',
      icon: 'Shield',
      iconColor: 'bg-warning',
      action: () => console.log('Navigate to risk analysis'),
      buttonText: 'Analyze Risk'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
          <Icon name="Zap" size={20} color="white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-card-foreground">Quick Actions</h3>
          <p className="text-sm text-muted-foreground">Access key platform features instantly</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quickActions?.map((action) => (
          <div key={action?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors duration-200">
            <div className="flex items-start space-x-3 mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action?.iconColor}`}>
                <Icon name={action?.icon} size={20} color="white" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-card-foreground mb-1">{action?.title}</h4>
                <p className="text-sm text-muted-foreground">{action?.description}</p>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={action?.action}
              iconName="ArrowRight" 
              iconPosition="right"
              fullWidth
            >
              {action?.buttonText}
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Need help getting started?
          </p>
          <Button variant="ghost" size="sm" iconName="HelpCircle" iconPosition="left">
            View Tutorials
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;