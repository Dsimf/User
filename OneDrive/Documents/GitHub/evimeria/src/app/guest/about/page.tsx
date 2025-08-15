// app/about/page.tsx
"use client" 
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">

      <section
        className="relative min-h-[500px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/guest/marketers-collaborate-to-develop-brand-essence (1).jpg')" }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full min-h-[500px] flex items-center">
          <div className="text-white max-w-lg">
            <h1 className="text-4xl font-bold mb-4">Who We Are</h1>
<p className="text-lg mb-6 opacity-90">
  Evimeria &mdash; Bringing your brand to life with quality promotional products.
</p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded font-medium">
              Discover Our Story
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="relative -ml-4 lg:-ml-64 ">
              <Image
                src="/images/guest/shutterstock_2475089495.webp"
                alt="Team collage"
                width={400}
                height={400}
                className="rounded-lg object-cover w-full h-100"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">Our Story</h2>
              <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
                <p>
                  Founded with a passion for helping businesses make lasting impressions, Evimeria has been at the
                  forefront of promotional products for over a decade. We believe that every brand has a unique story to
                  tell.
                </p>
                <p>
                  Our mission is simple: to provide high-quality promotional products that help businesses connect with
                  their audience and build meaningful relationships. From custom apparel to branded accessories, we
                  bring your vision to life.
                </p>
                <div className="bg-orange-50 border-l-4 border-orange-500 p-4 my-6">
                  <p className="text-orange-600 font-medium">&quot;Your brand, everywhere.&quot;</p>
                </div>
                <p>
                  Today, we serve thousands of businesses worldwide, helping them amplify their brand presence through
                  thoughtfully crafted promotional products that make a difference.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-orange-500"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-3">Quality</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We never compromise on quality. Every product meets our rigorous standards.
                </p>
              </div>
            </div>
            <div className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-orange-500"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-3">Reliability</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Count on us for timely delivery and consistent service experience.
                </p>
              </div>
            </div>
            <div className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-orange-500"
                  >
                    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.25.5 2.5 1.5 3.5.8.8 1.3 1.5 1.5 2.5" />
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M10 18a2 2 0 1 0 0 4h4a2 2 0 1 0 0-4" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-3">Creativity</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Innovative solutions that make your brand stand out from the crowd.
                </p>
              </div>
            </div>
            <div className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-orange-500"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-3">Customer Service</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Your success is our priority. We&apos;re here to support you every step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet the Team</h2>
            <p className="text-gray-600">The passionate people behind Evimeria</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Image
                src="/images/guest/827b6d513314e805c527f31bd35d382e.jpg"
                alt="Sarah Johnson"
                width={200}
                height={200}
                className="w-80 h-60 rounded-lg object-cover mx-auto mb-4"
              />
              <h3 className="font-bold text-gray-900">Sarah Johnson</h3>
              <p className="text-gray-600 text-sm">CEO & Founder</p>
            </div>
            <div className="text-center">
              <Image
                src="/images/guest/images (4).jpeg"
                alt="Mike Chen"
                width={200}
                height={200}
                className="w-80 h-60 rounded-lg object-cover mx-auto mb-4"
              />
              <h3 className="font-bold text-gray-900">Mike Chen</h3>
              <p className="text-gray-600 text-sm">Creative Director</p>
            </div>
            <div className="text-center">
              <Image
                src="/images/guest/images (3).jpeg"
                alt="Emma Rodriguez"
                width={200}
                height={200}
                className="w-80 h-60 rounded-lg object-cover mx-auto mb-4"
              />
              <h3 className="font-bold text-gray-900">Emma Rodriguez</h3>
              <p className="text-gray-600 text-sm">Operations Manager</p>
            </div>
            <div className="text-center">
              <Image
                src="/images/guest/Team-Headshot-Photography-Example-1.webp"
                alt="Alex Thompson"
                width={200}
                height={200}
                className="w-80 h-60 rounded-lg object-cover mx-auto mb-4"
              />
              <h3 className="font-bold text-gray-900">Alex Thompson</h3>
              <p className="text-gray-600 text-sm">Customer Success</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-orange-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-black mb-4">Ready to Bring Your Brand to Life?</h2>
          <p className="text-black text-lg mb-8">
            Join thousands of businesses who trust Evimeria for their promotional product needs. Let&apos;s create something
            amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-2 rounded font-medium">
              Shop Now
            </button>
            <button className="border-white text-white hover:bg-white hover:text-orange-500 px-8 py-2 bg-transparent rounded font-medium">
              Contact Us
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}
