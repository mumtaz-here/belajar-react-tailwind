import BlogCard from "./components/BlogCard";

const posts = [
  {
    title: "Pemula IT Jangan Lewatkan 5 Hal Ini!",
    author: "Mumtaz M",
    description: "Belajar HTML, CSS, atau Git itu penting, tapi ada hal kecil yang sering terlupa dan bisa bikin kamu stuck saat belajar. Dengan memahami hal-hal sederhana ini kamu akan menghemat waktu dan menghindari kebingungan.",
    date: "26 September 2025 21:00",
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Cara Memulai Belajar React dengan Mudah",
    author: "Mas Faqih",
    description: "React adalah library JavaScript yang populer untuk membuat UI. Kamu bisa mulai dengan memahami komponen, props, dan state.",
    date: "25 September 2025 19:30",
    thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Tambahkan wrapper yang memusatkan konten */}
      <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <BlogCard
            key={index}
            title={post.title}
            author={post.author}
            description={post.description}
            date={post.date}
            thumbnail={post.thumbnail}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
