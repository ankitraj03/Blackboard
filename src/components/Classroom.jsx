import React, { useState } from "react";
import Board from "./Board";
import { Link } from "react-router-dom";


function Classroom() {
  
  return (
    <div className="w-full h-screen bg-gray-900 text-white flex flex-col">

      <header className="bg-gray-800 p-4 flex items-center justify-between shadow-md relative">
        <div>
          <h2 className="text-xl font-bold">
            {formData.className || "Untitled Class"}
          </h2>
          <p className="text-sm text-gray-300">
            {formData.institution || "Institution"} —{" "}
            {formData.teacher || "Teacher"}
          </p>
        </div>


        <div className="relative">
          <button
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-xl shadow-md hover:from-blue-600 hover:to-indigo-700 transition-all duration-300"
            onClick={() => setShowRoomOptions(!showRoomOptions)}
          >
            {showRoomOptions ? "Close" : "Create a Room"}
          </button>


          <div
              className={`absolute right-0 mt-2 bg-white text-gray-900 rounded-xl shadow-lg overflow-hidden transition-all duration-300 ${showRoomOptions ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
              }`}
          >
            <div className="flex flex-col w-48">
              <Link to="/create" state={{type:"Classroom"}}>
                <button className="w-full bg-green-500 text-white px-4 py-2 hover:bg-green-600 transition">
                  Classroom
                </button> </Link>
              <Link to="/create" state={{type:"Meeting"}}>
                <button className="w-full bg-green-500 text-white px-4 py-2 hover:bg-green-600 transition">
                  Meeting Room
                </button> </Link>
              <button className="w-full bg-pink-500 text-white px-4 py-2 hover:bg-pink-600 transition">
                Join a Room
              </button>
            </div>
          </div>
        </div>
      </header>


      <div className="flex flex-grow">
        <div className="flex-grow">
          <Board />
        </div>
      </div>
    </div>
  );
}

export default Classroom;
