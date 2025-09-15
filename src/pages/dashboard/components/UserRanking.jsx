import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UserRanking = () => {
  const currentUser = {
    rank: 247,
    username: 'John Trader',
    score: 8450,
    tier: 'Pro',
    monthlyGain: '+12.5%',
    totalStrategies: 7,
    communityLikes: 156
  };

  const leaderboard = [
    {
      rank: 1,
      username: 'QuantMaster',
      score: 15680,
      tier: 'Elite',
      monthlyGain: '+28.3%',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
    },
    {
      rank: 2,
      username: 'AlgoTrader99',
      score: 14920,
      tier: 'Elite',
      monthlyGain: '+25.7%',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    },
    {
      rank: 3,
      username: 'StrategyQueen',
      score: 13450,
      tier: 'Expert',
      monthlyGain: '+22.1%',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
    },
    {
      rank: 4,
      username: 'RiskNinja',
      score: 12780,
      tier: 'Expert',
      monthlyGain: '+19.8%',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face'
    },
    {
      rank: 5,
      username: 'TrendFollower',
      score: 11950,
      tier: 'Expert',
      monthlyGain: '+18.4%',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face'
    }
  ];

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Elite': return 'bg-error text-error-foreground';
      case 'Expert': return 'bg-warning text-warning-foreground';
      case 'Pro': return 'bg-accent text-accent-foreground';
      case 'Novice': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return { icon: 'Crown', color: '#FFD700' };
    if (rank === 2) return { icon: 'Medal', color: '#C0C0C0' };
    if (rank === 3) return { icon: 'Award', color: '#CD7F32' };
    return { icon: 'Hash', color: 'currentColor' };
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
          <Icon name="Trophy" size={20} color="white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-card-foreground">Community Ranking</h3>
          <p className="text-sm text-muted-foreground">Your position among traders</p>
        </div>
      </div>
      {/* Current User Stats */}
      <div className="bg-muted/50 border border-border rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Icon name="User" size={20} color="white" />
            </div>
            <div>
              <h4 className="font-medium text-card-foreground">{currentUser?.username}</h4>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTierColor(currentUser?.tier)}`}>
                  {currentUser?.tier}
                </span>
                <span className="text-sm text-muted-foreground">Rank #{currentUser?.rank}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-card-foreground">{currentUser?.score?.toLocaleString()}</div>
            <div className="text-sm text-success">{currentUser?.monthlyGain}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-card-foreground">{currentUser?.totalStrategies}</div>
            <div className="text-xs text-muted-foreground">Strategies</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-card-foreground">{currentUser?.communityLikes}</div>
            <div className="text-xs text-muted-foreground">Likes</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-success">{currentUser?.monthlyGain}</div>
            <div className="text-xs text-muted-foreground">This Month</div>
          </div>
        </div>
      </div>
      {/* Top Traders */}
      <div className="space-y-3">
        <h4 className="font-medium text-card-foreground mb-3">Top Traders</h4>
        {leaderboard?.map((trader) => {
          const rankInfo = getRankIcon(trader?.rank);
          return (
            <div key={trader?.rank} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8">
                  <Icon name={rankInfo?.icon} size={16} color={rankInfo?.color} />
                </div>
                <img 
                  src={trader?.avatar} 
                  alt={trader?.username}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-card-foreground text-sm">{trader?.username}</div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTierColor(trader?.tier)}`}>
                    {trader?.tier}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-card-foreground text-sm">{trader?.score?.toLocaleString()}</div>
                <div className="text-xs text-success">{trader?.monthlyGain}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Compete with {(15000)?.toLocaleString()}+ traders
          </p>
          <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
            View Full Leaderboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UserRanking;