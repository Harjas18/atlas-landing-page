import React from 'react'

function WhyAtlas() {
  return (
    <section id="why" className="px-10 pt-6 pb-10 bg-slate-50">

      {/* Section Heading */}
      <div className="text-center mb-12">
  <h2 className="text-4xl font-bold text-indigo-900 mb-5">
    Why students choose ATLAS
  </h2>

        <p className="text-lg text-blue-900 leading-relaxed max-w-3xl mx-auto">
          Great careers are rarely built in a single classroom. At ATLAS you learn
          alongside industry, explore more than one discipline and see the world beyond
          Mumbai, all before you graduate.
        </p>
      </div>

      {/* Feature Cards */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:bg-indigo-50 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold text-indigo-900 text-center mb-4">
  In the Heart of BKC
                      </h3>
          <p className="text-blue-900 leading-relaxed">
            Learn right beside 500+ companies. Guest lectures,
            industry visits and conversations with professionals
            are part of everyday campus life.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:bg-indigo-50 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold text-indigo-900 text-center mb-4">Multidisciplinary by Design</h3>
          <p className="text-blue-900 leading-relaxed">
            Design, business, technology and law share one campus,
            so you can borrow ideas across fields instead of being
            boxed into one.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:bg-indigo-50 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold text-indigo-900 text-center mb-4">
            Careers That Start Early</h3>
          <p className="text-blue-900 leading-relaxed">
            500+ hiring partners and 1200+ on-campus interviews
            every semester, backed by a dedicated career services team.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:bg-indigo-50 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold text-indigo-900 text-center mb-4">
            Global Exposure</h3>
          <p className="text-blue-900 leading-relaxed">
            60+ partner universities, international summer schools
            and global immersions open up the world early.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:bg-indigo-50 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold text-indigo-900 text-center mb-4">
            Built for Future Founders</h3>
          <p className="text-blue-900 leading-relaxed">
            1200+ alumni start-ups and 25+ start-up workshops
            and bootcamps show what an entrepreneurial campus feels like.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:bg-indigo-50 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold text-indigo-900 text-center mb-4">
            Recognised and Ranked</h3>
          <p className="text-blue-900 leading-relaxed">
            UGC-recognised, with #5 Private B-School in India
            (Times Now B-School Survey 2026) and #2 Private
            Engineering & Technology University in Maharashtra
            (EducationWorld 2026).
          </p>
        </div>

      </div>

    </section>
  )
}

export default WhyAtlas