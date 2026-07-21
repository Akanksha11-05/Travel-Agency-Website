import React from 'react'

const NewsLetter = () => {
  return (
  <section className="py-20 bg-slate-100">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold text-blue-900">
            Stay Updated
          </h2>

          <p className="mt-4 text-gray-600">
            Subscribe to receive exclusive travel deals and exciting offers.
          </p>

          <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">

            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-4 rounded-full w-full md:w-96 outline-none shadow-lg"
            />

            <button className="bg-blue-900 text-white px-8 py-4 rounded-full hover:bg-blue-700 duration-300">
              Subscribe
            </button>

          </div>

        </div>

      </section>
  )
}

export default NewsLetter