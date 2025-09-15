import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const TestResults = ({ isOpen, onClose, testData }) => {
  if (!isOpen) return null;

  // Mock test results data
  const performanceData = [
    { date: '2024-01', value: 10000, drawdown: 0 },
    { date: '2024-02', value: 10250, drawdown: -2.1 },
    { date: '2024-03', value: 9800, drawdown: -4.5 },
    { date: '2024-04', value: 10400, drawdown: -1.2 },
    { date: '2024-05', value: 10650, drawdown: 0 },
    { date: '2024-06', value: 10200, drawdown: -3.8 },
    { date: '2024-07', value: 10800, drawdown: 0 },
    { date: '2024-08', value: 11200, drawdown: 0 },
    { date: '2024-09', value: 10900, drawdown: -2.7 },
    { date: '2024-10', value: 11500, drawdown: 0 },
    { date: '2024-11', value: 11800, drawdown: 0 },
    { date: '2024-12', value: 12100, drawdown: 0 }
  ];

  const monthlyReturns = [
    { month: 'Jan', return: 2.5 },
    { month: 'Feb', return: -4.2 },
    { month: 'Mar', return: 6.1 },
    { month: 'Apr', return: 2.4 },
    { month: 'May', return: -4.2 },
    { month: 'Jun', return: 5.9 },
    { month: 'Jul', return: 3.6 },
    { month: 'Aug', return: -2.7 },
    { month: 'Sep', return: 5.5 },
    { month: 'Oct', return: 2.5 },
    { month: 'Nov', return: 2.1 }
  ];

  const metrics = {
    totalReturn: 21.0,
    annualizedReturn: 18.5,
    sharpeRatio: 1.34,
    maxDrawdown: -4.5,
    winRate: 64.2,
    profitFactor: 1.85,
    totalTrades: 156,
    avgTrade: 0.13,
    bestTrade: 4.8,
    worstTrade: -2.1,
    avgWin: 1.2,
    avgLoss: -0.8,
    consecutiveWins: 8,
    consecutiveLosses: 4
  };

  const getMetricColor = (metric, value) => {
    switch (metric) {
      case 'totalReturn': case'annualizedReturn':
        return value > 0 ? 'text-success' : 'text-destructive';
      case 'sharpeRatio':
        return value > 1 ? 'text-success' : value > 0.5 ? 'text-warning' : 'text-destructive';
      case 'maxDrawdown':
        return value > -10 ? 'text-success' : value > -20 ? 'text-warning' : 'text-destructive';
      case 'winRate':
        return value > 60 ? 'text-success' : value > 50 ? 'text-warning' : 'text-destructive';
      case 'profitFactor':
        return value > 1.5 ? 'text-success' : value > 1.2 ? 'text-warning' : 'text-destructive';
      default:
        return 'text-card-foreground';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg shadow-modal w-full max-w-6xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={20} color="white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-card-foreground">Backtest Results</h2>
              <p className="text-sm text-muted-foreground">
                Test Period: Jan 2024 - Dec 2024 • Initial Capital: $10,000
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={onClose}
            iconName="X"
          />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Key Metrics */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">Performance Metrics</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted rounded-lg p-4">
                    <div className="text-2xl font-bold text-success">
                      {metrics?.totalReturn?.toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Total Return</div>
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <div className="text-2xl font-bold text-success">
                      {metrics?.annualizedReturn?.toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Annualized</div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: 'Sharpe Ratio', value: metrics?.sharpeRatio, format: (v) => v?.toFixed(2) },
                    { label: 'Max Drawdown', value: metrics?.maxDrawdown, format: (v) => `${v?.toFixed(1)}%` },
                    { label: 'Win Rate', value: metrics?.winRate, format: (v) => `${v?.toFixed(1)}%` },
                    { label: 'Profit Factor', value: metrics?.profitFactor, format: (v) => v?.toFixed(2) },
                    { label: 'Total Trades', value: metrics?.totalTrades, format: (v) => v?.toString() },
                    { label: 'Avg Trade', value: metrics?.avgTrade, format: (v) => `${v?.toFixed(2)}%` }
                  ]?.map((metric) => (
                    <div key={metric?.label} className="flex justify-between items-center py-2 border-b border-border">
                      <span className="text-sm text-muted-foreground">{metric?.label}</span>
                      <span className={`text-sm font-medium ${getMetricColor(metric?.label?.toLowerCase()?.replace(' ', ''), metric?.value)}`}>
                        {metric?.format(metric?.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="lg:col-span-2 space-y-6">
              {/* Equity Curve */}
              <div>
                <h3 className="text-lg font-semibold text-card-foreground mb-4">Equity Curve</h3>
                <div className="h-64 bg-muted rounded-lg p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis 
                        dataKey="date" 
                        stroke="var(--color-muted-foreground)"
                        fontSize={12}
                      />
                      <YAxis 
                        stroke="var(--color-muted-foreground)"
                        fontSize={12}
                        tickFormatter={(value) => `$${(value / 1000)?.toFixed(0)}k`}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'var(--color-card)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '6px'
                        }}
                        formatter={(value) => [`$${value?.toLocaleString()}`, 'Portfolio Value']}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="var(--color-primary)" 
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Monthly Returns */}
              <div>
                <h3 className="text-lg font-semibold text-card-foreground mb-4">Monthly Returns</h3>
                <div className="h-64 bg-muted rounded-lg p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyReturns}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis 
                        dataKey="month" 
                        stroke="var(--color-muted-foreground)"
                        fontSize={12}
                      />
                      <YAxis 
                        stroke="var(--color-muted-foreground)"
                        fontSize={12}
                        tickFormatter={(value) => `${value}%`}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'var(--color-card)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '6px'
                        }}
                        formatter={(value) => [`${value?.toFixed(1)}%`, 'Return']}
                      />
                      <Bar 
                        dataKey="return" 
                        fill="var(--color-primary)"
                        radius={[2, 2, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Trade Analysis */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">Trade Analysis</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Best Trade', value: `${metrics?.bestTrade}%`, color: 'text-success' },
                { label: 'Worst Trade', value: `${metrics?.worstTrade}%`, color: 'text-destructive' },
                { label: 'Avg Win', value: `${metrics?.avgWin}%`, color: 'text-success' },
                { label: 'Avg Loss', value: `${metrics?.avgLoss}%`, color: 'text-destructive' },
                { label: 'Max Consecutive Wins', value: metrics?.consecutiveWins?.toString(), color: 'text-success' },
                { label: 'Max Consecutive Losses', value: metrics?.consecutiveLosses?.toString(), color: 'text-destructive' },
                { label: 'Winning Trades', value: Math.round(metrics?.totalTrades * metrics?.winRate / 100)?.toString(), color: 'text-success' },
                { label: 'Losing Trades', value: (metrics?.totalTrades - Math.round(metrics?.totalTrades * metrics?.winRate / 100))?.toString(), color: 'text-destructive' }
              ]?.map((item, index) => (
                <div key={index} className="bg-muted rounded-lg p-4 text-center">
                  <div className={`text-xl font-bold ${item?.color}`}>
                    {item?.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {item?.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            <Icon name="AlertTriangle" size={16} className="inline mr-2" />
            Past performance does not guarantee future results. Always paper trade first.
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" iconName="Download">
              Export Report
            </Button>
            <Button iconName="Play">
              Deploy Strategy
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestResults;