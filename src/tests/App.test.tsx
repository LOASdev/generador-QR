import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('App', () => {
  it('muestra un campo para ingresar un link', () => {
    render(<App />)

    expect(screen.getByRole('textbox', { name: 'Link' })).toBeInTheDocument()
  })

  it('muestra un botón Generar QR', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: 'Generar QR' })).toBeInTheDocument()
  })

  it('muestra un QR de ejemplo antes de generar', () => {
    render(<App />)

    expect(screen.getByRole('img', { name: 'QR de ejemplo' })).toBeInTheDocument()
  })

  it('muestra el QR del link al presionar Generar QR', () => {
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Link' }), {
      target: { value: 'https://mi-pagina.cl' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Generar QR' }))

    expect(screen.getByRole('img', { name: 'QR de https://mi-pagina.cl' })).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: 'QR de ejemplo' })).not.toBeInTheDocument()
  })

  it('mantiene el QR de ejemplo al presionar Generar QR con el campo Link vacío', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Generar QR' }))

    expect(screen.getByRole('img', { name: 'QR de ejemplo' })).toBeInTheDocument()
  })
})
