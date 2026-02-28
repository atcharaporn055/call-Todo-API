"use client"

interface ErrorProps {
  error: Error
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="p-6">
      <h2 className="text-xl font-bold text-red-600">
        News not found
      </h2>

      <button
        onClick={() => reset()}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Retry
      </button>
    </main>
  )
}