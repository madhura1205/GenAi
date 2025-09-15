import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EquityCurveChart = () => {
  const [timeframe, setTimeframe] = useState('1M');

  const equityData = [
    { date: '2024-01-01', value: 100000, portfolio: 'Portfolio' },
    { date: '2024-01-15', value: 102500, portfolio: 'Portfolio' },
    { date: '2024-02-01', value: 98750, portfolio: 'Portfolio' },
    { date: '2024-02-15', value: 105200, portfolio: 'Portfolio' },
    { date: '2024-03-01', value: 108900, portfolio: 'Portfolio' },
    { date: '2024-03-15', value: 106300, portfolio: 'Portfolio' },
    { date: '2024-04-01', value: 112800, portfolio: 'Portfolio' },
    { date: '2024-04-15', value: 115600, portfolio: 'Portfolio' },
    { date: '2024-05-01', value: 118200, portfolio: 'Portfolio' },
    { date: '2024-05-15', value: 121500, portfolio: 'Portfolio' },
    { date: '2024-06-01', value: 119800, portfolio: 'Portfolio' },
    { date: '2024-06-15', value: 124300, portfolio: 'Portfolio' },
    { date: '2024-07-01', value: 127900, portfolio: 'Portfolio' },
    { date: '2024-07-15', value: 125400, portfolio: 'Portfolio' },
    { date: '2024-08-01', value: 130200, portfolio: 'Portfolio' },
    { date: '2024-08-15', value: 133800, portfolio: 'Portfolio' },
    { date: '2024-09-01', value: 136500, portfolio: 'Portfolio' },
    { date: '2024-09-15', value: 142750, portfolio: 'Portfolio' }
  ];

  const timeframes = [
    { label: '1W', value: '1W' },
    { label: '1M', value: '1M' },
    { label: '3M', value: '3M' },
    { label: '6M', value: '6M' },
    { label: '1Y', value: '1Y' },
    { label: 'ALL', value: 'ALL' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm text-popover-foreground font-medium">
            {new Date(label)?.toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              year: 'numeric' 
            })}
          </p>
          <p className="text-sm text-primary font-semibold">
            ${payload?.[0]?.value?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <Icon name="TrendingUp" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Portfolio Equity Curve</h3>
            <p className="text-sm text-muted-foreground">Track your portfolio performance over time</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {timeframes?.map((tf) => (
            <Button
              key={tf?.value}
              variant={timeframe === tf?.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeframe(tf?.value)}
            >
              {tf?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={equityData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="date" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickFormatter={(value) => `$${(value / 1000)?.toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="var(--color-primary)" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, stroke: 'var(--color-primary)', strokeWidth: 2, fill: 'var(--color-background)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-sm text-muted-foreground">Portfolio Value</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" iconName="Download">
            Export
          </Button>
          <Button variant="ghost" size="sm" iconName="Maximize2">
            Fullscreen
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EquityCurveChart;