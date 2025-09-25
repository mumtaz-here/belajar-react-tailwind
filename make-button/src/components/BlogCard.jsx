export default function BlogCard() {
  return (
    <div className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden">
      <img
        className="w-full h-48 object-cover"
        src="https://via.placeholder.com/350x200"
        alt="Thumbnail"
      />
      <div className="p-4">
        <p className="text-sm text-gray-500 mb-2">Mumtaz M · 5 min read</p>
        <h2 className="text-lg font-bold mb-2 line-clamp-2">
          Pemula IT Jangan Lewatkan 5 Hal Ini!
        </h2>
        <p className="text-sm text-gray-700 mb-4 line-clamp-3">
          Belajar HTML, CSS, atau Git itu penting, tapi ada hal kecil yang sering terlupa dan bisa bikin kamu stuck.
        </p>
        <button className="px-4 py-2 text-sm text-white bg-blue-500 rounded-lg hover:bg-blue-600">
          Read more..
        </button>
      </div>
    </div>
  );
}