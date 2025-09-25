export default function Button({ text, icon, iconPosition = "left", onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2 rounded-full bg-blue-600 text-white 
                 hover:bg-blue-700 active:scale-95 transition-all duration-150 
                 inline-flex items-center gap-2"
    >
      {/* Icon di kiri */}
      {icon && iconPosition === "left" && (
        <img src={icon} alt="icon" className="w-4 h-4" />
      )}

      {/* Teks tombol */}
      <span>{text}</span>

      {/* Icon di kanan */}
      {icon && iconPosition === "right" && (
        <img src={icon} alt="icon" className="w-4 h-4" />
      )}
    </button>
  );
}