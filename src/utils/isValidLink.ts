function isValidLink(text: string): boolean {
  if (!URL.canParse(text)) return false

  const { protocol } = new URL(text)
  return protocol === 'http:' || protocol === 'https:'
}

export default isValidLink
