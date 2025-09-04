import React from 'react'

export default function Lazi({ lazi, setLazi }: any) {
  return (
    <div className="p-4 bg-white shadow rounded-2xl">
      <h2 className="font-bold text-lg mb-2">Gestionare Lăzi</h2>
      <p>Total: {lazi} lăzi | {(lazi * 2.5).toFixed(2)} kg</p>
      <button onClick={() => setLazi(lazi + 1)} className="bg-green-500 text-white px-2 mt-2">+1 Ladă</button>
      <button onClick={() => setLazi(0)} className="bg-red-500 text-white px-2 mt-2 ml-2">Resetează</button>
    </div>
  )
}