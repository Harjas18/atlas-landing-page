
function FinalCTA() {
  return (
    <section className="px-6 md:px-10 pt-10 pb-20 bg-indigo-900 text-white">

      {/* CTA Content */}
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-5">
          Your future begins here.
        </h2>

        <p className="text-lg text-indigo-100 leading-relaxed mb-8">
          Be part of a university that is redefining higher education for the 21st century.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">

          <a
            href="#"
            className="bg-white text-indigo-900 px-8 py-3 rounded-md font-semibold hover:bg-indigo-100 transition"
          >
            Apply Now
          </a>

          <a
            href="#"
            className="border border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-indigo-900 transition"
          >
            Schedule a Visit
          </a>

        </div>

      </div>

    </section>
  )
}

export default FinalCTA
