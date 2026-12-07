import { describe, expect, it } from 'vitest'
import isValidLink from '../utils/isValidLink'

describe('isValidLink', () => {
  it('acepta links http y https', () => {
    expect(isValidLink('https://mi-pagina.cl')).toBe(true)
    expect(isValidLink('http://mi-pagina.cl/ruta?x=1')).toBe(true)
  })

  it('rechaza textos que no tienen forma de link', () => {
    expect(isValidLink('hola')).toBe(false)
    expect(isValidLink('mi-pagina.cl')).toBe(false)
    expect(isValidLink('https://')).toBe(false)
  })

  it('rechaza links que no son http ni https', () => {
    expect(isValidLink('mailto:hola@mi-pagina.cl')).toBe(false)
    expect(isValidLink('javascript:alert(1)')).toBe(false)
    expect(isValidLink('ftp://mi-pagina.cl')).toBe(false)
  })

  it('acepta links con espacios al inicio y al final', () => {
    expect(isValidLink('  https://mi-pagina.cl  ')).toBe(true)
  })
})
