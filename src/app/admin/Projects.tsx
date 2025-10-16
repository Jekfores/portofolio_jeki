"use client";
import { useState, useEffect } from "react";
import { projects, getLatestProjects } from "../action/Projects";
import { FileImage, Text, Code } from "lucide-react";

interface ProjectData {
  gambar: string;
  judul: string;
  sub_judul: string;
  bahasa: string;
}

interface ProjectsResult {
  project1: ProjectData | null;
  project2: ProjectData | null;
  project3: ProjectData | null;
}

function Home() {
  const [hasil, setHasil] = useState<ProjectsResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<{ [key: number]: boolean }>({
    1: true,
    2: true,
    3: true,
  });

  // Fetch the latest data from tb_proyek1, tb_proyek2, tb_proyek3
  const fetchLatestData = async () => {
    try {
      setError(null);
      const data = await getLatestProjects();
      setHasil(data);
    } catch (error: any) {
      setError(error.message || "Failed to fetch latest projects data");
    }
  };

  // Fetch data on mount and listen for new uploads
  useEffect(() => {
    fetchLatestData();
    window.addEventListener("projectsUploaded", fetchLatestData);
    return () => window.removeEventListener("projectsUploaded", fetchLatestData);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      setLoading(true);
      setError(null);
      const response = await projects(form);
      setHasil({
        project1: response.project1,
        project2: response.project2,
        project3: response.project3,
      });
      window.dispatchEvent(new Event("projectsUploaded"));
    } catch (error: any) {
      setError(error.message || "An error occurred during upload");
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id: number) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (loading && !hasil) {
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
        .project-card {
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
          background: rgba(30, 41, 59, 0.3);
          backdrop-filter: blur(10px);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }
        .toggle-icon {
          transition: transform 0.3s ease;
        }
        .toggle-icon.open {
          transform: rotate(180deg);
        }
      `}</style>
      <div className="max-w-5xl w-full bg-indigo-900/30 backdrop-blur-lg rounded-2xl shadow-xl p-6 sm:p-8 lg:p-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent mb-8 animate-slide-up">
          Upload Projects
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {[
            { id: 1, prefix: "1", delay: "0.1s" },
            { id: 2, prefix: "2", delay: "0.2s" },
            { id: 3, prefix: "3", delay: "0.3s" },
          ].map((project) => (
            <div key={project.id} className="project-card animate-slide-up" style={{ animationDelay: project.delay }}>
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => toggleExpand(project.id)}
              >
                <h2 className="text-xl font-semibold text-indigo-100">Project {project.id}</h2>
                <svg
                  className={`w-6 h-6 text-indigo-100 toggle-icon ${expanded[project.id] ? "open" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              {expanded[project.id] && (
                <div className="space-y-4 mt-4">
                  <div className="flex items-center space-x-2">
                    <Text className="w-5 h-5 text-cyan-400" />
                    <div className="w-full">
                      <label
                        htmlFor={`judul${project.prefix}`}
                        className="block text-sm font-medium text-indigo-100 mb-2"
                      >
                        Title
                      </label>
                      <input
                        type="text"
                        id={`judul${project.prefix}`}
                        name={`judul${project.prefix}`}
                        placeholder={`Project ${project.id} Title`}
                        className="w-full p-3 rounded-lg bg-indigo-800/40 border border-indigo-700 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Text className="w-5 h-5 text-cyan-400" />
                    <div className="w-full">
                      <label
                        htmlFor={`sub_judul${project.prefix}`}
                        className="block text-sm font-medium text-indigo-100 mb-2"
                      >
                        Description
                      </label>
                      <input
                        type="text"
                        id={`sub_judul${project.prefix}`}
                        name={`sub_judul${project.prefix}`}
                        placeholder={`Project ${project.id} Description`}
                        className="w-full p-3 rounded-lg bg-indigo-800/40 border border-indigo-700 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Code className="w-5 h-5 text-cyan-400" />
                    <div className="w-full">
                      <label
                        htmlFor={`bahasa${project.prefix}`}
                        className="block text-sm font-medium text-indigo-100 mb-2"
                      >
                        Technologies
                      </label>
                      <input
                        type="text"
                        id={`bahasa${project.prefix}`}
                        name={`bahasa${project.prefix}`}
                        placeholder={`Project ${project.id} Technologies (comma-separated)`}
                        className="w-full p-3 rounded-lg bg-indigo-800/40 border border-indigo-700 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileImage className="w-5 h-5 text-cyan-400" />
                    <div className="w-full">
                      <label
                        htmlFor={`gambar${project.prefix}`}
                        className="block text-sm font-medium text-indigo-100 mb-2"
                      >
                        Select Image
                      </label>
                      <input
                        type="file"
                        id={`gambar${project.prefix}`}
                        name={`gambar${project.prefix}`}
                        accept="image/*"
                        className="w-full p-2 rounded-lg bg-indigo-800/40 border border-indigo-700 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-cyan-600 file:text-white file:hover:bg-cyan-700 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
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
                  Uploading...
                </span>
              ) : (
                "Upload Projects"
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
        {hasil && (
          <div className="mt-8 space-y-6">
            <h2 className="text-2xl font-semibold text-center text-indigo-100 animate-slide-up" style={{ animationDelay: "0.6s" }}>
              Latest Projects
            </h2>
            {[
              { project: hasil.project1, id: 1, delay: "0.7s" },
              { project: hasil.project2, id: 2, delay: "0.8s" },
              { project: hasil.project3, id: 3, delay: "0.9s" },
            ].map(
              ({ project, id, delay }) =>
                project && (
                  <div
                    key={id}
                    className="project-card animate-slide-up"
                    style={{ animationDelay: delay }}
                  >
                    <h3 className="text-xl font-semibold text-indigo-100 mb-3">Project {id}</h3>
                    <div className="space-y-2">
                      <p className="text-indigo-200">
                        <span className="font-semibold">Title:</span>{" "}
                        {project.judul || "No title"}
                      </p>
                      <p className="text-indigo-200">
                        <span className="font-semibold">Description:</span>{" "}
                        {project.sub_judul || "No description"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.bahasa.split(",").map(
                          (tech, idx) =>
                            tech.trim() && (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-indigo-800/20 text-indigo-200 rounded-full text-sm hover:bg-indigo-700/30 transition-colors duration-200"
                              >
                                {tech.trim()}
                              </span>
                            )
                        )}
                      </div>
                      <div className="relative w-full max-w-md mx-auto group">
                        <img
                          src={project.gambar}
                          alt={`Project ${id} image`}
                          className="w-full rounded-lg shadow-lg transform group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.src = "/placeholder-image.jpg"; // Fallback image
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;