
function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 bg-indigo-900 text-white w-12 h-12 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-300 flex items-center justify-center text-2xl"
      aria-label="Back to top"
    >
      ↑
    </button>
  )
}

export default BackToTop
