'use client';

import { useState } from 'react';

function FormPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // ここでフォームデータを処理
        console.log('Email:', email);
        console.log('Password:', password);
        alert('ลงทะเบียนสำเร็จ!');
    };

    return (
        <div className="bg-amber-600 min-h-screen flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
                <div>
                    <h1 className="text-3xl text-center mb-4">ลงทะเบียนเข้าสู่ระบบ</h1>
                    <p className="text-center mb-6">กรุณากรอกข้อมูลของคุณ</p>
                </div>
                <form onSubmit={handleSubmit} className="text-center">
                    <div className="mb-4">
                        <h2 className="text-lg mb-2">กรุณาระบุ Email</h2>
                        <input
                            type="email"
                            placeholder="กรุณาป้อนอีเมล"
                            className="input input-bordered w-full"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <h2 className="text-lg mb-2">กรุณาระบุรหัสผ่าน</h2>
                        <input
                            type="password"
                            placeholder="กรุณาป้อนรหัสผ่าน"
                            className="input input-bordered w-full"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <br />
                    <button type="submit" className="btn btn-primary w-full">ลงทะเบียน</button>
                </form>
            </div>
        </div>
    );
}

export default FormPage;