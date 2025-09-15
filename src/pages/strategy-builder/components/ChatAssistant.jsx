import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatAssistant = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: `Welcome to the Strategy Builder! I'm here to help you create effective trading strategies.\n\nI can assist you with:\n• Adding and configuring indicators\n• Setting up entry and exit conditions\n• Risk management best practices\n• Strategy optimization tips\n\nWhat would you like to build today?`,
      timestamp: new Date(Date.now() - 300000)
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickSuggestions = [
    "How do I create a moving average crossover strategy?",
    "What\'s the best way to set stop losses?",
    "Help me add RSI indicator",
    "Explain Bollinger Bands strategy",
    "How to backtest my strategy?",
    "What are good risk management rules?"
  ];

  const handleSendMessage = () => {
    if (!inputMessage?.trim()) return;

    const newMessage = {
      id: messages?.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response based on user input
    setTimeout(() => {
      const response = generateResponse(inputMessage);
      const aiResponse = {
        id: messages?.length + 2,
        type: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const generateResponse = (userInput) => {
    const input = userInput?.toLowerCase();
    
    if (input?.includes('moving average') || input?.includes('crossover')) {
      return `Great choice! Here's how to create a moving average crossover strategy:\n\n1. **Add two Moving Averages:**\n   • Drag "Simple Moving Average" twice to canvas\n   • Set first SMA to 20 periods (fast)\n   • Set second SMA to 50 periods (slow)\n\n2. **Create Buy Condition:**\n   • Add "Crossover" condition\n   • Connect fast SMA to first input\n   • Connect slow SMA to second input\n\n3. **Add Buy Order:**\n   • Drag "Buy Order" component\n   • Connect crossover condition to buy order\n\nThis creates a basic golden cross strategy. Would you like me to explain the exit conditions too?`;
    }
    
    if (input?.includes('rsi')) {
      return `RSI (Relative Strength Index) is excellent for mean reversion strategies!\n\n**To add RSI:**\n1. Drag "RSI" from Technical Indicators\n2. Default period is 14 (good starting point)\n3. Standard levels: Overbought >70, Oversold <30\n\n**Common RSI strategies:**\n• Buy when RSI crosses above 30 (oversold recovery)\n• Sell when RSI crosses below 70 (overbought correction)\n• Look for divergences between price and RSI\n\nWould you like me to help you set up specific RSI conditions?`;
    }
    
    if (input?.includes('stop loss') || input?.includes('risk')) {
      return `Risk management is crucial! Here are best practices for stop losses:\n\n**Stop Loss Types:**\n• **Percentage-based:** 2-5% below entry (most common)\n• **ATR-based:** 1.5-2x Average True Range\n• **Support/Resistance:** Just below key levels\n\n**Position Sizing:**\n• Risk only 1-2% of account per trade\n• Use Position Size component to calculate\n• Never risk more than you can afford to lose\n\n**Implementation:**\n1. Add "Stop Loss" component\n2. Connect to your buy/sell orders\n3. Set percentage or fixed amount\n\nWould you like help setting up a specific risk management rule?`;
    }
    
    if (input?.includes('backtest') || input?.includes('test')) {
      return `Backtesting helps validate your strategy! Here's how:\n\n**Before Testing:**\n• Ensure all components are connected\n• Set realistic parameters\n• Define clear entry/exit rules\n\n**Testing Process:**\n1. Click "Test Strategy" in toolbar\n2. Review performance metrics\n3. Analyze equity curve\n4. Check drawdown periods\n\n**Key Metrics to Watch:**\n• Total Return\n• Sharpe Ratio (>1.0 is good)\n• Maximum Drawdown (<20% preferred)\n• Win Rate and Profit Factor\n\nRemember: Past performance doesn't guarantee future results. Always paper trade first!`;
    }
    
    if (input?.includes('bollinger') || input?.includes('bands')) {
      return `Bollinger Bands are great for volatility-based strategies!\n\n**How Bollinger Bands Work:**\n• Middle line: 20-period moving average\n• Upper/Lower bands: 2 standard deviations\n• Bands expand in volatile markets, contract in calm periods\n\n**Common Strategies:**\n• **Mean Reversion:** Buy at lower band, sell at upper band\n• **Breakout:** Buy when price breaks above upper band with volume\n• **Squeeze:** Trade breakouts after band contraction\n\n**Setup Tips:**\n1. Add "Bollinger Bands" component\n2. Standard settings: 20 period, 2 deviation\n3. Use with RSI for confirmation\n\nWhich Bollinger Bands strategy interests you most?`;
    }
    
    // Default response
    return `I understand you're asking about "${userInput}". Let me help you with that!\n\nFor strategy building, I recommend starting with:\n\n1. **Define your market view** (trend following vs mean reversion)\n2. **Choose your indicators** (moving averages, RSI, MACD, etc.)\n3. **Set entry conditions** (when to buy/sell)\n4. **Add risk management** (stop losses, position sizing)\n5. **Test thoroughly** before going live\n\nCould you be more specific about what aspect you'd like help with? I can provide detailed guidance on any component or strategy type.`;
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed right-6 bottom-20 w-80 h-96 bg-card border border-border rounded-lg shadow-floating flex flex-col z-40">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <Icon name="Bot" size={16} color="white" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-card-foreground">Strategy Assistant</h3>
            <p className="text-xs text-muted-foreground">Online • Ready to help</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          iconName="X"
        />
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages?.map((message) => (
          <div
            key={message?.id}
            className={`flex ${message?.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-lg text-sm ${
                message?.type === 'user' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground'
              }`}
            >
              <div className="whitespace-pre-line">{message?.content}</div>
              <div className="text-xs opacity-70 mt-1">
                {message?.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-muted text-muted-foreground p-3 rounded-lg text-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      {/* Quick Suggestions */}
      {messages?.length === 1 && (
        <div className="px-4 pb-2">
          <div className="text-xs text-muted-foreground mb-2">Quick questions:</div>
          <div className="flex flex-wrap gap-1">
            {quickSuggestions?.slice(0, 3)?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="text-xs bg-muted hover:bg-muted/80 text-muted-foreground px-2 py-1 rounded transition-colors duration-150"
              >
                {suggestion?.length > 25 ? suggestion?.substring(0, 25) + '...' : suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e?.target?.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about strategy building..."
            className="flex-1 px-3 py-2 text-sm bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputMessage?.trim() || isTyping}
            size="sm"
            iconName="Send"
          />
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;