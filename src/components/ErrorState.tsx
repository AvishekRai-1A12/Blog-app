export default function ErrorState({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div className="p-6 text-center">
      <div className="mb-3 text-red-600">{message || 'Something went wrong'}</div>
      {onRetry && (
        <button onClick={onRetry} className="cursor-pointer rounded bg-black px-3 py-1 text-white">Retry</button>
      )}
    </div>
  )
}