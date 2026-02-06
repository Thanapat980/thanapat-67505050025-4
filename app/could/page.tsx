"use client";

import { useState } from "react";

function HidePage() {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div className="p-8">
            <button
                onClick={() => setIsVisible(!isVisible)}
                className="btn btn-primary"
            >
                {isVisible ? "ซ่อนข้อความ" : "แสดงข้อความ"}
            </button>

            {isVisible && <p className="mt-4">ยินดีต้อนรับ!</p>}
        </div>
    );
}

export default HidePage;