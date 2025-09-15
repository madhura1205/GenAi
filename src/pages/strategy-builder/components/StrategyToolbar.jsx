import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const StrategyToolbar = ({ 
  strategyName, 
  onStrategyNameChange, 
  onSave, 
  onLoad, 
  onTest, 
  onVoiceToggle, 
  isVoiceActive,
  onChatToggle,
  isChatOpen,
  isTesting 
}) => {
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showLoadDialog, setShowLoadDialog] = useState(false);
  const [tempStrategyName, setTempStrategyName] = useState(strategyName);

  const savedStrategies = [
    { id: 1, name: "RSI Mean Reversion", lastModified: "2025-01-14", description: "Buy oversold, sell overbought" },
    { id: 2, name: "Moving Average Crossover", lastModified: "2025-01-13", description: "Golden cross strategy" },
    { id: 3, name: "Bollinger Band Squeeze", lastModified: "2025-01-12", description: "Volatility breakout strategy" },
    { id: 4, name: "MACD Momentum", lastModified: "2025-01-11", description: "Trend following with MACD" }
  ];

  const handleSave = () => {
    if (tempStrategyName?.trim()) {
      onStrategyNameChange(tempStrategyName);
      onSave(tempStrategyName);
      setShowSaveDialog(false);
    }
  };

  const handleLoad = (strategy) => {
    onLoad(strategy);
    setShowLoadDialog(false);
  };

  return (
    <>
      <div className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
        {/* Left Section - Strategy Info */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Layers" size={16} color="white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-card-foreground">
                {strategyName || 'Untitled Strategy'}
              </h1>
              <p className="text-xs text-muted-foreground">
                Last saved: {new Date()?.toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* Center Section - Main Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Save"
            iconPosition="left"
            onClick={() => setShowSaveDialog(true)}
          >
            Save
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            iconName="FolderOpen"
            iconPosition="left"
            onClick={() => setShowLoadDialog(true)}
          >
            Load
          </Button>

          <div className="w-px h-6 bg-border mx-2" />

          <Button
            variant="default"
            size="sm"
            iconName="Play"
            iconPosition="left"
            onClick={onTest}
            loading={isTesting}
            disabled={isTesting}
          >
            {isTesting ? 'Testing...' : 'Test Strategy'}
          </Button>
        </div>

        {/* Right Section - Voice & Chat */}
        <div className="flex items-center space-x-2">
          <Button
            variant={isVoiceActive ? "default" : "outline"}
            size="sm"
            iconName="Mic"
            onClick={onVoiceToggle}
            className={isVoiceActive ? "animate-pulse" : ""}
          />
          
          <Button
            variant={isChatOpen ? "default" : "outline"}
            size="sm"
            iconName="MessageCircle"
            onClick={onChatToggle}
          />

          <div className="w-px h-6 bg-border mx-2" />

          <Button
            variant="outline"
            size="sm"
            iconName="Settings"
          />
        </div>
      </div>
      {/* Save Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg shadow-modal w-96 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-card-foreground">Save Strategy</h2>
              <button
                onClick={() => setShowSaveDialog(false)}
                className="p-1 rounded hover:bg-muted"
              >
                <Icon name="X" size={16} />
              </button>
            </div>
            
            <div className="space-y-4">
              <Input
                label="Strategy Name"
                type="text"
                value={tempStrategyName}
                onChange={(e) => setTempStrategyName(e?.target?.value)}
                placeholder="Enter strategy name"
                required
              />
              
              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setShowSaveDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={!tempStrategyName?.trim()}
                >
                  Save Strategy
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Load Dialog */}
      {showLoadDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg shadow-modal w-[500px] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-card-foreground">Load Strategy</h2>
              <button
                onClick={() => setShowLoadDialog(false)}
                className="p-1 rounded hover:bg-muted"
              >
                <Icon name="X" size={16} />
              </button>
            </div>
            
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {savedStrategies?.map((strategy) => (
                <div
                  key={strategy?.id}
                  className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors duration-150"
                  onClick={() => handleLoad(strategy)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-card-foreground">{strategy?.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{strategy?.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Modified: {strategy?.lastModified}
                      </p>
                    </div>
                    <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-end mt-4">
              <Button
                variant="outline"
                onClick={() => setShowLoadDialog(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StrategyToolbar;