import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceInput = ({ isActive, onCommand, onClose }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [confidence, setConfidence] = useState(0);
  const [suggestions, setSuggestions] = useState([]);

  const voiceCommands = [
    { command: "Add RSI indicator", description: "Adds RSI with default settings" },
    { command: "Create buy condition", description: "Adds a buy order component" },
    { command: "Set stop loss to 5%", description: "Adds stop loss at 5%" },
    { command: "Connect RSI to buy order", description: "Creates connection between components" },
    { command: "Test strategy", description: "Runs backtest on current strategy" },
    { command: "Save as momentum strategy", description: "Saves strategy with given name" }
  ];

  useEffect(() => {
    if (isActive) {
      startListening();
    } else {
      stopListening();
    }
    
    return () => stopListening();
  }, [isActive]);

  const startListening = () => {
    setIsListening(true);
    // Simulate voice recognition
    setTimeout(() => {
      const mockTranscripts = [
        "Add RSI indicator with period 14",
        "Create buy condition when price above moving average",
        "Set stop loss to 3 percent",
        "Connect RSI to buy order",
        "Test this strategy with historical data"
      ];
      const randomTranscript = mockTranscripts?.[Math.floor(Math.random() * mockTranscripts?.length)];
      setTranscript(randomTranscript);
      setConfidence(0.85 + Math.random() * 0.1);
      setIsListening(false);
    }, 2000 + Math.random() * 2000);
  };

  const stopListening = () => {
    setIsListening(false);
  };

  const handleExecuteCommand = () => {
    if (transcript) {
      onCommand(transcript);
      setTranscript('');
      setConfidence(0);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setTranscript(suggestion?.command);
    setConfidence(1.0);
  };

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-lg shadow-modal w-96 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              isListening ? 'bg-destructive animate-pulse' : 'bg-primary'
            }`}>
              <Icon name="Mic" size={16} color="white" />
            </div>
            <h2 className="text-lg font-semibold text-card-foreground">Voice Commands</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-muted"
          >
            <Icon name="X" size={16} />
          </button>
        </div>

        {/* Voice Status */}
        <div className="text-center mb-6">
          {isListening ? (
            <div>
              <div className="w-16 h-16 bg-destructive/20 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                <div className="w-8 h-8 bg-destructive rounded-full animate-ping" />
              </div>
              <p className="text-sm text-muted-foreground">Listening...</p>
            </div>
          ) : transcript ? (
            <div>
              <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Check" size={24} className="text-success" />
              </div>
              <p className="text-sm text-muted-foreground mb-2">Command recognized</p>
              <div className="bg-muted rounded-lg p-3 mb-3">
                <p className="text-sm text-card-foreground">{transcript}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Confidence: {Math.round(confidence * 100)}%
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Mic" size={24} className="text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">Click to start listening</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 mb-6">
          {!transcript ? (
            <Button
              fullWidth
              onClick={startListening}
              disabled={isListening}
              iconName="Mic"
              iconPosition="left"
              className={isListening ? "animate-pulse" : ""}
            >
              {isListening ? 'Listening...' : 'Start Listening'}
            </Button>
          ) : (
            <>
              <Button
                onClick={handleExecuteCommand}
                iconName="Play"
                iconPosition="left"
                className="flex-1"
              >
                Execute
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setTranscript('');
                  setConfidence(0);
                }}
                iconName="RotateCcw"
                className="flex-1"
              >
                Retry
              </Button>
            </>
          )}
        </div>

        {/* Command Suggestions */}
        <div>
          <h3 className="text-sm font-medium text-card-foreground mb-3">Try saying:</h3>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {voiceCommands?.slice(0, 4)?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left p-2 rounded-md hover:bg-muted transition-colors duration-150"
              >
                <p className="text-sm text-card-foreground">{suggestion?.command}</p>
                <p className="text-xs text-muted-foreground">{suggestion?.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceInput;