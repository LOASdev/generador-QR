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

  it('limita el campo Link a 2000 caracteres', () => {
    render(<App />)

    expect(screen.getByRole('textbox', { name: 'Link' })).toHaveAttribute('maxLength', '2000')
  })

  it('muestra un mensaje de error al presionar Generar QR con un link no válido', () => {
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Link' }), {
      target: { value: 'hola' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Generar QR' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Ingresa un link válido')
    expect(screen.getByRole('img', { name: 'QR de ejemplo' })).toBeInTheDocument()
  })

  it('quita el mensaje de error y muestra el QR al corregir el link', () => {
    render(<App />)
    const input = screen.getByRole('textbox', { name: 'Link' })
    const button = screen.getByRole('button', { name: 'Generar QR' })

    fireEvent.change(input, { target: { value: 'hola' } })
    fireEvent.click(button)
    fireEvent.change(input, { target: { value: 'https://mi-pagina.cl' } })
    fireEvent.click(button)

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'QR de https://mi-pagina.cl' })).toBeInTheDocument()
  })

  it('genera el QR del link sin los espacios del inicio y el final', () => {
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Link' }), {
      target: { value: '  https://mi-pagina.cl  ' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Generar QR' }))

    expect(screen.getByRole('img')).toHaveAttribute('aria-label', 'QR de https://mi-pagina.cl')
  })

  it('cambia Generar QR por el botón Limpiar al generar un QR válido', () => {
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Link' }), {
      target: { value: 'https://mi-pagina.cl' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Generar QR' }))

    expect(screen.getByRole('button', { name: 'Limpiar' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Generar QR' })).not.toBeInTheDocument()
  })

  it('limpia el campo Link y vuelve al QR de ejemplo al presionar Limpiar', () => {
    render(<App />)
    const input = screen.getByRole('textbox', { name: 'Link' })

    fireEvent.change(input, { target: { value: 'https://mi-pagina.cl' } })
    fireEvent.click(screen.getByRole('button', { name: 'Generar QR' }))
    fireEvent.click(screen.getByRole('button', { name: 'Limpiar' }))

    expect(input).toHaveValue('')
    expect(screen.getByRole('img', { name: 'QR de ejemplo' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Generar QR' })).toBeInTheDocument()
  })

  it('mantiene Generar QR al presionarlo con un link no válido', () => {
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Link' }), {
      target: { value: 'hola' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Generar QR' }))

    expect(screen.getByRole('button', { name: 'Generar QR' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Limpiar' })).not.toBeInTheDocument()
  })

  it('mantiene Generar QR al presionarlo con el campo Link vacío', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Generar QR' }))

    expect(screen.getByRole('button', { name: 'Generar QR' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Limpiar' })).not.toBeInTheDocument()
  })
})
