


function AboutAtlas() {
  return (
    <section
      id="about"
      className="scroll-mt-24 px-6 lg:px-10 py-8 bg-white"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

        {/* Left - Campus Image */}
        <div>
          <img
            src="/images/6913416e13d3acf1687e0d0c_atlas-campus-hero-image.png"
            alt="ATLAS SkillTech University Campus"
            className="w-full h-[340px] lg:h-[380px] object-cover rounded-xl shadow-md"
          />
        </div>

        {/* Right - About Content */}
        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-indigo-700 mb-2">
            About ATLAS
          </p>

          <h2 className="text-3xl font-bold text-indigo-900 leading-tight mb-3">
            A university built for the world you're stepping into
          </h2>

          <p className="text-sm text-blue-900 leading-snug mb-4">
            ATLAS SkillTech University blends design, business, technology and
            law in one ecosystem. Set in the heart of Mumbai, India's global
            business capital, it is built for students who want more than a degree.
            Here, academic rigour meets innovation, global partnerships enrich
            the classroom, and students are encouraged to shape industries and
            communities, not just join them.
          </p>

          {/* Quick Facts */}
          <div className="space-y-1.5 text-sm leading-snug">

            <div className="flex items-start gap-2">
              <span className="text-indigo-700 font-bold">•</span>
              <p className="text-blue-900">
                <strong className="text-indigo-900">Foundation Year:</strong> 2021
              </p>
            </div>

            <div className="flex items-start gap-2">
              <span className="text-indigo-700 font-bold">•</span>
              <p className="text-blue-900">
                <strong className="text-indigo-900">University Type:</strong>{" "}
                Private university, established under Maharashtra state law
                and recognised by UGC.
              </p>
            </div>

            <div className="flex items-start gap-2">
              <span className="text-indigo-700 font-bold">•</span>
              <p className="text-blue-900">
                <strong className="text-indigo-900">Campus:</strong>{" "}
                Equinox Business Park, Tower 1, Off Bandra-Kurla Complex (BKC),
                Kurla West, Mumbai – 400070.
              </p>
            </div>

            <div className="flex items-start gap-2">
              <span className="text-indigo-700 font-bold">•</span>
              <p className="text-blue-900">
                <strong className="text-indigo-900">Vision:</strong>{" "}
                To create leaders of the future, equipped with the skills of tomorrow.
              </p>
            </div>

            <div className="flex items-start gap-2">
              <span className="text-indigo-700 font-bold">•</span>
              <p className="text-blue-900">
                <strong className="text-indigo-900">Mission:</strong>{" "}
                To empower students with skills and cross-disciplinary knowledge
                to succeed in the world of Industry 4.0.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default AboutAtlas
