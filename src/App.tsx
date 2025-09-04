import React, { useEffect, useState } from 'react'
import Pontaj from './components/Pontaj'
import Lazi from './components/Lazi'

export default function App() {
  const [angajati, setAngajati] = useState<any[]>(() => {
    const saved = localStorage.getItem('angajati')
    return saved ? JSON.parse(saved) : []
  })
  const [lazi, setLazi] = useState<number>(() => {
    const saved = localStorage.getItem('lazi')
    return saved ? JSON.parse(saved) : 0
  })

  useEffect(() => {
    localStorage.setItem('angajati', JSON.stringify(angajati))
  }, [angajati])

  useEffect(() => {
    localStorage.setItem('lazi', JSON.stringify(lazi))
  }, [lazi])

  return (
    <div className="p-4 grid grid-cols-2 gap-4">
      <Pontaj angajati={angajati} setAngajati={setAngajati} />
      <Lazi lazi={lazi} setLazi={setLazi} />
    </div>
  )
}