import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./features/counterSlice";
import { Plus, Minus, RotateCcw } from "lucide-react";

export default function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-100 px-4">
      <div className="bg-gray-900/70 border border-gray-800 backdrop-blur-xl p-10 rounded-3xl shadow-2xl text-center w-full max-w-sm">
        {/* App Name */}
        <h1 className="text-2xl font-extrabold text-white mb-2 tracking-wide">
          Number Sense
        </h1>

        {/* Tagline */}
        <p className="text-sm text-gray-400 mb-6">
          Counting made simple
        </p>

        {/* Counter Display */}
        <h2 className="text-6xl font-extrabold text-blue-400 mb-8 drop-shadow-lg tracking-wide">
          {count}
        </h2>

        {/* Controls */}
        <div className="flex justify-center gap-6">
          <button
            onClick={() => dispatch(decrement())}
            className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full border border-gray-700 hover:border-red-500 transition-all"
          >
            <Minus className="w-5 h-5 text-red-400" />
          </button>

          <button
            onClick={() => dispatch(reset())}
            className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full border border-gray-700 hover:border-blue-400 transition-all"
          >
            <RotateCcw className="w-5 h-5 text-blue-400" />
          </button>

          <button
            onClick={() => dispatch(increment())}
            className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full border border-gray-700 hover:border-green-400 transition-all"
          >
            <Plus className="w-5 h-5 text-green-400" />
          </button>
        </div>
        
        <p className="mt-8 text-sm text-gray-500 tracking-wide">
          Track your numbers in real-time
        </p>
        
      </div>
    </div>
  );
}
