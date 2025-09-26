export default function BlogCard({ title, author, description, date, thumbnail }) {
  return (
    <div className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
      <img
        className="w-full h-48 object-cover"
        src={thumbnail}
        alt={title}
      />
      {/* Bagian konten fleksibel */}
      <div className="p-4 flex flex-col flex-grow">
        <p className="text-sm text-gray-500 mb-2">
          {author} · {date}
        </p>
        <h2 className="text-lg font-bold mb-2 line-clamp-1">{title}</h2>
        <p className="text-sm text-gray-700 mb-4 line-clamp-3">{description}</p>

        {/* Spacer untuk dorong tombol ke bawah */}
        <div className="mt-auto flex justify-end">
          <button className="px-4 py-2 text-sm text-white bg-blue-500 rounded-lg hover:bg-blue-600">
            Read more..
          </button>
        </div>
      </div>
    </div>
  );
}
