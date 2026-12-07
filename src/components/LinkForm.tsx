import { useState } from 'react'

type LinkFormProps = {
  onGenerate: (link: string) => void
}

function LinkForm({ onGenerate }: LinkFormProps) {
  const [link, setLink] = useState('')

  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row">
      <input
        aria-label="Link"
        value={link}
        onChange={(event) => setLink(event.target.value)}
        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
      />
      <button
        type="button"
        onClick={() => {
          if (link !== '') onGenerate(link)
        }}
        className="rounded-lg bg-blue-600 px-4 py-2 font-medium whitespace-nowrap text-white hover:bg-blue-700"
      >
        Generar QR
      </button>
    </div>
  )
}

export default LinkForm
