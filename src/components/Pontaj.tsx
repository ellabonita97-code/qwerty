import React, { useState } from 'react'

export default function Pontaj({ angajati, setAngajati }: any) {
  const [nume, setNume] = useState("")
  const [matricol, setMatricol] = useState("")

  const addAngajat = () => {
    if (nume.trim() && matricol.trim()) {
      setAngajati([...angajati, { nume, matricol, start: null, final: null }])
      setNume("")
      setMatricol("")
    }
  }

  const setStart = (i: number) => {
    const updated = [...angajati]
    updated[i].start = new Date().toLocaleTimeString()
    setAngajati(updated)
  }

  const setFinal = (i: number) => {
    const updated = [...angajati]
    updated[i].final = new Date().toLocaleTimeString()
    setAngajati(updated)
  }

  return (
    <div className="p-4 bg-white shadow rounded-2xl">
      <h2 className="font-bold text-lg mb-2">Pontaj Angajați</h2>
      <div className="flex gap-2 mb-2">
        <input className="border p-1 flex-1" placeholder="Nume" value={nume} onChange={e => setNume(e.target.value)} />
        <input className="border p-1 w-28" placeholder="Matricol" value={matricol} onChange={e => setMatricol(e.target.value)} />
        <button onClick={addAngajat} className="bg-green-500 text-white px-2">+</button>
      </div>
      <ul>
        {angajati.map((a, i) => (
          <li key={i} className="flex gap-2 items-center my-1">
            <span>{a.nume} ({a.matricol})</span>
            <button onClick={() => setStart(i)} className="bg-blue-500 text-white px-2">Start</button>
            <button onClick={() => setFinal(i)} className="bg-purple-500 text-white px-2">Final</button>
            <span>{a.start || "--:--"} - {a.final || "--:--"}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}