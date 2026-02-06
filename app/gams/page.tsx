    "use client";
import axios from "axios";
import { useState, useEffect } from "react";

function Page() {
  const [games, setGames] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get("https://www.cheapshark.com/api/1.0/deals")
      .then((response) => {
        setGames(response.data);
      })
      .catch((error: any) => {
        console.error("Error fetching games:", error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          🎮 เกมลดราคา
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <div
              key={game.dealID}
              className="bg-gray-800 rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow"
            >
              {game.thumb && (
                <img
                  src={game.thumb}
                  alt={game.title}
                  className="w-full h-40 object-cover"
                />
              )}
              <div className="p-4">
                <h2 className="font-bold text-white mb-2 line-clamp-2">
                  {game.title}
                </h2>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">ราคาเต็ม:</span>
                    <span className="text-white font-bold">
                      ${game.normalPrice}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">ราคาปัจจุบัน:</span>
                    <span className="text-green-400 font-bold">
                      ${game.salePrice}
                    </span>
                  </div>
                </div>

                {game.savings > 0 && (
                  <div className="bg-red-600 text-white text-center py-2 rounded mb-3 font-bold">
                    ลด {Math.round(game.savings)}%
                  </div>
                )}

                <a
                  href={`https://www.cheapshark.com/deals/${game.dealID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
                >
                  ดูเพิ่มเติม
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Page;   