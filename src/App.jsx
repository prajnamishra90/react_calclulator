import { useState } from 'react'

export default function App() {
  const [display, setDisplay] = useState('0')
  const [equation, setEquation] = useState('')

  const handleNumber = (num) => {
    setDisplay(display === '0' ? String(num) : display + num)
    setEquation(equation + num)
  }

  const handleOperator = (op) => {
    setEquation(equation + ' ' + op + ' ')
    setDisplay('0')
  }

  const handleEquals = () => {
    try {
      const result = Function('"use strict"; return (' + equation + ')')()
      setDisplay(String(result))
      setEquation(String(result))
    } catch {
      setDisplay('Error')
      setEquation('')
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setEquation('')
  }

  const btn = (label, onClick, bg = '#333') => (
    <button onClick={onClick} style={{
      padding: '20px', fontSize: '20px', background: bg,
      color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer'
    }}>{label}</button>
  )

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#1a1a1a' }}>
      <div style={{ background: '#222', padding: '20px', borderRadius: '16px', width: '280px' }}>
        <div style={{ background: '#111', color: '#fff', fontSize: '32px', textAlign: 'right', padding: '16px', borderRadius: '8px', marginBottom: '16px', minHeight: '60px' }}>
          {display}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {btn('C', handleClear, '#e74c3c')}
          {btn('+/-', () => setDisplay(String(parseFloat(display) * -1)))}
          {btn('%', () => setDisplay(String(parseFloat(display) / 100)))}
          {btn('÷', () => handleOperator('/'), '#f39c12')}
          {btn('7', () => handleNumber('7'))}
          {btn('8', () => handleNumber('8'))}
          {btn('9', () => handleNumber('9'))}
          {btn('×', () => handleOperator('*'), '#f39c12')}
          {btn('4', () => handleNumber('4'))}
          {btn('5', () => handleNumber('5'))}
          {btn('6', () => handleNumber('6'))}
          {btn('-', () => handleOperator('-'), '#f39c12')}
          {btn('1', () => handleNumber('1'))}
          {btn('2', () => handleNumber('2'))}
          {btn('3', () => handleNumber('3'))}
          {btn('+', () => handleOperator('+'), '#f39c12')}
          {btn('0', () => handleNumber('0'))}
          {btn('.', () => handleNumber('.'))}
          {btn('=', handleEquals, '#27ae60')}
        </div>
      </div>
    </div>
  )
}
