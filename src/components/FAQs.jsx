import { useState } from 'react'


function FAQs() {

    const [openIndex, setOpenIndex] = useState(null)

    const faqs = [
  {
    question: "Is ATLAS SkillTech University recognised?",
    answer: "Yes. ATLAS was established in 2021 under Maharashtra state law and is recognised by UGC. It is also a member of the Association of Indian Universities."
  },
  {
    question: "Which programs can I apply for?",
    answer: "You can choose from undergraduate programs in business, design, technology and law (BBA, BSc, B.Des, B.Tech and BBA LLB), and postgraduate programs like the MBA with multiple specializations."
  },
  {
    question: "What are the eligibility criteria and entrance exams?",
    answer: "UG programs need 10+2 from a recognised board. B.Tech applicants need Physics and Maths, plus a valid CET, JEE or ATLAS uGDX score. MBA applicants can apply with CAT, XAT, MAT, CMAT, ATMA, NMAT, GMAT, a state CET or the ATLAS Aptitude Test."
  },
  {
    question: "What are the fees?",
    answer: "Fees depend on the program and specialization. Our admissions team will share the complete fee structure when you enquire, so you can plan with clarity."
  },
  {
    question: "Does ATLAS offer scholarships?",
    answer: "Yes. Need-based, merit-based, defence family and educator family scholarships are available, worth 5–15% of tuition fees. You can apply once your seat is confirmed."
  },
  {
    question: "What are the placement opportunities?",
    answer: "ATLAS has 500+ hiring partners and holds 1200+ on-campus interviews every semester. A dedicated career services team supports you with resumes, interview prep and industry connections."
  }
]
  return (
   <section
  id="faq"
  className="scroll-mt-24 px-6 md:px-10 pt-10 pb-20 bg-white"
>

      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-indigo-900 mb-5">
          Frequently Asked Questions
        </h2>
      </div>

      {/* FAQ Accordion */}
<div className="max-w-4xl mx-auto space-y-4">

  {faqs.map((faq, index) => (

    <div
      key={index}
      className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
    >

      {/* Question */}
      <button
        onClick={() =>
          setOpenIndex(openIndex === index ? null : index)
        }
        className="w-full flex items-center justify-between p-6 text-left font-semibold text-gray-900"
      >
        {faq.question}

        <span className="text-xl text-indigo-900">
          {openIndex === index ? "−" : "+"}
        </span>

      </button>

      {/* Answer */}
{openIndex === index && (
  <div className="px-6 pb-6 text-gray-700 leading-relaxed border-t border-gray-100 pt-4">
    {faq.answer}
  </div>
)}

    </div>

  ))}

</div>

    </section>
  )
}

export default FAQs
