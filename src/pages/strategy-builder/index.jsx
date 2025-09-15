import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import ComponentPalette from './components/ComponentPalette';
import StrategyCanvas from './components/StrategyCanvas';
import StrategyToolbar from './components/StrategyToolbar';
import VoiceInput from './components/VoiceInput';
import ChatAssistant from './components/ChatAssistant';
import TestResults from './components/TestResults';

const StrategyBuilder = () => {
  const [strategyName, setStrategyName] = useState('');
  const [components, setComponents] = useState([]);
  const [isPaletteCollapsed, setIsPaletteCollapsed] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [showTestResults, setShowTestResults] = useState(false);

  const handleAddComponent = (component) => {
    setComponents(prev => [...prev, component]);
  };

  const handleUpdateComponent = (componentId, updates) => {
    setComponents(prev => 
      prev?.map(comp => 
        comp?.id === componentId ? { ...comp, ...updates } : comp
      )
    );
  };

  const handleDeleteComponent = (componentId) => {
    setComponents(prev => prev?.filter(comp => comp?.id !== componentId));
  };

  const handleSaveStrategy = (name) => {
    console.log('Saving strategy:', name, components);
    // Mock save functionality
    alert(`Strategy "${name}" saved successfully!`);
  };

  const handleLoadStrategy = (strategy) => {
    console.log('Loading strategy:', strategy);
    setStrategyName(strategy?.name);
    
    // Mock loading components based on strategy type
    const mockComponents = [];
    if (strategy?.name?.includes('RSI')) {
      mockComponents?.push({
        id: 'rsi_1',
        name: 'RSI',
        icon: 'BarChart3',
        x: 100,
        y: 100,
        width: 150,
        height: 80,
        parameters: { period: 14, overbought: 70, oversold: 30 }
      });
    }
    if (strategy?.name?.includes('Moving Average')) {
      mockComponents?.push({
        id: 'sma_1',
        name: 'SMA 20',
        icon: 'Activity',
        x: 100,
        y: 200,
        width: 150,
        height: 80,
        parameters: { period: 20 }
      });
    }
    
    setComponents(mockComponents);
    alert(`Strategy "${strategy?.name}" loaded successfully!`);
  };

  const handleTestStrategy = () => {
    if (components?.length === 0) {
      alert('Please add components to your strategy before testing.');
      return;
    }
    
    setIsTesting(true);
    
    // Simulate testing process
    setTimeout(() => {
      setIsTesting(false);
      setShowTestResults(true);
    }, 3000);
  };

  const handleVoiceCommand = (command) => {
    console.log('Voice command:', command);
    
    // Process voice commands
    const lowerCommand = command?.toLowerCase();
    
    if (lowerCommand?.includes('add rsi')) {
      const newComponent = {
        id: `rsi_${Date.now()}`,
        name: 'RSI',
        icon: 'BarChart3',
        x: 200,
        y: 150,
        width: 150,
        height: 80,
        parameters: { period: 14, overbought: 70, oversold: 30 }
      };
      handleAddComponent(newComponent);
      alert('RSI indicator added to canvas');
    } else if (lowerCommand?.includes('buy') && lowerCommand?.includes('condition')) {
      const newComponent = {
        id: `buy_${Date.now()}`,
        name: 'Buy Order',
        icon: 'ShoppingCart',
        x: 400,
        y: 150,
        width: 150,
        height: 80,
        parameters: { quantity: 100, orderType: 'market' }
      };
      handleAddComponent(newComponent);
      alert('Buy order component added to canvas');
    } else if (lowerCommand?.includes('test strategy')) {
      handleTestStrategy();
    } else if (lowerCommand?.includes('save')) {
      const nameMatch = lowerCommand?.match(/save as (.+)/);
      const name = nameMatch ? nameMatch?.[1] : 'Voice Strategy';
      setStrategyName(name);
      handleSaveStrategy(name);
    } else {
      alert(`Command "${command}" processed. Check the canvas for changes.`);
    }
    
    setIsVoiceActive(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-16 h-screen flex flex-col">
        {/* Strategy Toolbar */}
        <StrategyToolbar
          strategyName={strategyName}
          onStrategyNameChange={setStrategyName}
          onSave={handleSaveStrategy}
          onLoad={handleLoadStrategy}
          onTest={handleTestStrategy}
          onVoiceToggle={() => setIsVoiceActive(!isVoiceActive)}
          isVoiceActive={isVoiceActive}
          onChatToggle={() => setIsChatOpen(!isChatOpen)}
          isChatOpen={isChatOpen}
          isTesting={isTesting}
        />

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Component Palette */}
          <ComponentPalette
            onDragStart={(component) => console.log('Dragging:', component)}
            isCollapsed={isPaletteCollapsed}
            onToggleCollapse={() => setIsPaletteCollapsed(!isPaletteCollapsed)}
          />

          {/* Strategy Canvas */}
          <StrategyCanvas
            components={components}
            onAddComponent={handleAddComponent}
            onUpdateComponent={handleUpdateComponent}
            onDeleteComponent={handleDeleteComponent}
          />
        </div>
      </div>

      {/* Voice Input Modal */}
      <VoiceInput
        isActive={isVoiceActive}
        onCommand={handleVoiceCommand}
        onClose={() => setIsVoiceActive(false)}
      />

      {/* Chat Assistant */}
      <ChatAssistant
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Test Results Modal */}
      <TestResults
        isOpen={showTestResults}
        onClose={() => setShowTestResults(false)}
        testData={null}
      />
    </div>
  );
};

export default StrategyBuilder;