
import React from 'react'

function Hero() {
  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-6"
    >

      {/* Main Hero Layout */}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_360px] gap-8">

        {/* Left Content */}
        <div>

          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-800 mb-3">
            Admissions Open 2027
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-indigo-900 leading-tight mb-5">
            ATLAS SkillTech University
          </h1>

          <p className="text-lg text-blue-900 leading-relaxed mb-6 max-w-xl">
            India's first new-age urban multidisciplinary university,
            right next to BKC, Mumbai. Design, business, technology
            and law come together here to help you build a career
            that actually fits you.
          </p>

          {/* University Highlights */}
          <ul className="space-y-3 mb-6 text-gray-800">

            <li className="flex items-start gap-3">
              <span className="text-indigo-700 font-bold">✓</span>
              <span>Four schools, one campus: Design, Management,
                Technology and Law</span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-indigo-700 font-bold">✓</span>
              <span>60+ international partnerships for exchanges,
                summer schools and master's pathways</span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-indigo-700 font-bold">✓</span>
              <span>1200+ on-campus interviews every semester</span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-indigo-700 font-bold">✓</span>
              <span>A campus surrounded by 500+ companies in Mumbai's
                business district</span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-indigo-700 font-bold">✓</span>
              <span>Scholarships worth 5–15% of tuition fees</span>
            </li>

          </ul>

          <button
            type="button"
            className="bg-indigo-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
          >
            Schedule a Campus Visit
          </button>

        </div>

        {/* Right Content - Enquiry Form */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 w-full h-fit">

          <h2 className="text-2xl font-bold text-indigo-900 mb-2">
            Get a Callback
          </h2>

          <p className="text-xs text-gray-500 mb-4">
            <span className="text-red-500 font-bold">*</span> All fields are mandatory
          </p>

          <form
             id="enquiry-form"
                 className="flex flex-col gap-3 scroll-mt-16"
>

            {/* Name */}
            <div className="relative">
              <input
                type="text"
                placeholder="Name"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-700"
              />
              <span className="absolute right-3 top-2 text-red-500 font-bold">*</span>
            </div>

            {/* Mobile */}
            <div className="relative">
              <input
                type="tel"
                placeholder="Mobile"
                required
                pattern="[0-9]{10}"
                title="Please enter a valid 10-digit mobile number"
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-700"
              />
              <span className="absolute right-3 top-2 text-red-500 font-bold">*</span>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-700"
              />
              <span className="absolute right-3 top-2 text-red-500 font-bold">*</span>
            </div>

            {/* Program of Interest */}
            <div className="relative">
              <input
                type="text"
                placeholder="Program of Interest"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-700"
              />
              <span className="absolute right-3 top-2 text-red-500 font-bold">*</span>
            </div>

            {/* City */}
            <div className="relative">
              <input
                type="text"
                placeholder="City"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-700"
              />
              <span className="absolute right-3 top-2 text-red-500 font-bold">*</span>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-900 text-white py-3 rounded-md font-semibold hover:bg-indigo-700 transition"
            >
              Get a Callback
            </button>

          </form>

        </div>

      </div>

      {/* Full Width Ranking Banner */}
      <div className="w-full bg-indigo-900 text-white p-5 rounded-xl shadow-lg mt-6 text-center">

        <p className="text-2xl font-bold mb-1">
          #5 Private B-School in India
        </p>

        <p className="text-sm text-indigo-200">
          Times Now B-School Survey 2026
        </p>

      </div>

    </section>
  )
}

export default Hero
