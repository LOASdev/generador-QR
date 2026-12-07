import { useState } from 'react'
import isValidLink from '../utils/isValidLink'

type LinkFormProps = {
  hasQr: boolean
  onGenerate: (link: string) => void
  onClear: () => void
}

function LinkForm({ hasQr, onGenerate, onClear }: LinkFormProps) {
  const [link, setLink] = useState('')
  const [hasError, setHasError] = useState(false)

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <input
          aria-label="Link"
          maxLength={2000}
          value={link}
          onChange={(event) => setLink(event.target.value)}
          className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
        />
        {hasQr ? (
          <button
            type="button"
            aria-label="Limpiar"
            onClick={() => {
              setLink('')
              onClear()
            }}
            className="flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-6"
            >
              <path d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5" />
              <path d="M20 3.5v5h-5" />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (link === '') return
              if (!isValidLink(link)) {
                setHasError(true)
                return
              }
              setHasError(false)
              onGenerate(link.trim())
            }}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium whitespace-nowrap text-white hover:bg-blue-700"
          >
            Generar QR
          </button>
        )}
      </div>
      {hasError && (
        <p role="alert" className="text-sm text-red-600">
          Ingresa un link válido
        </p>
      )}
    </div>
  )
}

export default LinkForm
