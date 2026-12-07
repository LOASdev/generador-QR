import { useState } from 'react'
import LinkForm from './components/LinkForm'
import QrCard from './components/QrCard'

function App() {
  const [generatedLink, setGeneratedLink] = useState<string | null>(null)

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="flex w-full max-w-xl flex-col items-center gap-6">
        <QrCard link={generatedLink} />
        <LinkForm
          hasQr={generatedLink !== null}
          onGenerate={setGeneratedLink}
          onClear={() => setGeneratedLink(null)}
        />
      </div>
    </main>
  )
}

export default App
