function CampusLife() {
  return (
    <section
  id="campus"
  className="scroll-mt-24 px-10 pt-10 pb-20 bg-slate-50"
>
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-indigo-900 mb-5">
          A campus built to learn, live and thrive
        </h2>

        <p className="text-lg text-blue-900 leading-relaxed max-w-4xl mx-auto">
          Studios, labs and collaborative spaces make learning hands-on.
          You'll find AR/VR zones, motion capture studios, a Rapid Prototyping
          Lab, a Digital Content Lab, a FinTech Lab, a Fashion Technology Lab,
          a sports complex, a library and seminar halls.
        </p>
      </div>

      {/* Campus Facilities */}
<div className="max-w-5xl mx-auto">

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {[
      "AR/VR Zones",
      "Motion Capture Studios",
      "Rapid Prototyping Lab",
      "Digital Content Lab",
      "FinTech Lab",
      "Fashion Technology Lab",
      "Sports Complex",
      "Library",
      "Seminar Halls"
    ].map((facility) => (

      <div
        key={facility}
        className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center hover:shadow-md transition"
      >
        <h3 className="text-lg font-semibold text-gray-900">
          {facility}
        </h3>
      </div>

    ))}

  </div>

</div>

{/* Campus Visit CTA */}
<div className="flex justify-center mt-12">
  <button className="bg-indigo-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-indigo-700 transition">
    Schedule a Campus Visit
  </button>
</div>

    </section>
  )
}

export default CampusLife