function Rankings() {
  return (
    <section
  id="rankings"
  className="scroll-mt-24 px-10 pt-10 pb-20 bg-white"
>

      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-indigo-900 mb-5">
          Recognised by the people who matter
        </h2>
      </div>

      {/* Rankings Table */}
<div className="max-w-5xl mx-auto overflow-x-auto">

  <table className="w-full border-collapse border border-gray-200 rounded-lg overflow-hidden">

    {/* Table Heading */}
    <thead>
      <tr className="bg-indigo-900 text-white">
        <th className="text-left p-5 rounded-tl-lg">
          Recognition
        </th>
        <th className="text-left p-5 rounded-tr-lg">
          Details
        </th>
      </tr>
    </thead>

    {/* Table Content */}
    <tbody>
      <tr className="bg-slate-50">
        <td className="p-5 font-semibold text-gray-900">
          NIRF Ranking
        </td>
        <td className="p-5 text-gray-700">
          To be confirmed
        </td>
      </tr>
      <tr className="bg-white">
  <td className="p-5 font-semibold text-gray-900">NAAC Grade</td>
  <td className="p-5 text-gray-700">A' Grade (pending certificate confirmation)</td>
</tr>

<tr className="bg-slate-50">
  <td className="p-5 font-semibold text-gray-900">NBA Accreditation</td>
  <td className="p-5 text-gray-700">To be confirmed, if applicable</td>
</tr>

<tr className="bg-white">
  <td className="p-5 font-semibold text-gray-900">UGC Recognition</td>
  <td className="p-5 text-gray-700">Recognised by UGC</td>
</tr>

<tr className="bg-slate-50">
  <td className="p-5 font-semibold text-gray-900">AICTE Approval</td>
  <td className="p-5 text-gray-700">To be confirmed, if applicable for B.Tech</td>
</tr>

<tr className="bg-white">
  <td className="p-5 font-semibold text-gray-900">AIU Membership</td>
  <td className="p-5 text-gray-700">Member of the Association of Indian Universities</td>
</tr>

<tr className="bg-slate-50">
  <td className="p-5 font-semibold text-gray-900">Times Now B-School Survey 2026</td>
  <td className="p-5 text-gray-700">
    #5 Private B-School in India, #5 West Zone, #14 National (including IIMs and IITs)
  </td>
</tr>

<tr className="bg-white">
  <td className="p-5 font-semibold text-gray-900">EducationWorld 2026</td>
  <td className="p-5 text-gray-700">
    #2 Private Engineering & Technology University in Maharashtra
  </td>
</tr>

<tr className="bg-slate-50">
  <td className="p-5 font-semibold text-gray-900">Business World 2025</td>
  <td className="p-5 text-gray-700">
    Top 5 B-Schools in West Zone; #22 Overall in India
  </td>
</tr>

<tr className="bg-white">
  <td className="p-5 font-semibold text-gray-900">Times Education Icons by TOI (2022)</td>
  <td className="p-5 text-gray-700">
    #1 Emerging Design University and #1 Emerging Management University
  </td>
</tr>

<tr className="bg-slate-50">
  <td className="p-5 font-semibold text-gray-900">Other Awards</td>
  <td className="p-5 text-gray-700">
    Excellence in Industry Collaboration (Times Now 2025); Best Institution Award (World Education Congress 2024 & 2025)
  </td>
</tr>

    </tbody>

  </table>

</div>
{/* CTA Button */}
<div className="flex justify-center mt-12">
  <button className="bg-indigo-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-indigo-700 transition">
    Explore ATLAS
  </button>
</div>

    </section>
  )
}

export default Rankings