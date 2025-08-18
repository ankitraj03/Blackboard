import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function Create() {
  const location = useLocation();
  const { type } = location.state;

  const [formData, setFormData] = useState({
    institute: "",
    teacher: "",
    className: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try {
      const res = await fetch("http://localhost:5000/api/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, type }), 
      });

      const data = await res.json();
      console.log("Server Response:", data);


      setFormData({
        institute: "",
        teacher: "",
        className: "",
      });
    } catch (error) {
      console.error("Error creating classroom:", error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 px-4">
      <form
        className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md space-y-6 animate-fadeIn"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-extrabold text-center text-white">
          Create {type}
        </h2>
        <p className="text-center text-gray-400 text-sm">
          Fill out the details below to set up a new {type.toLowerCase()}
        </p>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-300">
            {type === "Classroom" ? "Institution" : "Organization"} Name
          </label>
          <input
            type="text"
            name="institute"
            value={formData.institute}
            onChange={handleChange}
            placeholder={`Enter ${
              type === "Classroom" ? "institution" : "organization"
            } name`}
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-300">
            {type === "Classroom" ? "Teacher" : "Employee"} Name
          </label>
          <input
            type="text"
            name="teacher"
            value={formData.teacher}
            onChange={handleChange}
            placeholder={`Enter ${
              type === "Classroom" ? "teacher" : "employee"
            } name`}
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-300">
            {type === "Classroom" ? "Class" : "Topic"} Name
          </label>
          <input
            type="text"
            name="className"
            value={formData.className}
            onChange={handleChange}
            placeholder={`Enter ${
              type === "Classroom" ? "class" : "topic"
            } name`}
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 
                     hover:from-blue-600 hover:to-indigo-700 
                     text-white font-semibold p-3 rounded-lg shadow-md 
                     transition-all duration-300"
        >
          Create
        </button>
      </form>
    </div>
  );
}

export default Create;
