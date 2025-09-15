import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import AICoachWidget from '../../components/ui/AICoachWidget';
import MetricsCard from './components/MetricsCard';
import EquityCurveChart from './components/EquityCurveChart';
import ActiveStrategiesList from './components/ActiveStrategiesList';
import QuickActions from './components/QuickActions';
import AchievementBadges from './components/AchievementBadges';
import UserRanking from './components/UserRanking';

const Dashboard = () => {
  const [isAICoachExpanded, setIsAICoachExpanded] = useState(false);

  const portfolioMetrics = [
    {
      title: 'Total Portfolio Value',
      value: '$142,750',
      change: '+$2,850 (2.04%)',
      changeType: 'positive',
      icon: 'DollarSign',
      iconColor: 'bg-success'
    },
    {
      title: 'Daily P&L',
      value: '+$1,245',
      change: '+0.87% today',
      changeType: 'positive',
      icon: 'TrendingUp',
      iconColor: 'bg-primary'
    },
    {
      title: 'Sharpe Ratio',
      value: '1.84',
      change: '+0.12 vs last month',
      changeType: 'positive',
      icon: 'BarChart3',
      iconColor: 'bg-accent'
    },
    {
      title: 'Max Drawdown',
      value: '4.2%',
      change: 'Within risk limits',
      changeType: 'neutral',
      icon: 'Shield',
      iconColor: 'bg-warning'
    }
  ];

  const handleAICoachToggle = () => {
    setIsAICoachExpanded(!isAICoachExpanded);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, John Trader
            </h1>
            <p className="text-muted-foreground">
              Monitor your portfolio performance and manage your trading strategies
            </p>
          </div>

          {/* Portfolio Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {portfolioMetrics?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                iconColor={metric?.iconColor}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column - Charts and Strategies */}
            <div className="lg:col-span-2 space-y-8">
              <EquityCurveChart />
              <ActiveStrategiesList />
            </div>

            {/* Right Column - Quick Actions and Community */}
            <div className="space-y-8">
              <QuickActions />
              <UserRanking />
            </div>
          </div>

          {/* Bottom Section - Achievements */}
          <div className="mb-8">
            <AchievementBadges />
          </div>

          {/* Real-time Updates Indicator */}
          <div className="fixed bottom-20 left-6 z-40">
            <div className="bg-card border border-border rounded-lg px-4 py-2 shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-sm text-card-foreground">Live Data</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* AI Coach Widget */}
      <AICoachWidget 
        isExpanded={isAICoachExpanded}
        onToggle={handleAICoachToggle}
      />
    </div>
  );
};

export default Dashboard;