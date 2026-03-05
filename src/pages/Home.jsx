import { useState, useEffect, useRef } from 'react';
import { useFetchCrypto } from '../hooks/useFetchCrypto';
import { useCrypto } from '../context/CryptoContext';
import MarketChart from '../components/MarketChart';

const Home = () => {
  const { loading, error } = useFetchCrypto();
  const { coins } = useCrypto();

  const [search, setSearch] = useState(() => localStorage.getItem('search') || '');
  const inputRef = useRef(null);

  // Auto-focus input
  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  // Persist search in localStorage
  useEffect(() => {
    localStorage.setItem('search', search);
  }, [search]);

  // Filter coins based on search
  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Search bar is always visible */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Search coin..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 p-2 w-full rounded-lg border border-gray-600 text-black"
      />

      {/* Loading / Error */}
      {loading && <p className="mb-4">Scanning Blockchain...</p>}
      {error && <p className="mb-4 text-red-500">{error}</p>}

      {/* Show coin list even if search filters nothing */}
      {coins.length > 0 ? (
        <>
          <ul>
            {filteredCoins.map((coin) => (
              <li
                key={coin.id}
                className={`mb-2 ${
                  coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {coin.name} — ${coin.current_price}
              </li>
            ))}
          </ul>

          {/* Line chart */}
          <MarketChart filteredCoins={filteredCoins} />
        </>
      ) : (
        !loading && <p className="text-gray-400">No coins available</p>
      )}
    </div>
  );
};

export default Home;