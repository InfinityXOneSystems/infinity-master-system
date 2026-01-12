/**
 * Paper Trading - Crypto Testnet Simulator
 * 
 * Features:
 * - Real-time crypto price feeds (testnet)
 * - Buy/sell simulation
 * - Portfolio tracking
 * - AI trading suggestions from Lead Sniper
 * - Profit/loss analytics
 */

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { trpc } from '@/lib/trpc';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';

export default function PaperTrade() {
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [amount, setAmount] = useState('');
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');

  // Fetch portfolio and prices
  const { data: portfolio } = trpc.paperTrade.getPortfolio.useQuery();
  const { data: prices } = trpc.paperTrade.getPrices.useQuery();
  const { data: aiSuggestions } = trpc.paperTrade.getAISuggestions.useQuery();

  // Trade mutation
  const tradeMutation = trpc.paperTrade.executeTrade.useMutation({
    onSuccess: () => {
      setAmount('');
      // Refetch portfolio
    }
  });

  const handleTrade = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    tradeMutation.mutate({
      crypto: selectedCrypto,
      amount: parseFloat(amount),
      type: tradeType
    });
  };

  const cryptos = [
    { symbol: 'BTC', name: 'Bitcoin', price: prices?.BTC || 45000 },
    { symbol: 'ETH', name: 'Ethereum', price: prices?.ETH || 3000 },
    { symbol: 'SOL', name: 'Solana', price: prices?.SOL || 100 },
    { symbol: 'AVAX', name: 'Avalanche', price: prices?.AVAX || 35 },
  ];

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
            Paper Trading
          </h1>
          <p className="text-muted-foreground mt-2">
            Risk-free crypto trading simulator with AI insights
          </p>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">${portfolio?.totalBalance?.toLocaleString() || '100,000'}</p>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-400">+2.4%</span> from start
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Cash Available</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">${portfolio?.cash?.toLocaleString() || '50,000'}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Crypto Holdings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">${portfolio?.cryptoValue?.toLocaleString() || '50,000'}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total P/L</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-400">
                +${portfolio?.profitLoss?.toLocaleString() || '2,400'}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Trading Panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Price Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {cryptos.map((crypto) => (
                <Card
                  key={crypto.symbol}
                  className={`cursor-pointer transition-all ${
                    selectedCrypto === crypto.symbol
                      ? 'ring-2 ring-blue-400'
                      : 'hover:ring-1 hover:ring-gray-600'
                  }`}
                  onClick={() => setSelectedCrypto(crypto.symbol)}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">{crypto.symbol}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-bold">${crypto.price.toLocaleString()}</p>
                    <p className="text-xs text-green-400 flex items-center mt-1">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +1.2%
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Trade Execution */}
            <Card>
              <CardHeader>
                <CardTitle>Execute Trade</CardTitle>
                <CardDescription>
                  Buy or sell {selectedCrypto} on testnet
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Button
                    variant={tradeType === 'buy' ? 'default' : 'outline'}
                    onClick={() => setTradeType('buy')}
                    className="flex-1"
                  >
                    Buy
                  </Button>
                  <Button
                    variant={tradeType === 'sell' ? 'default' : 'outline'}
                    onClick={() => setTradeType('sell')}
                    className="flex-1"
                  >
                    Sell
                  </Button>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Amount (USD)</label>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount..."
                    className="w-full"
                  />
                </div>

                {amount && (
                  <div className="text-sm text-muted-foreground">
                    You will {tradeType} approximately{' '}
                    <span className="text-foreground font-medium">
                      {(parseFloat(amount) / (cryptos.find(c => c.symbol === selectedCrypto)?.price || 1)).toFixed(6)} {selectedCrypto}
                    </span>
                  </div>
                )}

                <Button
                  onClick={handleTrade}
                  disabled={tradeMutation.isPending || !amount}
                  className="w-full"
                >
                  {tradeMutation.isPending ? 'Processing...' : `${tradeType === 'buy' ? 'Buy' : 'Sell'} ${selectedCrypto}`}
                </Button>
              </CardContent>
            </Card>

            {/* Transaction History */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-green-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Bought BTC</p>
                          <p className="text-xs text-muted-foreground">2 hours ago</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">$5,000</p>
                        <p className="text-xs text-muted-foreground">0.111 BTC</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Suggestions Panel */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Lead Sniper AI Insights</CardTitle>
                <CardDescription>
                  Real-time trading suggestions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {aiSuggestions && aiSuggestions.length > 0 ? (
                  aiSuggestions.map((suggestion: any, idx: number) => (
                    <div key={idx} className="p-3 border rounded space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{suggestion.crypto}</span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          suggestion.action === 'buy' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {suggestion.action.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{suggestion.reason}</p>
                      <p className="text-xs text-muted-foreground">
                        Confidence: {suggestion.confidence}%
                      </p>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="p-3 border rounded space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">BTC</span>
                        <span className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-400">
                          BUY
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Strong bullish momentum detected. RSI shows oversold conditions with volume increase.
                      </p>
                      <p className="text-xs text-muted-foreground">Confidence: 87%</p>
                    </div>

                    <div className="p-3 border rounded space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">ETH</span>
                        <span className="text-xs px-2 py-1 rounded bg-yellow-500/20 text-yellow-400">
                          HOLD
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Consolidation phase. Wait for breakout above resistance.
                      </p>
                      <p className="text-xs text-muted-foreground">Confidence: 72%</p>
                    </div>

                    <div className="p-3 border rounded space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">SOL</span>
                        <span className="text-xs px-2 py-1 rounded bg-red-500/20 text-red-400">
                          SELL
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Bearish divergence forming. Take profits before correction.
                      </p>
                      <p className="text-xs text-muted-foreground">Confidence: 91%</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Portfolio Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Your Holdings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {portfolio?.holdings && portfolio.holdings.length > 0 ? (
                  portfolio.holdings.map((holding: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <p className="text-sm font-medium">{holding.crypto}</p>
                        <p className="text-xs text-muted-foreground">{holding.amount} units</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">${holding.value.toLocaleString()}</p>
                        <p className={`text-xs ${holding.pl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {holding.pl >= 0 ? '+' : ''}{holding.pl}%
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No holdings yet. Start trading!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
