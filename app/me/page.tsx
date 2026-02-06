function MePage() {
    return(
        <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-12">
                <h1 className="text-5xl font-bold text-center">👤 เกี่ยวกับฉัน</h1>
            </div>

            <div className="max-w-2xl mx-auto px-4 py-12">
                <div className="card bg-white shadow-xl">
                    <div className="card-body">
                        <div className="text-center mb-8">
                            <div className="avatar placeholder mb-4 flex justify-center">
                                <div className="bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-full w-32">
                                    <span className="text-5xl">😊</span>
                                </div>
                            </div>
                            <h1 className="text-3xl font-bold text-gray-800">ผู้เรียน React</h1>
                            <p className="text-gray-600 mt-2">นักเรียน React Beginner</p>
                        </div>

                        <div className="divider"></div>
                        
                        <div className="space-y-4">
                            <div>
                                <h2 className="text-xl font-bold text-purple-600 mb-2">📍 ที่อยู่</h2>
                                <p className="text-gray-700">ประเทศไทย</p>
                            </div>
                            
                            <div>
                                <h2 className="text-xl font-bold text-purple-600 mb-2">🎯 เป้าหมาย</h2>
                                <p className="text-gray-700">เรียนรู้ React และการใช้ State เพื่อสร้างเว็บแอปพลิเคชันที่มีปฏิสัมพันธ์</p>
                            </div>
                            
                            <div>
                                <h2 className="text-xl font-bold text-purple-600 mb-2">💻 ทักษะ</h2>
                                <div className="flex flex-wrap gap-2">
                                    <span className="badge badge-primary">React</span>
                                    <span className="badge badge-primary">JavaScript</span>
                                    <span className="badge badge-primary">Tailwind CSS</span>
                                    <span className="badge badge-success">Next.js</span>
                                </div>
                            </div>
                        </div>

                        <div className="card-actions justify-center mt-8">
                            <a href="/" className="btn btn-primary">
                                ← กลับไปหน้าแรก
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default MePage;