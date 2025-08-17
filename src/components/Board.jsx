import React, { useState, useRef } from "react";
import { Stage, Layer, Line } from "react-konva";

function Blackboard() {
  const [tool, setTool] = useState("pen");
  const [lines, setLines] = useState([]);
  const [showRoomOptions, setShowRoomOptions] = useState(false);
  const isDrawing = useRef(false);

  // 🖊 Handle Mouse Down
  const handleMouseDown = (e) => {
    isDrawing.current = true;
    const pos = e.target.getStage().getPointerPosition();
    setLines([...lines, { tool, points: [pos.x, pos.y] }]);
  };

  // 🖊 Handle Mouse Move
  const handleMouseMove = (e) => {
    if (!isDrawing.current) return;
    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    let lastLine = lines[lines.length - 1];

    lastLine.points = lastLine.points.concat([point.x, point.y]);
    lines.splice(lines.length - 1, 1, lastLine);
    setLines(lines.concat());
  };

  // 🖊 Handle Mouse Up
  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  return (
    <div className="flex w-full h-screen bg-gray-100">
      {/* Left Toolbar */}
      <div className="w-14 bg-white shadow-lg flex flex-col items-center space-y-6 p-3">
        <button
          onClick={() => setTool("pen")}
          className={`p-2 rounded-lg hover:bg-blue-100 ${
            tool === "pen" ? "bg-blue-200" : ""
          }`}
        >
          ✏️
        </button>
        <button
          onClick={() => setTool("eraser")}
          className={`p-2 rounded-lg hover:bg-red-100 ${
            tool === "eraser" ? "bg-red-200" : ""
          }`}
        >
          🩹
        </button>
        <button
          onClick={() => setLines([])}
          className="p-2 rounded-lg hover:bg-gray-200"
        >
          🗑
        </button>
      </div>

      <Stage
        width={window.innerWidth - 250}
        height={window.innerHeight}
        onMouseDown={handleMouseDown}
        onMousemove={handleMouseMove}
        onMouseup={handleMouseUp}
        className="flex-1 bg-gray-900 cursor-crosshair"
      >

        {/* <Layer>
          {[...Array(100)].map((_, i) => (
            <React.Fragment key={i}>
              <Line
                points={[i * 50, 0, i * 50, window.innerHeight]}
                stroke="#e5e7eb"
                strokeWidth={1}
              />
              <Line
                points={[0, i * 50, window.innerWidth, i * 50]}
                stroke="#e5e7eb"
                strokeWidth={1}
              />
            </React.Fragment>
          ))}
        </Layer> */}

        {/* Drawing Layer (eraser works only here) */}
        <Layer>
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke="white"
              strokeWidth={line.tool === "eraser" ? 20 : 2}
              tension={0.5}
              lineCap="round"
              globalCompositeOperation={
                line.tool === "eraser" ? "destination-out" : "source-over"
              }
            />
          ))}
        </Layer>
      </Stage>

      {/* Right Sidebar */}
      <div className="w-56 bg-white shadow-xl p-6 flex flex-col items-center border-l border-gray-200">
        <button
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-xl shadow-md hover:from-blue-600 hover:to-indigo-700 transition-all duration-300"
          onClick={() => setShowRoomOptions(!showRoomOptions)}
        >
          {showRoomOptions ? "Close" : "Create a Room"}
        </button>

        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            showRoomOptions ? "max-h-40 mt-6 opacity-100" : "max-h-0 opacity-0"
          } w-full`}
        >
          <div className="flex flex-col space-y-3">
            <button className="w-full bg-green-500 text-white px-4 py-2 rounded-lg shadow hover:bg-green-600 transition">
              Classroom
            </button>
            <button className="w-full bg-purple-500 text-white px-4 py-2 rounded-lg shadow hover:bg-purple-600 transition">
              Meeting Room
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blackboard;
