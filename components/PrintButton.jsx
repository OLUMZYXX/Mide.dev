'use client'

export default function PrintButton() {
  return (
    <button type='button' onClick={() => window.print()} className='btn-dark'>
      Print / Save PDF
    </button>
  )
}
