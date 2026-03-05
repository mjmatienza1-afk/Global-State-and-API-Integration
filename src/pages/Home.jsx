// src/pages/Home.jsx
import { useFetchCrypto } from '../hooks/useFetchCrypto';
import { useCrypto } from '../context/CryptoContext';
import MarketChart from '../components/MarketChart';

const Home = () => {
  const { loading, error } = useFetchCrypto();
  const { coins } = useCrypto();

  if (loading) return <p className="p-6">Scanning Blockchain...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <ul>
        {coins.map((coin) => (
          <li key={coin.id} className="text-white mb-2">
            {coin.name} — ${coin.current_price}
          </li>
        ))}
      </ul>

      <MarketChart />
    </div>
  );
};

export default Home;