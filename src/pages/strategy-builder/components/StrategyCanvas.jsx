import React, { useState, useRef, useCallback, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StrategyCanvas = ({ components, onUpdateComponent, onDeleteComponent, onAddComponent }) => {
  const canvasRef = useRef(null);
  const [draggedComponent, setDraggedComponent] = useState(null);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [connections, setConnections] = useState([]);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStart, setConnectionStart] = useState(null);

  const handleDragOver = useCallback((e) => {
    e?.preventDefault();
  }, []);

  const handleDrop = useCallback((e) => {
    e?.preventDefault();
    const rect = canvasRef?.current?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const y = e?.clientY - rect?.top;

    try {
      const componentData = JSON.parse(e?.dataTransfer?.getData('application/json'));
      const newComponent = {
        ...componentData,
        id: `${componentData?.id}_${Date.now()}`,
        x: Math.max(0, x - 75), // Center the component
        y: Math.max(0, y - 40),
        width: 150,
        height: 80,
        parameters: getDefaultParameters(componentData?.id)
      };
      onAddComponent(newComponent);
    } catch (error) {
      console.error('Error parsing dropped component:', error);
    }
  }, [onAddComponent]);

  const getDefaultParameters = (componentType) => {
    const defaults = {
      'sma': { period: 20 },
      'ema': { period: 12 },
      'rsi': { period: 14, overbought: 70, oversold: 30 },
      'macd': { fast: 12, slow: 26, signal: 9 },
      'bollinger': { period: 20, deviation: 2 },
      'buy': { quantity: 100, orderType: 'market' },
      'sell': { quantity: 100, orderType: 'market' },
      'stop-loss': { percentage: 5 },
      'take-profit': { percentage: 10 }
    };
    return defaults?.[componentType] || {};
  };

  const handleComponentMouseDown = (e, component) => {
    e?.stopPropagation();
    setSelectedComponent(component);
    setDraggedComponent(component);
  };

  const handleMouseMove = useCallback((e) => {
    if (draggedComponent) {
      const rect = canvasRef?.current?.getBoundingClientRect();
      const x = Math.max(0, e?.clientX - rect?.left - draggedComponent?.width / 2);
      const y = Math.max(0, e?.clientY - rect?.top - draggedComponent?.height / 2);
      
      onUpdateComponent(draggedComponent?.id, { x, y });
    }
  }, [draggedComponent, onUpdateComponent]);

  const handleMouseUp = useCallback(() => {
    setDraggedComponent(null);
  }, []);

  React.useEffect(() => {
    if (draggedComponent) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [draggedComponent, handleMouseMove, handleMouseUp]);

  const handleConnectionStart = (componentId, port) => {
    setIsConnecting(true);
    setConnectionStart({ componentId, port });
  };

  const handleConnectionEnd = (componentId, port) => {
    if (isConnecting && connectionStart && connectionStart?.componentId !== componentId) {
      const newConnection = {
        id: `${connectionStart?.componentId}_${componentId}_${Date.now()}`,
        from: connectionStart?.componentId,
        to: componentId,
        fromPort: connectionStart?.port,
        toPort: port
      };
      setConnections(prev => [...prev, newConnection]);
    }
    setIsConnecting(false);
    setConnectionStart(null);
  };

  const renderComponent = (component) => {
    const isSelected = selectedComponent?.id === component?.id;
    
    return (
      <div
        key={component?.id}
        className={`absolute bg-card border-2 rounded-lg shadow-sm cursor-move transition-all duration-150 ${
          isSelected ? 'border-primary shadow-md' : 'border-border hover:border-primary/50'
        }`}
        style={{
          left: component?.x,
          top: component?.y,
          width: component?.width,
          height: component?.height
        }}
        onMouseDown={(e) => handleComponentMouseDown(e, component)}
      >
        {/* Component Header */}
        <div className="p-2 border-b border-border flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name={component?.icon} size={16} className="text-primary" />
            <span className="text-xs font-medium text-card-foreground truncate">
              {component?.name}
            </span>
          </div>
          <button
            onClick={(e) => {
              e?.stopPropagation();
              onDeleteComponent(component?.id);
            }}
            className="p-1 rounded hover:bg-destructive/10 text-destructive"
          >
            <Icon name="X" size={12} />
          </button>
        </div>
        {/* Component Body */}
        <div className="p-2 text-xs text-muted-foreground">
          {Object.entries(component?.parameters || {})?.map(([key, value]) => (
            <div key={key} className="flex justify-between">
              <span>{key}:</span>
              <span className="font-medium">{value}</span>
            </div>
          ))}
        </div>
        {/* Connection Points */}
        <div className="absolute -left-2 top-1/2 transform -translate-y-1/2">
          <button
            className="w-4 h-4 bg-accent rounded-full border-2 border-card hover:bg-accent/80"
            onClick={() => handleConnectionEnd(component?.id, 'input')}
            title="Input"
          />
        </div>
        <div className="absolute -right-2 top-1/2 transform -translate-y-1/2">
          <button
            className="w-4 h-4 bg-primary rounded-full border-2 border-card hover:bg-primary/80"
            onClick={() => handleConnectionStart(component?.id, 'output')}
            title="Output"
          />
        </div>
      </div>
    );
  };

  const renderConnections = () => {
    return connections?.map(connection => {
      const fromComponent = components?.find(c => c?.id === connection?.from);
      const toComponent = components?.find(c => c?.id === connection?.to);
      
      if (!fromComponent || !toComponent) return null;

      const fromX = fromComponent?.x + fromComponent?.width;
      const fromY = fromComponent?.y + fromComponent?.height / 2;
      const toX = toComponent?.x;
      const toY = toComponent?.y + toComponent?.height / 2;

      return (
        <svg
          key={connection?.id}
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 1 }}
        >
          <path
            d={`M ${fromX} ${fromY} C ${fromX + 50} ${fromY} ${toX - 50} ${toY} ${toX} ${toY}`}
            stroke="var(--color-primary)"
            strokeWidth="2"
            fill="none"
            markerEnd="url(#arrowhead)"
          />
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="var(--color-primary)"
              />
            </marker>
          </defs>
        </svg>
      );
    });
  };

  return (
    <div className="flex-1 relative bg-muted/20">
      {/* Canvas */}
      <div
        ref={canvasRef}
        className="w-full h-full relative overflow-hidden"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => setSelectedComponent(null)}
      >
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(var(--color-border) 1px, transparent 1px),
              linear-gradient(90deg, var(--color-border) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />

        {/* Connections */}
        {renderConnections()}

        {/* Components */}
        {components?.map(renderComponent)}

        {/* Empty State */}
        {components?.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Icon name="MousePointer" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-card-foreground mb-2">
                Start Building Your Strategy
              </h3>
              <p className="text-muted-foreground mb-4 max-w-md">
                Drag components from the palette to create your trading strategy. 
                Connect them to define the logic flow.
              </p>
              <Button variant="outline" iconName="Play">
                Watch Tutorial
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Component Properties Panel */}
      {selectedComponent && (
        <div className="absolute top-4 right-4 w-64 bg-card border border-border rounded-lg shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-card-foreground">Properties</h3>
            <button
              onClick={() => setSelectedComponent(null)}
              className="p-1 rounded hover:bg-muted"
            >
              <Icon name="X" size={16} />
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Name</label>
              <input
                type="text"
                value={selectedComponent?.name}
                onChange={(e) => onUpdateComponent(selectedComponent?.id, { name: e?.target?.value })}
                className="w-full mt-1 px-2 py-1 text-sm bg-input border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            {Object.entries(selectedComponent?.parameters || {})?.map(([key, value]) => (
              <div key={key}>
                <label className="text-xs font-medium text-muted-foreground capitalize">
                  {key?.replace(/([A-Z])/g, ' $1')}
                </label>
                <input
                  type={typeof value === 'number' ? 'number' : 'text'}
                  value={value}
                  onChange={(e) => {
                    const newValue = typeof value === 'number' ? parseFloat(e?.target?.value) : e?.target?.value;
                    onUpdateComponent(selectedComponent?.id, {
                      parameters: { ...selectedComponent?.parameters, [key]: newValue }
                    });
                  }}
                  className="w-full mt-1 px-2 py-1 text-sm bg-input border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StrategyCanvas;