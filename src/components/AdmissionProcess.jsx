function AdmissionProcess() {
  return (
    <section
  id="admissions"
  className="px-10 pt-6 pb-20 bg-slate-50 scroll-mt-24"
>
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-indigo-900 mb-5">
          Your path to ATLAS, in six simple steps
        </h2>
      </div>

      {/* Admission Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Step 1 */}
        <div className="relative bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:bg-indigo-50 hover:shadow-md transition-all duration-300">
          <span className="text-indigo-800 font-bold text-2xl">01</span>
          <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
            Apply Online
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            Fill out the ATLAS application form with your basic details and pick the 
             program you want. It takes just a few minutes, and you can save your 
                      progress and continue anytime. 
          </p>
          
        </div>

        {/* Step 2 */}
        <div className="relative bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:bg-indigo-50 hover:shadow-md transition-all duration-300">
          <span className="text-indigo-800 font-bold text-2xl">02</span>
          <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
            Take the Test or Share Your Work
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
                 Show us how you think. Depending on your program, you'll take a short 
                aptitude test or submit a portfolio or design project. There's no need to 
                      stress; we simply want to understand your strengths. 
          </p>
        </div>

        {/* Step 3 */}
        <div className="relative bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:bg-indigo-50 hover:shadow-md transition-all duration-300">
          <span className="text-indigo-800 font-bold text-2xl">03</span>
          <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
            Meet the Panel
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
                           Meet our admissions panel for a personal interview (MBA applicants 
                    also have a group discussion). It's a real conversation about your 
                    goals, curiosity and ambitions, not a test. 
          </p>
        </div>

        {/* Step 4 */}
        <div className="relative bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:bg-indigo-50 hover:shadow-md transition-all duration-300">
          <span className="text-indigo-800 font-bold text-2xl">04</span>
          <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
            Get Your Result
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
             Once the panel has reviewed your profile, we'll share your result. If 
               you're selected, you'll get an offer along with the date by which you 
              need to accept it.

          </p>
        </div>

        {/* Step 5 */}
        <div className="relative bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:bg-indigo-50 hover:shadow-md transition-all duration-300">
          <span className="text-indigo-800 font-bold text-2xl">05</span>
          <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
            Confirm Your Seat
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
               Pay the fee to confirm your seat. Once your seat is secured, you can 
              apply for need-based, merit-based, defence family or educator family 
                 scholarships worth 5–15% of tuition fees.
          </p>
        </div>

        {/* Step 6 */}
        <div className="relative bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:bg-indigo-50 hover:shadow-md transition-all duration-300">
          <span className="text-indigo-800 font-bold text-2xl">06</span>
          <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
            Begin Your ATLAS Journey
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            Complete your enrollment, meet your batch and step into a campus 
            right by BKC, where mentors, industry visits and real projects are part 
             of your journey.
          </p>
        </div>

      </div>

      {/* CTA Button */}
   <div className="flex justify-center mt-12">
  <button
    type="button"
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    className="bg-indigo-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-indigo-700 transition"
  >
    Start Your Application
  </button>
</div>

    </section>
  )
}

export default AdmissionProcess