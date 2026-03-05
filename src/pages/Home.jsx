import { useFetchCrypto } from '../hooks/useFetchCrypto';
import { useCrypto } from '../context/CryptoContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import MarketChart from '../components/MarketChart';
import { useRef } from 'react';

const Home = () => {
  const { loading, error } = useFetchCrypto();
  const { coins } = useCrypto();
  const [search, setSearch] = useLocalStorage('search', '');
  const searchRef = useRef(null);
  
  useEffect(() => {
    searchRef.current.focus();
  }, []);

  if (loading) return <p className="p-6">Scanning Blockchain...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <input
        ref={searchRef}
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for a coin..."
        className="p-2 mb-4 w-full rounded bg-gray-700 text-white"
      />

      <ul>
        {filteredCoins.map((coin) => (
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