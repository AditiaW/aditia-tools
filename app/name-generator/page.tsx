"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { fakerID_ID, fakerJA, fakerEN } from "@faker-js/faker";

// Database fantasy
const fantasyNames = {
  male: [
    "Aragorn",
    "Legolas",
    "Gandalf",
    "Frodo",
    "Samwise",
    "Peregrin",
    "Meriadoc",
    "Gimli",
    "Boromir",
    "Elrond",
    "Thranduil",
    "Eomer",
    "Faramir",
    "Beren",
    "Turin",
    "Bard",
    "Dain",
    "Glorfindel",
    "Thorin",
    "Balin",
    "Dwalin",
    "Bifur",
    "Bofur",
    "Bombur",
    "Fili",
    "Kili",
    "Ori",
    "Nori",
    "Dori",
    "Gloin",
    "Oin",
  ],
  female: [
    "Arwen",
    "Galadriel",
    "Eowyn",
    "Luthien",
    "Idril",
    "Aredhel",
    "Finduilas",
    "Nimue",
    "Morgana",
    "Guinevere",
    "Isolde",
    "Rowan",
    "Elara",
    "Lyra",
    "Aurora",
    "Luna",
    "Stella",
    "Aria",
    "Lirael",
    "Sabriel",
    "Morgaine",
    "Viviane",
    "Elaine",
    "Gwyneth",
  ],
  lastNames: [
    "Oakenshield",
    "Ironfoot",
    "Goldberry",
    "Woods",
    "Stormborn",
    "Dragonslayer",
    "Starfall",
    "Moonwhisper",
    "Shadowalker",
    "Stormbringer",
    "Frost",
    "Flameheart",
    "Silverleaf",
    "Goldhand",
    "Swiftfoot",
    "Truearrow",
    "Deepdelver",
    "Brightaxe",
  ],
};

