"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { logout } from "@/app/action/auth";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={isLoading}
      className="relative flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-600 hover:to-pink-600 text-white font-medium rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 disabled:bg-indigo-600 disabled:cursor-not-allowed group"
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        button {
          font-family: 'Poppins', sans-serif;
        }
        .glow-effect {
          position: absolute;
          inset: 0;
          border-radius: 8px;
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.5), 0 0 25px rgba(236, 72, 153, 0.3);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        button:hover .glow-effect {
          opacity: 1;
        }
      `}</style>
      <span className="glow-effect" />
      {isLoading ? (
        <span className="flex items-center space-x-2">
          <svg
            className="animate-spin h-5 w-5 text-white"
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
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span>Logging Out...</span>
        </span>
      ) : (
        <span className="flex items-center space-x-2">
          <LogOut className="w-5 h-5 group-hover:animate-pulse" />
          <span>Log Out</span>
        </span>
      )}
    </button>
  );
}