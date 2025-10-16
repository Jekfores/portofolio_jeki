"use client";

import { useState, useEffect } from "react";
import { updateContact, getLatestContact } from "@/app/action/Contact";
import { Mail, Phone, MapPin } from "lucide-react";

function ContactAdmin() {
  const [formData, setFormData] = useState({
    email: "",
    nomor: "",
    lokasi: "",
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getLatestContact();
        if (data) {
          setFormData({
            email: data.email || "",
            nomor: data.nomor || "",
            lokasi: data.lokasi || "",
          });
        }
      } catch (err: any) {
        setError(err.message || "Failed to load contact data");
      } finally {
        setInitialLoading(false);
      }
    };
    fetchData();
  }, []);

  // Handle perubahan input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle submit form
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const submitForm = new FormData();
    submitForm.append("email", formData.email);
    submitForm.append("nomor", formData.nomor);
    submitForm.append("lokasi", formData.lokasi);

    try {
      const response = await updateContact(submitForm);
      if (response.status === "success") {
        setSuccess("Data contact berhasil disimpan");
      }
    } catch (err: any) {
      setError(err.message || "Gagal menyimpan data");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-950 to-blue-950 flex items-center justify-center">
        <div className="flex items-center space-x-3">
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
          <span className="text-white text-lg font-semibold">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 to-blue-950 text-white flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        body {
          font-family: 'Poppins', sans-serif;
        }
        .animate-slide-up {
          opacity: 0;
          transform: translateY(20px);
          animation: slide-up 0.6s ease-out forwards;
        }
        @keyframes slide-up {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .contact-card {
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 2rem;
          background: rgba(30, 41, 59, 0.3);
          backdrop-filter: blur(10px);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .contact-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }
      `}</style>
      <div className="max-w-lg w-full contact-card animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent mb-8">
          Update Contact Details
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center space-x-3 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <Mail className="w-5 h-5 text-cyan-400" />
            <div className="w-full">
              <label htmlFor="email" className="block text-sm font-medium text-indigo-100 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter contact email"
                className="w-full p-3 rounded-lg bg-indigo-800/40 border border-indigo-700 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                required
              />
            </div>
          </div>
          <div className="flex items-center space-x-3 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Phone className="w-5 h-5 text-cyan-400" />
            <div className="w-full">
              <label htmlFor="nomor" className="block text-sm font-medium text-indigo-100 mb-2">
                Phone Number
              </label>
              <input
                type="text"
                id="nomor"
                name="nomor"
                value={formData.nomor}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full p-3 rounded-lg bg-indigo-800/40 border border-indigo-700 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                required
              />
            </div>
          </div>
          <div className="flex items-center space-x-3 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <MapPin className="w-5 h-5 text-cyan-400" />
            <div className="w-full">
              <label htmlFor="lokasi" className="block text-sm font-medium text-indigo-100 mb-2">
                Location
              </label>
              <input
                type="text"
                id="lokasi"
                name="lokasi"
                value={formData.lokasi}
                onChange={handleChange}
                placeholder="Enter location"
                className="w-full p-3 rounded-lg bg-indigo-800/40 border border-indigo-700 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                required
              />
            </div>
          </div>
          <div className="flex justify-center animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-600 hover:to-pink-600 rounded-lg font-semibold text-white shadow-lg transition-all duration-300 disabled:bg-indigo-600 disabled:cursor-not-allowed"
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
                  Saving...
                </span>
              ) : (
                "Simpan Perubahan"
              )}
            </button>
          </div>
        </form>
        {error && (
          <div
            className="text-red-400 text-center mt-6 bg-red-900/30 rounded-lg p-4 animate-slide-up"
            role="alert"
            style={{ animationDelay: "0.5s" }}
          >
            {error}
          </div>
        )}
        {success && (
          <div
            className="text-green-400 text-center mt-6 bg-green-900/30 rounded-lg p-4 animate-slide-up"
            role="alert"
            style={{ animationDelay: "0.5s" }}
          >
            {success}
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactAdmin;