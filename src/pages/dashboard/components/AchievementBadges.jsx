import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementBadges = () => {
  const achievements = [
    {
      id: 1,
      title: 'First Strategy',
      description: 'Created your first trading strategy',
      icon: 'Award',
      earned: true,
      earnedDate: '2024-08-15',
      rarity: 'common'
    },
    {
      id: 2,
      title: 'Profitable Month',
      description: 'Achieved positive returns for a full month',
      icon: 'TrendingUp',
      earned: true,
      earnedDate: '2024-09-01',
      rarity: 'uncommon'
    },
    {
      id: 3,
      title: 'Risk Manager',
      description: 'Maintained max drawdown below 5% for 30 days',
      icon: 'Shield',
      earned: true,
      earnedDate: '2024-09-10',
      rarity: 'rare'
    },
    {
      id: 4,
      title: 'Strategy Master',
      description: 'Created 10 different trading strategies',
      icon: 'Crown',
      earned: false,
      progress: 7,
      total: 10,
      rarity: 'epic'
    },
    {
      id: 5,
      title: 'Community Contributor',
      description: 'Shared a strategy that received 100+ likes',
      icon: 'Heart',
      earned: false,
      progress: 45,
      total: 100,
      rarity: 'rare'
    },
    {
      id: 6,
      title: 'Consistency King',
      description: 'Achieved positive returns for 6 consecutive months',
      icon: 'Target',
      earned: false,
      progress: 3,
      total: 6,
      rarity: 'legendary'
    }
  ];

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'bg-muted text-muted-foreground';
      case 'uncommon': return 'bg-success text-success-foreground';
      case 'rare': return 'bg-accent text-accent-foreground';
      case 'epic': return 'bg-warning text-warning-foreground';
      case 'legendary': return 'bg-error text-error-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getBadgeStyle = (earned, rarity) => {
    if (!earned) return 'opacity-50 grayscale';
    return getRarityColor(rarity);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-warning rounded-lg flex items-center justify-center">
          <Icon name="Trophy" size={20} color="white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-card-foreground">Achievements</h3>
          <p className="text-sm text-muted-foreground">Track your trading milestones</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {achievements?.map((achievement) => (
          <div key={achievement?.id} className="text-center">
            <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3 transition-all duration-200 ${getBadgeStyle(achievement?.earned, achievement?.rarity)}`}>
              <Icon name={achievement?.icon} size={24} color={achievement?.earned ? "white" : "currentColor"} />
            </div>
            
            <h4 className={`font-medium text-sm mb-1 ${achievement?.earned ? 'text-card-foreground' : 'text-muted-foreground'}`}>
              {achievement?.title}
            </h4>
            
            <p className="text-xs text-muted-foreground mb-2">
              {achievement?.description}
            </p>

            {achievement?.earned ? (
              <div className="text-xs text-success">
                Earned {new Date(achievement.earnedDate)?.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
            ) : (
              <div className="text-xs text-muted-foreground">
                {achievement?.progress}/{achievement?.total}
                <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                  <div 
                    className="bg-primary h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${(achievement?.progress / achievement?.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            <span className="font-medium text-card-foreground">3</span> of 6 achievements earned
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-xs text-muted-foreground">Earned</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-muted rounded-full"></div>
              <span className="text-xs text-muted-foreground">In Progress</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementBadges;