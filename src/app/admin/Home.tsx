"use client";
import { useState, useEffect } from "react";
import { uploadFile, getLatestImage } from "../action/foto";

interface UploadResult {
  foto: string;
  judul: string;
  sub_judul: string;
}

function Home() {
  const [hasil, setHasil] = useState<UploadResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch the latest data from tb_home
  const fetchLatestData = async () => {
    try {
      setError(null);
      const data = await getLatestImage();
      if (data) {
        setHasil({
          foto: data.foto,
          judul: data.judul || "",
          sub_judul: data.sub_judul || "",
        });
      } else {
        setHasil(null);
      }
    } catch (error: any) {
      setError(error.message || "Failed to fetch latest data");
    }
  };

  // Fetch data on mount and listen for new uploads
  useEffect(() => {
    fetchLatestData();
    window.addEventListener("imageUploaded", fetchLatestData);
    return () => window.removeEventListener("imageUploaded", fetchLatestData);
  }, []);

  const handleSubmit = async (form: FormData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await uploadFile(form);
      setHasil({
        foto: response.foto,
        judul: response.judul || "",
        sub_judul: response.sub_judul || "",
      });
      window.dispatchEvent(new Event("imageUploaded"));
    } catch (error: any) {
      setError(error.message || "An error occurred during upload");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 to-purple-950 text-white flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
        body {
          font-family: 'Inter', sans-serif;
        }
        .animate-slide-up {
          opacity: 0;
          transform: translateY(20px);
          animation: slide-up 0.5s ease-out forwards;
        }
        @keyframes slide-up {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <div className="max-w-2xl w-full bg-indigo-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent mb-8 animate-slide-up">
          Upload Foto
        </h1>
        <form
          className="flex flex-col space-y-6 w-full max-w-md mx-auto"
          action={handleSubmit}
        >
          <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <label htmlFor="judul" className="block text-sm font-medium text-indigo-200 mb-2">
              Judul
            </label>
            <input
              type="text"
              id="judul"
              name="judul"
              placeholder="Judul Gambar"
              className="w-full px-4 py-2 rounded-lg bg-indigo-800/50 border border-indigo-600 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
            />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <label htmlFor="sub_judul" className="block text-sm font-medium text-indigo-200 mb-2">
              Sub Judul
            </label>
            <input
              type="text"
              id="sub_judul"
              name="sub_judul"
              placeholder="Sub Judul Gambar"
              className="w-full px-4 py-2 rounded-lg bg-indigo-800/50 border border-indigo-600 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
            />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <label htmlFor="foto" className="block text-sm font-medium text-indigo-200 mb-2">
              Pilih Foto
            </label>
            <input
              type="file"
              id="foto"
              name="foto"
              accept="image/*"
              required
              className="w-full px-4 py-2 rounded-lg bg-indigo-800/50 border border-indigo-600 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-cyan-600 file:text-white file:hover:bg-cyan-700 transition-all duration-300"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-600 hover:to-pink-600 rounded-lg font-semibold text-white shadow-lg transition-all duration-300 disabled:bg-indigo-600 disabled:cursor-not-allowed animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin h-5 w-5 mr-2 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  ></path>
                </svg>
                Uploading...
              </span>
            ) : (
              "Upload"
            )}
          </button>
        </form>
        {error && (
          <div
            className="text-red-400 text-center mt-6 bg-red-900/30 rounded-lg p-4 animate-slide-up"
            role="alert"
          >
            {error}
          </div>
        )}
        {hasil && (
          <div className="mt-8 bg-indigo-900/50 rounded-2xl p-6 animate-slide-up">
            <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Data Terbaru</h2>
            <p className="text-lg text-indigo-200">Judul: {hasil.judul || "Tidak ada judul"}</p>
            <p className="text-lg text-indigo-200 mb-4">
              Sub Judul: {hasil.sub_judul || "Tidak ada sub judul"}
            </p>
            <div className="relative w-full max-w-md mx-auto group">
              <img
                src={hasil.foto}
                alt="Uploaded image"
                className="w-full rounded-lg shadow-lg transform group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;