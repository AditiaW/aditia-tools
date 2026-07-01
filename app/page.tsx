import Link from "next/link";

export default function Home() {
  const tools = [
    {
      id: 1,
      name: "Password Generator",
      description: "Buat password kuat dan aman",
      path: "/password-generator",
      icon: "🔐",
    },
    {
      id: 2,
      name: "Name Generator",
      description: "Hasilkan nama unik dan kreatif",
      path: "/name-generator",
      icon: "👤",
    },
    {
      id: 3,
      name: "Getah Kalkulator",
      description: "Hitung getah dengan cepat",
      path: "/getah-kalkulator",
      icon: "🧮",
    },
  ];

  return (
    <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white mb-3 sm:mb-4">
            🛠️ Tool Hub
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
            Pilih tool yang Anda butuhkan
          </p>
        </div>

        {/* Grid Tombol */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.path}
              className="group block p-6 sm:p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-blue-500 dark:hover:border-blue-400"
            >
              <div className="flex flex-col items-center text-center">
                {/* Icon */}
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  {tool.icon}
                </div>
                
                {/* Nama Tool */}
                <h2 className="text-lg sm:text-xl font-semibold text-black dark:text-white mb-2">
                  {tool.name}
                </h2>
                
                {/* Deskripsi */}
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                  {tool.description}
                </p>
                
                {/* Arrow Indicator */}
                <div className="mt-4 text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Klik untuk buka →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}