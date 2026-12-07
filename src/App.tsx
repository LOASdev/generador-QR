function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
        <input
          aria-label="Link"
          className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
        />
        <button
          type="button"
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium whitespace-nowrap text-white hover:bg-blue-700"
        >
          Generar QR
        </button>
      </div>
    </main>
  )
}

export default App
