"use client";
import { useState, useEffect } from "react";
import { skills, getLatestSkills } from "../action/skills";
import { Code, Server, Database, Globe } from "lucide-react";

interface FormDataState {
  keterangan1: string;
  keterangan2: string;
  keterangan3: string;
  keterangan4: string;
}

interface AboutResponse {
  status: string;
  keterangan1: string;
  keterangan2: string;
  keterangan3: string;
  keterangan4: string;
}

const About: React.FC = () => {
  const [formData, setFormData] = useState<FormDataState>({
    keterangan1: "",
    keterangan2: "",
    keterangan3: "",
    keterangan4: "",
  });
  const [initialSkills, setInitialSkills] = useState<FormDataState | null>(null);
  const [result, setResult] = useState<AboutResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Load initial data from getLatestSkills
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        setError(null);
        const latestSkills = await getLatestSkills();
        const skillsData: FormDataState = {
          keterangan1:
            latestSkills.keterangan1 ||
            "React,Next.js,Vue.js,TypeScript,Tailwind CSS,HTML5/CSS3",
          keterangan2:
            latestSkills.keterangan2 ||
            "Node.js,Express.js,Python,Django,PHP,Laravel",
          keterangan3:
            latestSkills.keterangan3 ||
            "MongoDB,PostgreSQL,MySQL,Redis,SQLite,Firebase",
          keterangan4:
            latestSkills.keterangan4 ||
            "Git,Docker,AWS,Vercel,Figma,Postman,Jenkins",
        };
        setFormData(skillsData);
        setInitialSkills(skillsData);
      } catch (err: any) {
        console.error("Error loading initial data:", err);
        setError("Failed to load initial data. Using default values.");
        const defaultSkills: FormDataState = {
          keterangan1:
            "React,Next.js,Vue.js,TypeScript,Tailwind CSS,HTML5/CSS3",
          keterangan2: "Node.js,Express.js,Python,Django,PHP,Laravel",
          keterangan3: "MongoDB,PostgreSQL,MySQL,Redis,SQLite,Firebase",
          keterangan4: "Git,Docker,AWS,Vercel,Figma,Postman,Jenkins",
        };
        setFormData(defaultSkills);
        setInitialSkills(defaultSkills);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updatedData: FormDataState = { ...prev, [name]: value };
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
      const response: AboutResponse = await skills(form);
      setResult(response);
      setInitialSkills(null); // Clear initial data when updated
    } catch (err: any) {
      setError(err.message || "An error occurred during submission");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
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
        .skill-card {
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
          background: rgba(30, 41, 59, 0.3);
          backdrop-filter: blur(10px);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .skill-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }
      `}</style>
      <div className="max-w-4xl w-full bg-indigo-900/30 backdrop-blur-lg rounded-2xl shadow-xl p-6 sm:p-8 lg:p-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent mb-8 animate-slide-up">
          Edit Technical Skills
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {[
            {
              name: "keterangan1",
              label: "Frontend Skills",
              icon: <Code className="w-6 h-6 text-cyan-400" />,
              placeholder: "Enter skills (e.g., React,Next.js,Vue.js)",
              delay: "0.1s",
            },
            {
              name: "keterangan2",
              label: "Backend Skills",
              icon: <Server className="w-6 h-6 text-pink-400" />,
              placeholder: "Enter skills (e.g., Node.js,Express.js,Python)",
              delay: "0.2s",
            },
            {
              name: "keterangan3",
              label: "Database Skills",
              icon: <Database className="w-6 h-6 text-blue-400" />,
              placeholder: "Enter skills (e.g., MongoDB,PostgreSQL,MySQL)",
              delay: "0.3s",
            },
            {
              name: "keterangan4",
              label: "Tools",
              icon: <Globe className="w-6 h-6 text-green-400" />,
              placeholder: "Enter skills (e.g., Git,Docker,AWS)",
              delay: "0.4s",
            },
          ].map((field, index) => (
            <div key={index} className="skill-card animate-slide-up" style={{ animationDelay: field.delay }}>
              <div className="flex items-center space-x-2 mb-3">
                {field.icon}
                <h3 className="text-xl font-semibold text-indigo-100">{field.label}</h3>
              </div>
              <input
                type="text"
                name={field.name}
                value={formData[field.name as keyof FormDataState]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="w-full p-3 rounded-lg bg-indigo-800/40 border border-indigo-700 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
              />
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(result?.[field.name as keyof AboutResponse] ||
                  initialSkills?.[field.name as keyof FormDataState] ||
                  formData[field.name as keyof FormDataState])
                  .split(",")
                  .map(
                    (skill, idx) =>
                      skill.trim() && (
                        <div
                          key={idx}
                          className="flex items-center space-x-2 bg-indigo-800/20 p-2 rounded-lg group hover:bg-indigo-700/30 transition-colors duration-200"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-pink-400 rounded-full"></div>
                          <span className="text-indigo-200 text-sm">{skill.trim()}</span>
                        </div>
                      )
                  )}
              </div>
            </div>
          ))}
          <div className="flex justify-center animate-slide-up" style={{ animationDelay: "0.5s" }}>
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
                  Submitting...
                </span>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </form>
        {error && (
          <div
            className="text-red-400 text-center mt-6 bg-red-900/30 rounded-lg p-4 animate-slide-up"
            role="alert"
            style={{ animationDelay: "0.6s" }}
          >
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default About;