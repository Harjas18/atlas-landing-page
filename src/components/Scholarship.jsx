function Scholarships() {
  return (
    <section
  id="scholarships"
  className="scroll-mt-24 px-10 pt-10 pb-20 bg-white"
>

      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-indigo-900 mb-5">
          Great talent deserves support
        </h2>

        <p className="text-lg text-blue-900 leading-relaxed max-w-3xl mx-auto">
          ATLAS offers scholarships worth 5–15% of the tuition fee, so money
          doesn't get in the way of the right fit.
        </p>
      </div>
      {/* Scholarship Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

  {/* Need-Based */}
  <div className="bg-slate-50 p-7 rounded-xl border border-gray-200 shadow-sm">
    <h3 className="text-xl font-bold text-gray-900 mb-3">
      Need-Based
    </h3>
    <p className="text-gray-700 leading-relaxed">
      Family income below ₹15 lakh per annum.
    </p>
  </div>

  {/* Merit-Based */}
  <div className="bg-slate-50 p-7 rounded-xl border border-gray-200 shadow-sm">
    <h3 className="text-xl font-bold text-gray-900 mb-3">
      Merit-Based
    </h3>
    <p className="text-gray-700 leading-relaxed">
      85% or above in past academics.
    </p>
  </div>

  {/* Defence Family */}
  <div className="bg-slate-50 p-7 rounded-xl border border-gray-200 shadow-sm">
    <h3 className="text-xl font-bold text-gray-900 mb-3">
      Defence Family
    </h3>
    <p className="text-gray-700 leading-relaxed">
      Scholarship category for eligible defence families.
    </p>
  </div>

  {/* Educator Family */}
  <div className="bg-slate-50 p-7 rounded-xl border border-gray-200 shadow-sm">
    <h3 className="text-xl font-bold text-gray-900 mb-3">
      Educator Family
    </h3>
    <p className="text-gray-700 leading-relaxed">
      Scholarship category for eligible educator families.
    </p>
  </div>

</div>

<p className="text-sm text-gray-500 text-center mt-8 italic">
  Note: Scholarship eligibility criteria and percentages are subject to confirmation by the university.
</p>

    </section>
  )
}

export default Scholarships