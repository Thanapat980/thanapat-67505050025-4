"use client";
import axios from "axios";
import { useState, useEffect } from "react";

function NewsDataPage() {
    const [news, setNews] = useState<any[]>([]);

    useEffect(() => {
        axios.get(
            "https://newsdata.io/api/1/latest?apikey=pub_5281385ba9e64182517f03918881c22ab1bf1&language=th"
        )
            .then((response) => {
                setNews(response.data.results || []);
            })
            .catch((error: any) => {
                console.error("Error fetching news:", error);
            });
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold text-center mb-8">ข่าวสารล่าสุด</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {news.map((article) => (
                        <div
                            key={article.link}
                            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
                        >
                            {article.image_url && (
                                <img
                                    src={article.image_url}
                                    alt={article.title}
                                    className="w-full h-40 object-cover rounded-t-lg"
                                />
                            )}
                            <div className="p-4">
                                <h2 className="font-bold text-lg mb-2 line-clamp-2">
                                    {article.title}
                                </h2>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                    {article.description}
                                </p>
                                <a
                                    href={article.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full block bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
                                >
                                    อ่านต่อ
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default NewsDataPage;