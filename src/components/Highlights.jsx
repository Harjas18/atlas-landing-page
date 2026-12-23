
function Highlights() {
  return (
    <section id="highlights" className="scroll-mt-24 px-10 pt-6 pb-10 bg-slate-50">

      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-indigo-900">
          ATLAS at a glance
        </h2>
      </div>

      {/* Main Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">2021</h3>
          <p className="text-sm font-medium text-slate-700">Establishment Year</p>
        </div>

        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">5 ACRES</h3>
          <p className="text-sm font-medium text-slate-700">Campus Area</p>
        </div>

        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">500+</h3>
          <p className="text-sm font-medium text-slate-700">Hiring Partners</p>
        </div>

        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">40+</h3>
          <p className="text-sm font-medium text-slate-700">Programs</p>
        </div>
</div>

<div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6 max-w-4xl mx-auto">
        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">60+</h3>
          <p className="text-sm font-medium text-slate-700">International Partnerships</p>
        </div>

        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">1200+</h3>
          <p className="text-sm font-medium text-slate-700">Alumni Start-ups</p>
        </div>

        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">1</h3>
          <p className="text-sm font-medium text-slate-700">Campus – BKC, Mumbai</p>
        </div>

      </div>

      {/* Additional Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">1200+</h3>
          <p className="text-sm font-medium text-slate-700">On-campus interviews every semester</p>
        </div>

        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">1000+</h3>
          <p className="text-sm font-medium text-slate-700">Master's acceptances</p>
        </div>

        <div className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 text-center">
          <h3 className="text-3xl font-extrabold text-indigo-900 mb-3">400+</h3>
          <p className="text-sm font-medium text-slate-700">University progressions</p>
        </div>

      </div>

    </section>
  )
}

export default Highlights
