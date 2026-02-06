"use client"
import { useState } from "react";

function LightPage() {
    const [isLightOn, setIsLightOn] = useState(false);
    
    return (
        <div className={`min-h-screen transition-colors duration-500 ${
            isLightOn 
                ? 'bg-gradient-to-b from-yellow-50 to-orange-50' 
                : 'bg-gradient-to-b from-gray-900 to-gray-800'
        }`}>
            <div className={`${
                isLightOn 
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-400' 
                    : 'bg-gradient-to-r from-gray-700 to-gray-900'
            } text-white py-8`}>
                <h1 className="text-4xl font-bold text-center">💡 บทเรียนที่ 1</h1>
                <p className="text-center mt-2 text-lg opacity-90">State ของการเปิด/ปิดไฟ</p>
            </div>

            <div className="flex items-center justify-center py-16">
                <div className={`card shadow-2xl w-96 ${
                    isLightOn ? 'bg-white' : 'bg-gray-700'
                }`}>
                    <div className="card-body text-center">
                        <div className="flex justify-center mb-8">
                            <div className={`p-8 rounded-2xl ${
                                isLightOn 
                                    ? 'bg-yellow-100' 
                                    : 'bg-gray-600'
                            }`}>
                                {isLightOn ? (
                                    <span className="text-9xl">💡</span>
                                ) : (
                                    <span className="text-9xl opacity-50">⚫</span>
                                )}
                            </div>
                        </div>

                        <h2 className={`text-3xl font-bold mb-4 ${
                            isLightOn ? 'text-orange-500' : 'text-gray-400'
                        }`}>
                            {isLightOn ? '🔆 ไฟ เปิด' : '🌙 ไฟ ปิด'}
                        </h2>

                        <button 
                            type="button"
                            className={`btn btn-lg font-bold text-lg ${
                                isLightOn 
                                    ? 'btn-warning' 
                                    : 'btn-primary'
                            }`}
                            onClick={() => setIsLightOn(!isLightOn)}
                        >
                            {isLightOn ? '🌙 ปิดไฟ' : '🔆 เปิดไฟ'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LightPage;