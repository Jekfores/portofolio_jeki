"use client";
import { useState, useEffect } from "react";
import { about, getLatestAbout } from "../action/about";

interface FormDataState {
  text1: string;
  text2: string;
  lokasi: string;
  email: string;
  kotak1_1: string;
  kotak1_2: string;
  kotak2_1: string;
  kotak2_2: string;
  kotak3_1: string;
  kotak3_2: string;
  kotak4_1: string;
  kotak4_2: string;
}

interface AboutResponse {
  status: string;
  text1: string;
  text2: string;
  lokasi: string;
  email: string;
  kotak1_1: string;
  kotak1_2: string;
  kotak2_1: string;
  kotak2_2: string;
  kotak3_1: string;
  kotak3_2: string;
  kotak4_1: string;
  kotak4_2: string;
}

export default function About() {
  const [formData, setFormData] = useState<FormDataState>({
    text1: "",
    text2: "",
    lokasi: "",
    email: "",
    kotak1_1: "",
    kotak1_2: "",
    kotak2_1: "",
    kotak2_2: "",
    kotak3_1: "",
    kotak3_2: "",
    kotak4_1: "",
    kotak4_2: "",
  });
  const [result, setResult] = useState<AboutResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load initial data from getLatestAbout
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        setError(null);
        const latestAbout = await getLatestAbout();
        if (latestAbout) {
          setFormData({
            text1:
              latestAbout.text1 ||
              "Saya adalah seorang fullstack developer dengan pengalaman lebih dari 5 tahun dalam membangun aplikasi web yang efisien dan user-friendly.",
            text2:
              latestAbout.text2 ||
              "Dengan keahlian di frontend dan backend development, saya mampu menangani proyek dari konsep hingga deployment. Saya selalu mengikuti perkembangan teknologi terbaru dan menerapkan best practices dalam setiap proyek.",
            lokasi: latestAbout.lokasi || "Indonesia",
            email: latestAbout.email || "zakidzulhannan234@gmail.com",
            kotak1_1: latestAbout.kotak1_1 || "Frontend",
            kotak1_2:
              latestAbout.kotak1_2 || "UI/UX yang responsif dan interaktif",
            kotak2_1: latestAbout.kotak2_1 || "Backend",
            kotak2_2: latestAbout.kotak2_2 || "API yang robust dan scalable",
            kotak3_1: latestAbout.kotak3_1 || "Database",
            kotak3_2: latestAbout.kotak3_2 || "Desain dan optimasi database",
            kotak4_1: latestAbout.kotak4_1 || "Deployment",
            kotak4_2: latestAbout.kotak4_2 || "Cloud hosting dan DevOps",
          });
        } else {
          setFormData({
            text1:
              "Saya adalah seorang fullstack developer dengan pengalaman lebih dari 5 tahun dalam membangun aplikasi web yang efisien dan user-friendly.",
            text2:
              "Dengan keahlian di frontend dan backend development, saya mampu menangani proyek dari konsep hingga deployment. Saya selalu mengikuti perkembangan teknologi terbaru dan menerapkan best practices dalam setiap proyek.",
            lokasi: "Indonesia",
            email: "zakidzulhannan234@gmail.com",
            kotak1_1: "Frontend",
            kotak1_2: "UI/UX yang responsif dan interaktif",
            kotak2_1: "Backend",
            kotak2_2: "API yang robust dan scalable",
            kotak3_1: "Database",
            kotak3_2: "Desain dan optimasi database",
            kotak4_1: "Deployment",
            kotak4_2: "Cloud hosting dan DevOps",
          });
        }
      } catch (err: any) {
        console.error("Error loading initial data:", err);
        setError("Failed to load initial data. Using default values.");
        setFormData({
          text1:
            "Saya adalah seorang fullstack developer dengan pengalaman lebih dari 5 tahun dalam membangun aplikasi web yang efisien dan user-friendly.",
          text2:
            "Dengan keahlian di frontend dan backend development, saya mampu menangani proyek dari konsep hingga deployment. Saya selalu mengikuti perkembangan teknologi terbaru dan menerapkan best practices dalam setiap proyek.",
          lokasi: "Indonesia",
          email: "zakidzulhannan234@gmail.com",
          kotak1_1: "Frontend",
          kotak1_2: "UI/UX yang responsif dan interaktif",
          kotak2_1: "Backend",
          kotak2_2: "API yang robust dan scalable",
          kotak3_1: "Database",
          kotak3_2: "Desain dan optimasi database",
          kotak4_1: "Deployment",
          kotak4_2: "Cloud hosting dan DevOps",
        });
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updatedData = { ...prev, [name]: value };
      localStorage.setItem("aboutFormData", JSON.stringify(updatedData));
      return updatedData;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = new FormData();
    Object.entries(formData).forEach(([key, value]) => form.append(key, value));

    try {
      setLoading(true);
      setError(null);
      const response = await about(form);
      setResult(response);
    } catch (err: any) {
      setError(err.message || "An error occurred during submission");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-950 to-purple-950 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <svg
            className="animate-spin h-8 w-8 text-cyan-400"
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
          <span className="text-white text-lg">Loading...</span>
        </div>
      </div>
    );
  }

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
      <div className="max-w-4xl w-full bg-indigo-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent mb-8 animate-slide-up">
          Edit About Section
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="animate-slide-up">
                <label htmlFor="text1" className="block text-sm font-medium text-indigo-200 mb-2">
                  About Text 1
                </label>
                <textarea
                  name="text1"
                  value={formData.text1}
                  onChange={handleChange}
                  placeholder="About Text 1"
                  className="w-full p-3 rounded-lg bg-indigo-800/50 border border-indigo-600 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                  rows={4}
                />
              </div>
              <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
                <label htmlFor="text2" className="block text-sm font-medium text-indigo-200 mb-2">
                  About Text 2
                </label>
                <textarea
                  name="text2"
                  value={formData.text2}
                  onChange={handleChange}
                  placeholder="About Text 2"
                  className="w-full p-3 rounded-lg bg-indigo-800/50 border border-indigo-600 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                  rows={4}
                />
              </div>
              <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <label htmlFor="lokasi" className="block text-sm font-medium text-indigo-200 mb-2">
                  Lokasi
                </label>
                <input
                  type="text"
                  name="lokasi"
                  value={formData.lokasi}
                  onChange={handleChange}
                  placeholder="Lokasi"
                  className="w-full p-3 rounded-lg bg-indigo-800/50 border border-indigo-600 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                />
              </div>
              <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
                <label htmlFor="email" className="block text-sm font-medium text-indigo-200 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full p-3 rounded-lg bg-indigo-800/50 border border-indigo-600 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name1: "kotak1_1", name2: "kotak1_2", label1: "Skill 1 Title", label2: "Skill 1 Description", delay: "0.4s" },
                { name1: "kotak2_1", name2: "kotak2_2", label1: "Skill 2 Title", label2: "Skill 2 Description", delay: "0.5s" },
                { name1: "kotak3_1", name2: "kotak3_2", label1: "Skill 3 Title", label2: "Skill 3 Description", delay: "0.6s" },
                { name1: "kotak4_1", name2: "kotak4_2", label1: "Skill 4 Title", label2: "Skill 4 Description", delay: "0.7s" },
              ].map((field, index) => (
                <div key={index} className="space-y-4 animate-slide-up" style={{ animationDelay: field.delay }}>
                  <div>
                    <label htmlFor={field.name1} className="block text-sm font-medium text-indigo-200 mb-2">
                      {field.label1}
                    </label>
                    <input
                      type="text"
                      name={field.name1}
                      value={formData[field.name1 as keyof FormDataState]}
                      onChange={handleChange}
                      placeholder={field.label1}
                      className="w-full p-3 rounded-lg bg-indigo-800/50 border border-indigo-600 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor={field.name2} className="block text-sm font-medium text-indigo-200 mb-2">
                      {field.label2}
                    </label>
                    <input
                      type="text"
                      name={field.name2}
                      value={formData[field.name2 as keyof FormDataState]}
                      onChange={handleChange}
                      placeholder={field.label2}
                      className="w-full p-3 rounded-lg bg-indigo-800/50 border border-indigo-600 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-600 hover:to-pink-600 rounded-lg font-semibold text-white shadow-lg transition-all duration-300 disabled:bg-indigo-600 disabled:cursor-not-allowed animate-slide-up"
            style={{ animationDelay: "0.8s" }}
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
                Submitting...
              </span>
            ) : (
              "Submit"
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
        {result && (
          <div className="mt-8 bg-indigo-900/50 rounded-2xl p-6 animate-slide-up">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">Submission Result</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-indigo-200"><span className="font-semibold">Text 1:</span> {result.text1}</p>
                <p className="text-indigo-200"><span className="font-semibold">Text 2:</span> {result.text2}</p>
                <p className="text-indigo-200"><span className="font-semibold">Lokasi:</span> {result.lokasi}</p>
                <p className="text-indigo-200"><span className="font-semibold">Email:</span> {result.email}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <p className="text-indigo-200"><span className="font-semibold">Skill 1 Title:</span> {result.kotak1_1}</p>
                <p className="text-indigo-200"><span className="font-semibold">Skill 1 Desc:</span> {result.kotak1_2}</p>
                <p className="text-indigo-200"><span className="font-semibold">Skill 2 Title:</span> {result.kotak2_1}</p>
                <p className="text-indigo-200"><span className="font-semibold">Skill 2 Desc:</span> {result.kotak2_2}</p>
                <p className="text-indigo-200"><span className="font-semibold">Skill 3 Title:</span> {result.kotak3_1}</p>
                <p className="text-indigo-200"><span className="font-semibold">Skill 3 Desc:</span> {result.kotak3_2}</p>
                <p className="text-indigo-200"><span className="font-semibold">Skill 4 Title:</span> {result.kotak4_1}</p>
                <p className="text-indigo-200"><span className="font-semibold">Skill 4 Desc:</span> {result.kotak4_2}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}