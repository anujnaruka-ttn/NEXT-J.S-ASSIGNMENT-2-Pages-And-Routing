'use client';

export default function Error({ error, reset }) {
  return (
    <div className="w-full h-[80%] flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold">Something went wrong!</h1>
      
      <p className="mt-4 text-red-500">
        {error?.message}
      </p>

      <button
        onClick={() => reset()}
        className="mt-6 px-4 py-2 bg-black text-white rounded"
      >
        Try Again
      </button>
    </div>
  );
}
