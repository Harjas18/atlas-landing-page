function Placements() {
  return (
    <section
  id="placements"
  className="scroll-mt-24 px-10 pt-10 pb-20 bg-slate-50"
>

      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-indigo-900 mb-5">
          From campus to career, and beyond
        </h2>

        <p className="text-lg text-blue-900 leading-relaxed max-w-3xl mx-auto">
          Your career preparation begins long before final year. Mentors, live
          projects, internships and on-campus interviews keep you close to
          industry from the start.
        </p>
      </div>
      {/* Placement Statistics */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

  {/* Counter 1 */}
  <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-200 text-center">
    <h3 className="text-4xl font-extrabold text-indigo-900 mb-3">
      500+
    </h3>
    <p className="text-gray-700 font-medium">
      Hiring Partners
    </p>
  </div>

  {/* Counter 2 */}
  <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-200 text-center">
    <h3 className="text-4xl font-extrabold text-indigo-900 mb-3">
      1200+
    </h3>
    <p className="text-gray-700 font-medium">
      On-Campus Interviews Every Semester
    </p>
  </div>

  {/* Counter 3 */}
  <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-200 text-center">
    <h3 className="text-4xl font-extrabold text-indigo-900 mb-3">
      100+
    </h3>
    <p className="text-gray-700 font-medium">
      Companies Where Students Work
    </p>
  </div>

  {/* Counter 4 */}
  <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-200 text-center">
    <h3 className="text-4xl font-extrabold text-indigo-900 mb-3">
      1200+
    </h3>
    <p className="text-gray-700 font-medium">
      Alumni Start-ups
    </p>
  </div>

</div>
{/* Recruiter Logo Strip */}

{/* Recruiter Logo Strip */}
<div className="mt-16 overflow-hidden bg-indigo-50 py-10 rounded-2xl">

  <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
    Our Recruiter Network
  </h3>

  {/* First Moving Row */}
  <div className="overflow-hidden mb-6">
    <div className="recruiter-track recruiter-left">

      {[1, 2].map((set) => (
        <div key={set} className="flex gap-6 pr-6">

          {["McKinsey & Company", "Morgan Stanley", "Deloitte", "EY", "Edelweiss"].map((company) => (
            <div
              key={`${set}-${company}`}
              className="bg-white w-52 h-20 flex-shrink-0 rounded-lg border border-indigo-100 flex items-center justify-center shadow-md hover:shadow-lg hover:border-indigo-300 transition-all duration-300"
            >
              <p className="font-semibold text-gray-800 text-center px-3">
                {company}
              </p>
            </div>
          ))}

        </div>
      ))}

    </div>
  </div>

  {/* Second Moving Row */}
  <div className="overflow-hidden">
    <div className="recruiter-track recruiter-right">

      {[1, 2].map((set) => (
        <div key={set} className="flex gap-6 pr-6">

          {["KPMG", "HDFC Bank", "Google", "Samsung", "Nykaa"].map((company) => (
            <div
              key={`${set}-${company}`}
              className="bg-white w-52 h-20 flex-shrink-0 rounded-lg border border-indigo-100 flex items-center justify-center shadow-md hover:shadow-lg hover:border-indigo-300 transition-all duration-300"
            >
              <p className="font-semibold text-gray-800 text-center px-3">
                {company}
              </p>
            </div>
          ))}

        </div>
      ))}

    </div>
  </div>

</div>

    </section>
  )
}

export default Placements