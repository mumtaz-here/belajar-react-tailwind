// Button.jsx

import React from "react";

/*
Komponen Button yang fleksibel karena bisa custom dan
dipakai ulang di banyak tempat dapat digunakan ketika
butuh tombol yang tampilannya konsisten.
*/

export default function Button({
    text, icon, iconPosition = "left"
}) {
    return (
        <button
        className="flex items-center gap-2 px-4 py-2
        bg-blue-500 text-white rounded-md hover:bg-blue-600
        active:scale-95 transition-all duration-150"
        >
            {icon && iconPosition === "left" && <span>{icon}</span>}
            <span>{text}</span>
            {icon && iconPosition === "right" && <span>{icon}</span>}
        </button>
    );
}