export default function NameGenerator() {
  // Inisialisasi state dengan nilai default
  const [generatedName, setGeneratedName] = useState("");
  const [generatedNames, setGeneratedNames] = useState<string[]>([
    "Generate Name",
  ]);
  const [, setFirstName] = useState("");
  const [, setLastName] = useState("");
  const [category, setCategory] = useState("all");
  const [gender, setGender] = useState("all");
  const [count, setCount] = useState(1);
  const [copied, setCopied] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFirstNameOnly, setShowFirstNameOnly] = useState(false);

  const generateName = useCallback(() => {
    const names: string[] = [];

    if (category === "fantasy") {
      for (let i = 0; i < count; i++) {
        const firstNames =
          gender === "male"
            ? fantasyNames.male
            : gender === "female"
              ? fantasyNames.female
              : [...fantasyNames.male, ...fantasyNames.female];

        const lastNames = fantasyNames.lastNames;
        const randomFirstName =
          firstNames[Math.floor(Math.random() * firstNames.length)];
        const useLastName = Math.random() > 0.3 && !showFirstNameOnly;
        const randomLastName =
          lastNames[Math.floor(Math.random() * lastNames.length)];

        const fullName = useLastName
          ? `${randomFirstName} ${randomLastName}`
          : randomFirstName;
        names.push(fullName);
      }
    } else {
      let fakerInstance = fakerEN;
      if (category === "indonesian") fakerInstance = fakerID_ID;
      else if (category === "japanese") fakerInstance = fakerJA;
      else if (category === "all") {
        const locales = [fakerID_ID, fakerEN, fakerJA];
        fakerInstance = locales[Math.floor(Math.random() * locales.length)];
      }

      for (let i = 0; i < count; i++) {
        const firstName =
          gender === "male"
            ? fakerInstance.person.firstName("male")
            : gender === "female"
              ? fakerInstance.person.firstName("female")
              : fakerInstance.person.firstName();

        const useLastName = Math.random() > 0.2 && !showFirstNameOnly;
        const lastName = useLastName ? fakerInstance.person.lastName() : "";

        const fullName = useLastName ? `${firstName} ${lastName}` : firstName;
        names.push(fullName);
      }
    }

    setGeneratedNames(names);
    if (names.length === 1) {
      setGeneratedName(names[0]);
      const [first, ...lastParts] = names[0].split(" ");
      setFirstName(first || "");
      setLastName(lastParts.join(" ") || "");
    } else {
      setGeneratedName(names.join(", "));
      setFirstName("");
      setLastName("");
    }
    setCopied(false);
  }, [category, gender, count, showFirstNameOnly]);

  const copyToClipboard = async (text?: string) => {
    const copyText = text || generatedName;
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Gagal menyalin:", err);
    }
  };

  const toggleFavorite = (name: string) => {
    if (!name) return;
    if (favorites.includes(name)) {
      setFavorites(favorites.filter((f) => f !== name));
    } else {
      setFavorites([...favorites, name]);
    }
  };

  // Fungsi untuk reset semua favorites
  const resetFavorites = () => {
    if (favorites.length === 0) return;
    if (confirm(`Hapus semua ${favorites.length} favorites?`)) {
      setFavorites([]);
    }
  };

  // Fungsi untuk menghapus favorite tertentu
  const removeFavorite = (name: string) => {
    setFavorites(favorites.filter((f) => f !== name));
  };

  const getCategoryLabel = (cat: string) => {
    const labels: Record<string, string> = {
      indonesian: "🇮🇩 Indonesia",
      western: "🌍 Western/English",
      japanese: "🇯🇵 Jepang",
      fantasy: "🧙 Fantasy",
      all: "🎲 Random All",
    };
    return labels[cat] || cat;
  };

  const getGenderLabel = (gen: string) => {
    const labels: Record<string, string> = {
      all: "Semua",
      male: "👨 Laki-laki",
      female: "👩 Perempuan",
    };
    return labels[gen] || gen;
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-start p-4 sm:p-6 md:p-8 bg-gray-50 dark:bg-black min-h-screen">
      <div className="w-full max-w-2xl mt-4 sm:mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-6 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors text-sm sm:text-base font-medium"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Kembali ke Home
        </Link>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border border-gray-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">👤</span>
              <h1 className="text-2xl sm:text-3xl font-bold text-black dark:text-white">
                Name Generator
              </h1>
              <span className="ml-auto text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">
                v2.0
              </span>
            </div>

            {/* Name Display */}
            <div className="relative mb-6">
              <div className="bg-gray-100 dark:bg-zinc-800 rounded-xl p-3 sm:p-4 border-2 border-gray-200 dark:border-zinc-700 focus-within:border-blue-500 dark:focus-within:border-blue-400 transition-colors min-h-15">
                {generatedNames.length > 0 ? (
                  <div className="space-y-2">
                    {generatedNames.map((name, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between group"
                      >
                        <div className="text-base sm:text-lg font-semibold text-black dark:text-white flex-1 pr-2 break-all">
                          {name}
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                          {/* Tombol Favorite - Selalu terlihat di mobile */}
                          <button
                            onClick={() => toggleFavorite(name)}
                            className="p-1.5 sm:p-1 text-gray-500 hover:text-yellow-500 transition-colors active:scale-90 touch-manipulation"
                            title={
                              favorites.includes(name)
                                ? "Hapus dari favorit"
                                : "Tambahkan ke favorit"
                            }
                          >
                            {favorites.includes(name) ? (
                              <svg
                                className="w-5 h-5 sm:w-4 sm:h-4 fill-yellow-500 text-yellow-500"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ) : (
                              <svg
                                className="w-5 h-5 sm:w-4 sm:h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                />
                              </svg>
                            )}
                          </button>

                          {/* Tombol Copy - Selalu terlihat di mobile */}
                          <button
                            onClick={() => copyToClipboard(name)}
                            className="p-1.5 sm:p-1 text-gray-500 hover:text-blue-600 transition-colors active:scale-90 touch-manipulation"
                            title="Salin nama"
                          >
                            <svg
                              className="w-5 h-5 sm:w-4 sm:h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-gray-400 dark:text-gray-500 text-sm">
                    Klik Generate untuk membuat nama
                  </span>
                )}
              </div>
              {copied && (
                <div className="absolute -bottom-7 right-0 text-xs text-green-600 dark:text-green-400 font-medium">
                  ✅ Tersalin!
                </div>
              )}
            </div>

            {/* Favorite Names dengan Tombol Reset */}
            {favorites.length > 0 && (
              <div className="mb-6 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-yellow-700 dark:text-yellow-400">
                    ⭐ Favorit ({favorites.length})
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={resetFavorites}
                      className="text-xs px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 rounded-lg transition-colors"
                      title="Hapus semua favorit"
                    >
                      🗑️ Reset Semua
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {favorites.map((fav, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 rounded-lg"
                    >
                      {fav}
                      <button
                        onClick={() => removeFavorite(fav)}
                        className="hover:text-red-500 transition-colors ml-0.5"
                        title="Hapus dari favorit"
                      >
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={generateName}
              className="w-full mb-6 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold rounded-xl transition-all duration-200 text-sm sm:text-base shadow-md hover:shadow-lg"
            >
              🎲 Generate Nama
            </button>

            {/* Divider */}
            <div className="border-t border-gray-200 dark:border-zinc-800 my-6" />

            {/* Settings */}
            <div className="space-y-6">
              <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Pengaturan
              </h2>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Kategori
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {["all", "indonesian", "western", "japanese", "fantasy"].map(
                    (cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-3 py-2 text-sm rounded-lg transition-all ${
                          category === cat
                            ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md"
                            : "bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-700"
                        }`}
                      >
                        {getCategoryLabel(cat)}
                      </button>
                    ),
                  )}
                </div>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Gender
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["all", "male", "female"].map((gen) => (
                    <button
                      key={gen}
                      onClick={() => setGender(gen)}
                      className={`px-3 py-2 text-sm rounded-lg transition-all ${
                        gender === gen
                          ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md"
                          : "bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-700"
                      }`}
                    >
                      {getGenderLabel(gen)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Count */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Jumlah Nama: {count}
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={count}
                  onChange={(e) => setCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-blue-600 dark:accent-blue-500"
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span>1</span>
                  <span>20</span>
                </div>
              </div>

              {/* Options */}
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showFirstNameOnly}
                    onChange={(e) => setShowFirstNameOnly(e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Nama depan saja
                  </span>
                </label>
              </div>

              {/* Quick Generate */}
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Generate Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setCategory("indonesian");
                      setGender("all");
                      setTimeout(generateName, 100);
                    }}
                    className="px-3 py-1.5 text-xs sm:text-sm bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors border border-gray-200 dark:border-zinc-700"
                  >
                    🇮🇩 Indonesia
                  </button>
                  <button
                    onClick={() => {
                      setCategory("western");
                      setGender("all");
                      setTimeout(generateName, 100);
                    }}
                    className="px-3 py-1.5 text-xs sm:text-sm bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors border border-gray-200 dark:border-zinc-700"
                  >
                    🌍 Western
                  </button>
                  <button
                    onClick={() => {
                      setCategory("japanese");
                      setGender("all");
                      setTimeout(generateName, 100);
                    }}
                    className="px-3 py-1.5 text-xs sm:text-sm bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors border border-gray-200 dark:border-zinc-700"
                  >
                    🇯🇵 Jepang
                  </button>
                  <button
                    onClick={() => {
                      setCategory("fantasy");
                      setGender("all");
                      setTimeout(generateName, 100);
                    }}
                    className="px-3 py-1.5 text-xs sm:text-sm bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors border border-gray-200 dark:border-zinc-700"
                  >
                    🧙 Fantasy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500 dark:text-gray-500">
          <p>
            Menggunakan database Faker dengan ribuan nama dari berbagai budaya.
          </p>
        </div>
      </div>
    </main>
  );
}