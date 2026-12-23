

import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'

import 'swiper/css'

function Courses() {
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  return (
    <section
  id="programs"
  className="px-10 pt-6 pb-20 bg-white scroll-mt-24"
>
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-indigo-900 mb-5">
          Programs designed around where you want to go
        </h2>

        <p className="text-lg text-blue-900 leading-relaxed max-w-3xl mx-auto">
          Pick your school, pick your path. Every program mixes classroom learning
          with live projects and industry exposure.
        </p>
      </div>

      {/* Course Carousel */}
      <div className="relative">

        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => {
            setTimeout(() => {
              if (swiper.destroyed) return

              swiper.params.navigation.prevEl = prevRef.current
              swiper.params.navigation.nextEl = nextRef.current

              swiper.navigation.destroy()
              swiper.navigation.init()
              swiper.navigation.update()
            })
          }}
          spaceBetween={30}
          slidesPerView={3}
          slidesOffsetBefore={45}
          slidesOffsetAfter={45}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          className="!pb-4 courses-swiper"
        >

          {/* B.Des Card */}
          <SwiperSlide>
            <div className="h-full min-h-[430px] w-full bg-white p-7 rounded-xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">B.Des</h3>
              <p className="text-sm font-semibold text-indigo-800 mb-5">Undergraduate | 4 Years</p>

              <div className="mb-5">
                <h4 className="font-bold text-gray-900 mb-2">Eligibility</h4>
                <p className="text-gray-700 leading-relaxed text-sm">10+2 or equivalent</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Specializations</h4>
                <p className="text-gray-700 leading-relaxed text-sm">
                  Product Design, Communication Design & New Media, Fashion Design &
                  Technology, Fashion Brand Management, Fashion Communication & Styling,
                  Interior Design & Built Environment, Animation, VFX & Gaming, Service &
                  Experience Design, Strategic Design & Innovation Management, Health &
                  Care Design, Luxury Brand Strategy, Accessory Design & Craft.
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* BBA Card */}
          <SwiperSlide>
            <div className="h-full min-h-[430px] w-full bg-white p-7 rounded-xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">BBA (Hons.)</h3>
              <p className="text-sm font-semibold text-indigo-800 mb-5">Undergraduate | 3–4 Years</p>

              <div className="mb-5">
                <h4 className="font-bold text-gray-900 mb-2">Eligibility</h4>
                <p className="text-gray-700 leading-relaxed text-sm">10+2 from a recognised board</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Specializations</h4>
                <p className="text-gray-700 leading-relaxed text-sm">
                  Marketing, Finance, Business Analytics, Digital Branding &
                  Advertising, AI & Emerging Technologies, Business Psychology,
                  International Accounting & Finance with ACCA.
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* B.Tech Card */}
          <SwiperSlide>
            <div className="h-full min-h-[430px] w-full bg-white p-7 rounded-xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">B.Tech</h3>
              <p className="text-sm font-semibold text-indigo-800 mb-5">Undergraduate | 4 Years</p>

              <div className="mb-5">
                <h4 className="font-bold text-gray-900 mb-2">Eligibility</h4>
                <p className="text-gray-700 leading-relaxed text-sm">
                  10+2 with Physics, Maths and Chemistry/Electronics/Computers,
                  plus valid CET/JEE/ATLAS uGDX test score.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Specializations</h4>
                <p className="text-gray-700 leading-relaxed text-sm">
                  CS (AI & ML), CS (AI & Robotics), CS (AI & Data Science),
                  IT (AI & Cybersecurity), Quantum Technology, Semiconductor
                  Technology, Design Engineering, AI Engineering & Intelligent Products.
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* MBA Card */}
          <SwiperSlide>
            <div className="h-full min-h-[430px] w-full bg-white p-7 rounded-xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">MBA</h3>
              <p className="text-sm font-semibold text-indigo-800 mb-5">Postgraduate | 2 Years</p>

              <div className="mb-5">
                <h4 className="font-bold text-gray-900 mb-2">Eligibility</h4>
                <p className="text-gray-700 leading-relaxed text-sm">
                  Bachelor's degree [confirm]; CAT/XAT/MAT/CMAT/ATMA/NMAT/GMAT,
                  any state CET or the ATLAS Aptitude Test.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Specializations</h4>
                <p className="text-gray-700 leading-relaxed text-sm">
                  Marketing, Finance, Business Analytics, Digital Marketing &
                  Advertising, Entrepreneurship, FinTech, Human Capital Management,
                  Operations, Financial Planning & Applied Finance, Investment Banking.
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* BSc Card */}
          <SwiperSlide>
            <div className="h-full min-h-[430px] w-full bg-white p-7 rounded-xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">BSc (Hons.)</h3>
              <p className="text-sm font-semibold text-indigo-800 mb-5">Undergraduate | 3–4 Years</p>

              <div className="mb-5">
                <h4 className="font-bold text-gray-900 mb-2">Eligibility</h4>
                <p className="text-gray-700 leading-relaxed text-sm">10+2 from a recognised board</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Specializations</h4>
                <p className="text-gray-700 leading-relaxed text-sm">
                  Finance; Economics & Data Analytics.
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* BBA LLB Card */}
          <SwiperSlide>
            <div className="h-full min-h-[430px] w-full bg-white p-7 rounded-xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">BBA LLB (Hons.)</h3>
              <p className="text-sm font-semibold text-indigo-800 mb-5">Undergraduate (Integrated) | 5 Years</p>

              <div className="mb-5">
                <h4 className="font-bold text-gray-900 mb-2">Eligibility</h4>
                <p className="text-gray-700 leading-relaxed text-sm">10+2 from a recognised board</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Specializations</h4>
                <p className="text-gray-700 leading-relaxed text-sm">Business Law.</p>
              </div>
            </div>
          </SwiperSlide>

          {/* PhD Card */}
          <SwiperSlide>
            <div className="h-full min-h-[430px] w-full bg-white p-7 rounded-xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">PhD</h3>
              <p className="text-sm font-semibold text-indigo-800 mb-5">
                Doctoral Programme | Duration to be confirmed
              </p>

              <div className="mb-5">
                <h4 className="font-bold text-gray-900 mb-2">Eligibility</h4>
                <p className="text-gray-700 leading-relaxed text-sm">[Confirm]</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Specializations</h4>
                <p className="text-gray-700 leading-relaxed text-sm">[Confirm]</p>
              </div>
            </div>
          </SwiperSlide>

        </Swiper>

        {/* Previous Arrow */}
        <button
          ref={prevRef}
          type="button"
          aria-label="Previous courses"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10
          w-11 h-11 flex items-center justify-center
          bg-slate-100 text-indigo-900 rounded-md
          hover:bg-indigo-100 transition-all duration-300 shadow-sm"
        >
          <span className="text-xl font-medium leading-none">‹</span>
        </button>

        {/* Next Arrow */}
        <button
          ref={nextRef}
          type="button"
          aria-label="Next courses"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10
          w-11 h-11 flex items-center justify-center
          bg-slate-100 text-indigo-900 rounded-md
          hover:bg-indigo-100 transition-all duration-300 shadow-sm"
        >
          <span className="text-xl font-medium leading-none">›</span>
        </button>

      </div>

      {/* Course Section Buttons */}
      <div className="flex flex-wrap justify-center gap-5 mt-12">

        <button
          type="button"
          className="border-2 border-indigo-900 text-indigo-900 px-8 py-3 rounded-md font-semibold hover:bg-indigo-900 hover:text-white transition duration-300"
        >
          Download Brochure
        </button>

        <button
          type="button"
          className="bg-indigo-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-indigo-700 transition duration-300"
        >
          Apply Now
        </button>

      </div>

    </section>
  )
}

export default Courses
