'use client';
import { useState } from "react";

function CountPage() {
    const [count, setCount] = useState(0);
    
    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white py-8">
                <h1 className="text-4xl font-bold text-center">🔢 บทเรียนที่ 2</h1>
                <p className="text-center mt-2 text-lg opacity-90">State ของการเพิ่มลดตัวเลข</p>
            </div>

            <div className="flex items-center justify-center py-16">
                <div className="card bg-white shadow-2xl w-96">
                    <div className="card-body text-center">
                        <div className="mb-8">
                            <p className="text-gray-600 text-lg mb-4">ค่าปัจจุบัน</p>
                            <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-8">
                                <h1 className="text-7xl font-bold text-green-600">{count}</h1>
                            </div>
                        </div>

                        <div className="flex gap-4 justify-center">
                            <button 
                                className="btn btn-error btn-lg" 
                                onClick={() => setCount(count - 1)}
                            >
                                ➖ ลด
                            </button>
                            <button 
                                className="btn btn-success btn-lg" 
                                onClick={() => setCount(count + 1)}
                            >
                                ➕ เพิ่ม
                            </button>
                        </div>

                        <button 
                            className="btn btn-outline mt-4 w-full" 
                            onClick={() => setCount(0)}
                        >
                            🔄 รีเซ็ต
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CountPage;