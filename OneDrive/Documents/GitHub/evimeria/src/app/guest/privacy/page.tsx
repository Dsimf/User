"use client"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/*  Header */}

      {/* Hero Section */}
      <section className="relative h-80 bg-gradient-to-r from-orange-100 to-orange-200">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-lg text-gray-600">
              Your privacy matters to us. Learn how we collect, use, and protect your information.
            </p>
            <div className="mt-8 text-sm text-gray-500">Last updated: January 15, 2024</div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Information We Collect */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">1</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
            </div>
            <p className="text-gray-600 mb-4">
              We collect information you provide directly to us, such as when you create an account, make a purchase, or
              contact us for support. This includes:
            </p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Personal information (name, email address, phone number)
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Billing and shipping addresses
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Payment information (processed securely through third-party providers)
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Order history and preferences
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Communications with our customer service team
              </li>
            </ul>
            <p className="text-gray-600 mt-4">
              We also automatically collect certain information when you visit our website, including your IP address,
              browser type, device information, and browsing behavior.
            </p>
          </div>

          {/* How We Use Your Information */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">2</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
            </div>
            <p className="text-gray-600 mb-4">We use the information we collect to:</p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Process and fulfill your orders
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Provide customer support and respond to inquiries
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Send order confirmations and shipping updates
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Improve our products and services
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Send promotional emails and newsletters (with your consent)
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Prevent fraud and ensure security
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Comply with legal obligations
              </li>
            </ul>
          </div>

          {/* Sharing Your Information */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">3</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Sharing Your Information</h2>
            </div>
            <p className="text-gray-600 mb-4">
              We do not sell, trade, or rent your personal information to third parties. We may share your information
              only in the following circumstances:
            </p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                With service providers who help us operate our business (payment processors, shipping companies)
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                To comply with legal requirements or respond to legal requests
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                To protect our rights, property, or safety, or that of our users
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                In connection with a business transfer or merger
              </li>
            </ul>
            <p className="text-gray-600 mt-4">
              All third-party service providers are contractually bound to protect your information and use it only for
              the purposes we specify.
            </p>
          </div>

          {/* Data Protection & Security */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">4</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Data Protection & Security</h2>
            </div>
            <p className="text-gray-600 mb-4">
              We implement appropriate technical and organizational safeguards to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction. These measures include:
            </p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                SSL encryption for all data transmission
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Secure servers and databases
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Regular security audits and updates
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Limited access to personal information on a need-to-know basis
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Employee training on data protection procedures
              </li>
            </ul>
            <p className="text-gray-600 mt-4">
              While we strive to protect your information, no method of transmission over the Internet is 100% secure.
              We encourage you to use strong passwords and keep your account information confidential.
            </p>
          </div>

          {/* Your Rights */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">5</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Your Rights</h2>
            </div>
            <p className="text-gray-600 mb-4">You have the following rights regarding your personal information:</p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Access:</strong> Request a copy of the personal information we hold about you
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Correction:</strong> Request correction of inaccurate or incomplete information
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Deletion:</strong> Request deletion of your personal information (subject to legal requirements)
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Portability:</strong> Request transfer of your data to another service provider
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Opt-out:</strong> Unsubscribe from marketing communications at any time
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Supervision:</strong> Request deletion of how we process your information
              </li>
            </ul>
            <p className="text-gray-600 mt-4">
              To exercise any of these rights, please contact us using the information provided below.
            </p>
          </div>

          {/* Cookies & Tracking */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">6</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Cookies & Tracking</h2>
            </div>
            <p className="text-gray-600 mb-4">
              We use cookies and similar tracking technologies to enhance your browsing experience and analyze website
              traffic. Types of cookies we use include:
            </p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Essential cookies:</strong> Required for basic website functionality
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Performance cookies:</strong> Help us understand how visitors use our site
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Functional cookies:</strong> Remember your preferences and settings
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <strong>Marketing cookies:</strong> Used to deliver relevant advertisements
              </li>
            </ul>
            <p className="text-gray-600 mt-4">
              You can control cookies settings through your browser preferences. Note that disabling certain cookies may
              affect website functionality.
            </p>
          </div>
        </div>
      </section>

      {/* Questions Section */}
      <section className="py-16 bg-orange-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-lg p-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold">?</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Questions about our privacy policy?</h2>
            </div>
            <p className="text-gray-600 mb-6">
              If you have any questions about this Privacy Policy or how we handle your personal information, please
              don&apos;t hesitate to contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center text-gray-600">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                hr-admin@southernlogic.africa
              </div>
              <div className="flex items-center text-gray-600">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                +260 972 121 218
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
    </div>
  )
}
