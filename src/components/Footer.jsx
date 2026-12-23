import { Link } from 'react-router-dom'
function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-950 via-slate-900 to-[#481329] text-white px-6 md:px-10 pt-16 pb-6">

      <div className="max-w-7xl mx-auto">

        {/* University Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          ATLAS SkillTech University Admissions 2027
        </h2>

        {/* Disclaimer */}
        <div className="max-w-5xl mx-auto text-sm md:text-base text-slate-200 leading-relaxed text-justify mb-10">

          <p>
            <span className="font-bold text-rose-300">Disclaimer:</span>{" "}
            This website operates exclusively as a marketing and informational
            service partner. All images, logos, and content displayed on this
            platform are provided solely for illustrative and informational
            purposes and may not accurately represent the actual characteristics,
            facilities, or offerings of any college or university. The respective
            institutions reserve the right to request the correction, modification,
            or removal of any content they deem inaccurate, outdated, or misleading.
          </p>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-600"></div>

        {/* Copyright and Policy */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6 text-sm text-slate-300 text-center">

          <p>
            © 2026 ATLAS SkillTech University. All Rights Reserved.
          </p>

                  <Link
  to="/privacy-policy"
  className="underline hover:text-rose-300 transition duration-300"
>
  Policy
</Link>

        </div>

      </div>

    </footer>
  )
}

export default Footer
