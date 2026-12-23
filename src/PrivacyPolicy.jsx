
import { Link } from 'react-router-dom'

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-indigo-50">

      {/* Header */}
      <header className="bg-gradient-to-r from-slate-950 via-slate-900 to-[#481329] text-white px-6 md:px-10 py-8">
        <div className="max-w-5xl mx-auto">

          <Link
            to="/"
            className="text-sm text-rose-200 hover:text-white transition"
          >
            ← Back to Home
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold mt-8 mb-3">
            Terms of Use & Privacy Policy
          </h1>

          <p className="text-slate-300">
            Please read the following terms and policies carefully before
            using this website.
          </p>

        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 md:px-10 py-14">

        <div className="bg-white rounded-2xl shadow-lg border border-indigo-100 p-7 md:p-12">

          <div className="space-y-10 text-slate-700 leading-8">

            {/* Terms of Use */}
            <section>
              <h2 className="text-2xl font-bold text-indigo-900 mb-4">
                Terms of Use
              </h2>

              <p className="font-semibold text-slate-800 mb-4">
                Please read carefully before using the portal.
              </p>

              <p>
                By accessing and using this website, you accept these Terms
                of Use in full. If you do not agree, please do not use the
                website.
              </p>
            </section>

            {/* Website Overview */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                Website Overview
              </h2>

              <p className="mb-4">
                The website enables users to explore courses, colleges, and
                institutions. It assists users by providing information
                related to admissions and available study options. The website
                does not take applications or registrations on behalf of any
                educational institutions. By submitting details on the
                platform, users are requesting guidance and support from the
                team.
              </p>

              <div className="bg-indigo-50 border-l-4 border-indigo-800 p-5 rounded-r-lg">
                <p>
                  <strong className="text-indigo-900">Disclaimer:</strong>{" "}
                  This website acts solely as a marketing and information
                  service partner. All images, logos, and content displayed
                  on the platform are for illustrative and informational
                  purposes only and may not represent the actual attributes
                  of any college or university. The respective institutions
                  retain full rights to request modification or removal of
                  any content they deem inaccurate, outdated, or
                  misrepresentative.
                </p>
              </div>
            </section>

            {/* Eligibility */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                Eligibility
              </h2>

              <p>
                This website is intended for users who are at least 13 years
                of age. Users below this age are not permitted to access or
                use the platform. If we receive information of a user not
                meeting the minimum age, their data will be deleted.
              </p>
            </section>

            {/* Account Creation */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                Account Creation & Communications
              </h2>

              <p className="mb-4">
                By creating an account on this website, users agree to
                maintain the confidentiality of their credentials and are
                solely responsible for activities conducted through their
                account.
              </p>

              <p>
                Users agree to receive communications (via SMS, WhatsApp,
                Email, or Phone) about the colleges and courses they express
                interest in, as well as related offerings.
              </p>
            </section>

            {/* Privacy Policy */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                Privacy Policy
              </h2>

              <p className="mb-4">
                We respect your privacy and are committed to protecting your
                personal information. Information is collected through forms,
                user accounts, cookies, and usage tracking to personalize user
                experience and provide relevant recommendations. This may
                include personal and non-personal data such as educational
                interest, contact details, location, IP address, and browser
                information.
              </p>

              <div className="bg-rose-50 border-l-4 border-rose-800 p-5 rounded-r-lg">
                <p>
                  <strong className="text-rose-900">
                    Communication Consent:
                  </strong>{" "}
                  By submitting your details on this website, you explicitly
                  authorize us and provide your consent to be contacted via
                  phone call, SMS, WhatsApp, and/or email for informational
                  and promotional purposes, regardless of your DND (Do Not
                  Disturb) or NDNC (National Do Not Call) registration status.
                  This consent is considered valid as per TRAI regulations
                  and overrides any prior DND preferences until revoked by
                  you.
                </p>
              </div>
            </section>

            {/* Use of Data */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                Use of Collected Data
              </h2>

              <p className="mb-3">
                The data collected may be used for:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Sending updates about courses, admissions, and entrance tests.</li>
                <li>Providing personalized recommendations.</li>
                <li>Contacting users for feedback or support.</li>
                <li>Analytical purposes to improve services.</li>
                <li>Shared with partner institutions as applicable based on user interest.</li>
              </ul>

              <p className="mt-4">
                Users may receive promotional or transactional communications
                based on their preferences. Consent for communication is valid
                for up to 365 days from registration and can be withdrawn
                anytime by contacting us.
              </p>
            </section>

            {/* Opting Out */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                Opting Out
              </h2>

              <p>
                Users can opt out of receiving promotional messages at any
                time by clicking the “unsubscribe” link in emails. Please
                allow a few days for the opt-out request to be fully processed.
              </p>
            </section>

            {/* External Links */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                External Links
              </h2>

              <p>
                This website may include links to third-party websites. We are
                not responsible for the content or reliability of any external
                websites. Users are advised to independently verify the
                information before taking any decisions based on third-party
                content.
              </p>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                Intellectual Property
              </h2>

              <p>
                All content on this website—including layouts, text, images,
                and software—is the property of the platform unless otherwise
                stated. Use of any content for commercial purposes is prohibited
                without prior written permission.
              </p>
            </section>

            {/* Payments */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                Payments & Refunds
              </h2>

              <p>
                All payments made through the platform are handled by
                third-party payment gateways. The website is not responsible
                for any payment failures or discrepancies. Refunds, if
                applicable, will only be considered for excess payments
                against the number of applications submitted and are subject
                to internal review.
              </p>
            </section>

            {/* Policy Updates */}
            <section>
              <h2 className="text-xl font-bold text-indigo-900 mb-3">
                Policy Updates
              </h2>

              <p>
                These terms and the privacy policy may be updated from time
                to time. Continued use of the platform indicates acceptance
                of any changes made.
              </p>
            </section>

          </div>

          {/* Back to Home */}
          <div className="border-t border-slate-200 mt-12 pt-8 text-center">
            <Link
              to="/"
              className="inline-block bg-indigo-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-800 transition duration-300"
            >
              Back to Home
            </Link>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-center py-6 text-sm">
        © 2026 ATLAS SkillTech University. All Rights Reserved.
      </footer>

    </div>
  )
}

export default PrivacyPolicy
