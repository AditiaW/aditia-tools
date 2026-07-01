"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import html2canvas from "html2canvas";

export default function GetahKalkulator() {
  // State untuk input
  const [berat, setBerat] = useState<number>(13120);
  const [harga, setHarga] = useState<number>(21000);
  const [pajak, setPajak] = useState<number>(0.25);
  const [ongkos, setOngkos] = useState<number>(75);

  // State untuk hasil
  const [hasilA, setHasilA] = useState<number>(0);
  const [hasilB, setHasilB] = useState<number>(0);
  const [hasilC, setHasilC] = useState<number>(0);
  const [final, setFinal] = useState<number>(0);

  const [showResult, setShowResult] = useState(false);
  const strukRef = useRef<HTMLDivElement>(null);

  // Fungsi format angka ribuan dengan titik
  const fmt = (x: number): string => {
    return Math.round(x)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  // Fungsi hitung
  const hitung = () => {
    const a = berat * harga;
    const b = a * (pajak / 100);
    const c = berat * ongkos;
    const finalResult = a - b - c;

    setHasilA(a);
    setHasilB(b);
    setHasilC(c);
    setFinal(finalResult);
    setShowResult(true);
  };

  // Fungsi download struk sebagai gambar - Menggunakan html2canvas
  const downloadStruk = async () => {
    if (!strukRef.current) return;

    try {
      // Buat elemen baru untuk di-capture (hindari masalah dengan elemen yang sudah dirender)
      const strukContent = strukRef.current;

      // Siapkan canvas dengan konfigurasi yang tepat
      const canvas = await html2canvas(strukContent, {
        scale: 2,
        backgroundColor: "#ffffff",
        logging: false,
        useCORS: true,
        allowTaint: true,
        // Hindari masalah dengan fungsi color
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.querySelector(
            '[data-struk="true"]',
          ) as HTMLElement;
          if (clonedElement) {
            clonedElement.style.backgroundColor = "#ffffff";
            clonedElement.style.color = "#000000";

            // Force semua child element
            const allElements = clonedElement.querySelectorAll("*");
            allElements.forEach((el) => {
              const element = el as HTMLElement;
              // Ganti semua warna dengan hex
              if (element.style.color) {
                element.style.color = element.style.color.replace(
                  /lab\([^)]*\)/g,
                  "#000000",
                );
              }
              if (element.style.backgroundColor) {
                element.style.backgroundColor =
                  element.style.backgroundColor.replace(
                    /lab\([^)]*\)/g,
                    "#ffffff",
                  );
              }
            });
          }
        },
      });

      // Download gambar
      const link = document.createElement("a");
      link.download = `struk-getah-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (error) {
      console.error("Gagal download struk:", error);
      alert("Gagal mendownload struk. Silakan coba lagi.");
    }
  };

  // Fungsi reset
  const reset = () => {
    setBerat(13120);
    setHarga(21000);
    setPajak(0.25);
    setOngkos(75);
    setShowResult(false);
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-start p-4 sm:p-6 md:p-8 bg-gray-50 dark:bg-black min-h-screen">
      <div className="w-full max-w-2xl mt-4 sm:mt-8">
        {/* Tombol Kembali */}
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

        {/* Card Utama */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border border-gray-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🧮</span>
              <h1 className="text-2xl sm:text-3xl font-bold text-black dark:text-white">
                Getah Kalkulator
              </h1>
            </div>

            {/* Form Input */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Berat (kg)
                </label>
                <input
                  type="number"
                  value={berat}
                  onChange={(e) => setBerat(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-black dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Harga per kg (Rp)
                </label>
                <input
                  type="number"
                  value={harga}
                  onChange={(e) => setHarga(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-black dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Pajak (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={pajak}
                  onChange={(e) => setPajak(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-black dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Ongkos per kg (Rp)
                </label>
                <input
                  type="number"
                  value={ongkos}
                  onChange={(e) => setOngkos(Number(e.target.value))}
                  className="w-full px-4 py-2 bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-black dark:text-white"
                />
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={hitung}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
              >
                🧮 Hitung
              </button>
              <button
                onClick={reset}
                className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl transition-all duration-200"
              >
                🔄 Reset
              </button>
            </div>

            {/* Hasil Perhitungan */}
            {showResult && (
              <>
                {/* Divider */}
                <div className="border-t border-gray-200 dark:border-zinc-800 my-6" />

                {/* Struk */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-black dark:text-white">
                      📋 Struk Perhitungan
                    </h2>
                    <button
                      onClick={downloadStruk}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white text-sm font-semibold rounded-lg transition-colors shadow-md hover:shadow-lg flex items-center gap-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                      Download PNG
                    </button>
                  </div>

                  {/* Struk Card - dengan data-struk attribute */}
                  <div
                    ref={strukRef}
                    data-struk="true"
                    className="rounded-xl border-2 p-6 sm:p-8 font-mono"
                    style={{
                      backgroundColor: "#ffffff",
                      color: "#000000",
                      borderColor: "#e5e7eb",
                      minWidth: "300px",
                    }}
                  >
                    <div className="text-center mb-6">
                      <div
                        className="text-xl font-bold"
                        style={{ color: "#000000" }}
                      >
                        KALKULATOR
                      </div>
                      <div
                        className="text-xs mt-1"
                        style={{ color: "#6b7280" }}
                      >
                        {new Date().toLocaleString("id-ID", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                      <div
                        className="border-t my-3"
                        style={{ borderColor: "#d1d5db" }}
                      />
                    </div>

                    <div className="space-y-2 text-sm sm:text-base">
                      {/* Berat */}
                      <div className="flex justify-between items-center">
                        <span style={{ color: "#4b5563" }}>Berat</span>
                        <span
                          className="font-bold"
                          style={{ color: "#000000" }}
                        >
                          {fmt(berat)} kg
                        </span>
                      </div>

                      {/* Harga */}
                      <div
                        className="flex justify-between items-center border-b border-dashed pb-2"
                        style={{ borderColor: "#d1d5db" }}
                      >
                        <span style={{ color: "#4b5563" }}>Harga ×</span>
                        <span
                          className="font-bold"
                          style={{ color: "#000000" }}
                        >
                          Rp {fmt(harga)}
                        </span>
                      </div>

                      <div className="py-1" />

                      {/* Hasil A */}
                      <div
                        className="flex justify-between items-center font-bold"
                        style={{ color: "#2563eb" }}
                      >
                        <span></span>
                        <span>Rp {fmt(hasilA)}</span>
                      </div>

                      <div className="py-1" />

                      {/* Pajak */}
                      <div
                        className="flex justify-between items-center"
                        style={{ color: "#ea580c" }}
                      >
                        <span>Pajak ({pajak}%) =</span>
                        <span>Rp {fmt(hasilB)}</span>
                      </div>

                      {/* Ongkos */}
                      <div
                        className="flex justify-between items-center"
                        style={{ color: "#7c3aed" }}
                      >
                        <span>Ongkos ({fmt(ongkos)}/kg) =</span>
                        <span>Rp {fmt(hasilC)}</span>
                      </div>

                      {/* Garis pemisah */}
                      <div
                        className="border-t-2 my-3"
                        style={{ borderColor: "#d1d5db" }}
                      />

                      {/* Final */}
                      <div
                        className="flex justify-between items-center text-lg font-bold"
                        style={{ color: "#16a34a" }}
                      >
                        <span></span>
                        <span>Rp {fmt(final)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detail Perhitungan - FIXED for Mobile */}
                <div className="bg-gray-50 dark:bg-zinc-800/50 rounded-xl p-4 sm:p-6">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    📊 Detail Perhitungan
                  </h3>
                  <div className="space-y-3 text-sm">
                    {/* Baris 1: Berat × Harga */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-200 dark:border-zinc-700 gap-1 sm:gap-0">
                      <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                        Berat × Harga
                      </span>
                      <span className="text-black dark:text-white font-medium text-xs sm:text-sm break-all">
                        {fmt(berat)} × {fmt(harga)} = Rp {fmt(hasilA)}
                      </span>
                    </div>

                    {/* Baris 2: Pajak */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-200 dark:border-zinc-700 gap-1 sm:gap-0">
                      <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                        Pajak ({pajak}%)
                      </span>
                      <span className="text-black dark:text-white font-medium text-xs sm:text-sm break-all">
                        Rp {fmt(hasilA)} × {pajak}% = Rp {fmt(hasilB)}
                      </span>
                    </div>

                    {/* Baris 3: Ongkos */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-200 dark:border-zinc-700 gap-1 sm:gap-0">
                      <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                        Ongkos
                      </span>
                      <span className="text-black dark:text-white font-medium text-xs sm:text-sm break-all">
                        {fmt(berat)} × {fmt(ongkos)} = Rp {fmt(hasilC)}
                      </span>
                    </div>

                    {/* Baris 4: FINAL */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 pt-3 gap-2 sm:gap-0">
                      <span className="font-bold text-green-600 dark:text-green-400 text-sm sm:text-base">
                        FINAL
                      </span>
                      <span className="font-bold text-green-600 dark:text-green-400 text-sm sm:text-base break-all">
                        Rp {fmt(hasilA)} - Rp {fmt(hasilB)} - Rp {fmt(hasilC)} =
                        Rp {fmt(final)}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-xs text-gray-500 dark:text-gray-500">
          <p>
            Kalkulator dengan perhitungan otomatis. Semua perhitungan dilakukan
            di lokal perangkat Anda.
          </p>
        </div>
      </div>
    </main>
  );
}
