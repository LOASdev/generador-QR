import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('muestra un campo para ingresar un link', () => {
    render(<App />)

    expect(screen.getByRole('textbox', { name: 'Link' })).toBeInTheDocument()
  })

  it('muestra un botón Generar QR', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: 'Generar QR' })).toBeInTheDocument()
  })
})
