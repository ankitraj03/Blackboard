import React, { useState } from "react";
import Board from "./Board";

function Classroom() {
  const [formData, setFormData] = useState({
    institution: "",
    teacher: "",
    className: "",
  });

  const [stage, setStage] = useState("form"); // "form" | "created"

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Classroom Created:", formData);
    setStage("created");
  };

  return (
    <div className="w-full h-screen bg-gray-900 text-white">
      {stage === "form" ? (
        // FORM VIEW
        <div className="flex items-center justify-center h-full">
          <form
            onSubmit={handleSubmit}
            className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-[400px] space-y-6 animate-fadeIn"
          >
            <h2 className="text-3xl font-bold text-center mb-6">
              Create Classroom
            </h2>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Institution Name
              </label>
              <input
                type="text"
                name="institution"
                value={formData.institution}
                onChange={handleChange}
                placeholder="Enter institution name"
                className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Teacher Name
              </label>
              <input
                type="text"
                name="teacher"
                value={formData.teacher}
                onChange={handleChange}
                placeholder="Enter teacher name"
                className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Class Name
              </label>
              <input
                type="text"
                name="className"
                value={formData.className}
                onChange={handleChange}
                placeholder="Enter class name"
                className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition-colors p-3 rounded-lg font-semibold"
            >
              Create
            </button>
          </form>
        </div>
      ) : (
        // CLASSROOM VIEW
        <div className="flex flex-col h-full">
          {/* Classroom Info */}
          <div className="bg-gray-800 p-4 flex items-center justify-between shadow-md">
            <div>
              <h2 className="text-xl font-bold">{formData.className}</h2>
              <p className="text-sm text-gray-300">
                {formData.institution} — {formData.teacher}
              </p>
            </div>
            <button
              onClick={() => setStage("form")}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
            >
              Reset
            </button>
          </div>


          <div className="flex-grow">
            <Board />
          </div>
        </div>
      )}
    </div>
  );
}

export default Classroom;
