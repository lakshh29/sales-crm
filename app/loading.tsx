interface LoadingProps {
  size?: number; // size in px
}

export default function Loading({ size = 64 }: LoadingProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center animate-fade-in">
        {/* Spinner */}
        <div
          className="animate-spin rounded-full border-b-4 border-blue-600 mx-auto"
          style={{ width: size, height: size }}
        ></div>

        {/* Text with pulse */}
        <p className="text-slate-600 mt-4 animate-pulse">Loading...</p>
      </div>
    </div>
  );
}
