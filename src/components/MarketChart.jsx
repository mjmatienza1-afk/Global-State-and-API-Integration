import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useCrypto } from '../context/CryptoContext';
import { useState, useEffect } from 'react';

const MarketChart = () => {
  const { coins } = useCrypto();
  const [ready, setReady] = useState(false);

  // Delay rendering by one frame to ensure container has height
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const chartData = coins.map(coin => ({
    name: coin.symbol.toUpperCase(),
    price: coin.current_price
  }));

  if (!ready) return null; // wait for layout to settle

  return (
    <div className="w-full h-96 p-4 bg-gray-800 rounded-xl mt-6 min-w-[300px]">
      <h2 className="text-white mb-4">Price Comparison (USD)</h2>
      <ResponsiveContainer width="100%" height="100%" aspect={2}>
        <LineChart data={chartData}>
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
          <Line type="monotone" dataKey="price" stroke="#22d3ee" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketChart;