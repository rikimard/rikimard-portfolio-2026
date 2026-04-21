import { motion } from 'motion/react';

const BOOKS = [
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    genre: "Design / Psychology",
    image: "https://pictures.abebooks.com/isbn/9780262640374-uk.jpg"
  },
  {
    title: "Don't Make Me Think",
    author: "Steve Krug",
    genre: "UX / Usability",
    image: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1711564661i/18197267.jpg"
  },
  {
    title: "Mendesain Mobile UX dalam Sehari",
    author: "Borrys Hasian",
    genre: "UX design",
    image: "https://imgv2-2-f.scribdassets.com/img/document/431043497/original/31b958e026/1?v=1"
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Help / Productivity",
    image: "https://upload.wikimedia.org/wikipedia/en/2/28/Atomic_Habits_book_cover.jpg"
  },
  {
    title: "Hooked",
    author: "Nir Eyal",
    genre: "Product / Psychology",
    image: "https://m.media-amazon.com/images/I/719fyFgdNJL._SL1500_.jpg"
  },
  {
    title: "Make time",
    author: "Jake Knapp",
    genre: "Productivity",
    image: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1524067121i/37880811.jpg"
  },
  {
    title: "Sprint",
    author: "Jake Knapp",
    genre: "Design / Business",
    image: "https://m.media-amazon.com/images/I/71y2wZgkJ6L._SY522_.jpg"
  },
  {
    title: "Simple Life",
    author: "Desi Anwar",
    genre: "Self-help",
    image: "https://s3-ap-southeast-1.amazonaws.com/ebook-previews/20559/64022/1.jpg"
  },
  {
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    genre: "Novel",
    image: "https://upload.wikimedia.org/wikipedia/en/0/05/Littleprince.JPG"
  },
  {
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    genre: "Self-help",
    image: "https://image.gramedia.net/rs:fit:0:0/plain/https://cdn.gramedia.com/uploads/products/acnf-3-05-.jpg"
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genre: "Finance",
    image: "https://m.media-amazon.com/images/I/41ZwxsiQBjL._SY445_SX342_QL70_FMwebp_.jpg"
  },
  {
    title: "Purpose",
    author: "Alamanda Santika Santoso",
    genre: "Self-help & Career",
    image: "https://static.mizanstore.com/d/img/book/cover/bi-078-purpose_living_in_the_process-.jpg"
  }
];

export default function Reads() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-start px-8 md:px-16 pt-32 pb-24 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl"
      >
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-7xl font-display font-bold mb-6 tracking-tighter">
            My <span className="text-white/20">Reads</span>
          </h2>
          <p className="text-white/30 text-base leading-relaxed tracking-wide">
            A collection of books that have shaped my perspective on design, psychology, and product strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {BOOKS.map((book, index) => (
            <motion.div
              key={book.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 bg-white/[0.02] border border-white/5 flex flex-col gap-6 hover:bg-white/[0.04] transition-all duration-500"
            >
              <div className="aspect-[2/3] overflow-hidden bg-white/5 border border-white/5 relative">
                <img 
                  src={book.image} 
                  alt={book.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="flex flex-col gap-2">
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 font-bold">
                  {book.genre}
                </span>
                <h3 className="text-lg font-display font-bold tracking-tight group-hover:text-white transition-colors leading-tight">
                  {book.title}
                </h3>
                <p className="text-sm text-white/40 font-light">
                  {book.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
