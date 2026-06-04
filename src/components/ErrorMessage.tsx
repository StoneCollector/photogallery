interface ErrorProps { message: string }

export function ErrorMessage({ message }: ErrorProps) {
  return (
    <div className="max-w-md mx-auto my-12 p-6 bg-red-50 border border-red-200 rounded-xl text-center">
      <p className="text-red-700 font-medium">{message}</p>
      <button 
        onClick={() => window.location.reload()} 
        className="mt-4 px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition"
      >
        Try Again
      </button>
    </div>
  );
}