import React, { useState, useRef, useEffect } from "react";
import { Stage, Layer, Line } from "react-konva";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function Blackboard() {
  const [tool, setTool] = useState("pen");
  const [lines, setLines] = useState([]);
  const [showRoomOptions, setShowRoomOptions] = useState(false);
  const isDrawing = useRef(false);


  useEffect(() => {
    socket.on("broadCast", (data) => {
      setLines((prevLines) => [...prevLines, data]);
    });

    return () => {
      socket.off("broadCast");
    };
  }, []);

  const handleMouseDown = (e) => {
    isDrawing.current = true;
    const pos = e.target.getStage().getPointerPosition();
    const newLine = { tool, points: [pos.x, pos.y] };
    setLines([...lines, newLine]);

    socket.emit("broadCast", newLine);
  };

  const handleMouseMove = (e) => {
    if (!isDrawing.current) return;

    const stage = e.target.getStage();
    const point = stage.getPointerPosition();

    let lastLine = lines[lines.length - 1];
    lastLine.points = lastLine.points.concat([point.x, point.y]);

    const updatedLines = lines.slice(0, -1).concat(lastLine);
    setLines(updatedLines);

    socket.emit("broadCast", lastLine); 
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  return (
    <div className="flex h-screen bg-gray-100">

      <div className="w-14 bg-gray-900 shadow-lg flex flex-col items-center space-y-6 p-3">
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
    </div>
  );
}

export default Blackboard;
