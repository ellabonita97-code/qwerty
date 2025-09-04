import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-700">📋 Proiect1 - PWA</h1>
      <p className="mt-4">Aceasta este aplicația ta React + Vite + PWA instalabilă.</p>
      <button onClick={() => setCount(count+1)} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Click {count}</button>
    </div>
  )
}