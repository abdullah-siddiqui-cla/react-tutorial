function Loader({ show }) {
  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        <p className="text-white text-lg">Loading...</p>
      </div>
    </div>
  );
}

export default Loader;
