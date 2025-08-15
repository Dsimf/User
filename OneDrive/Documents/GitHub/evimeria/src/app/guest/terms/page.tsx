"use client"
export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/*  Header */}

      {/* Hero Section */}
      <section className="relative h-80 bg-gradient-to-r from-orange-100 to-orange-200">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
            <p className="text-lg text-gray-600">
              Please read these terms carefully before using our website or services.
            </p>
            <div className="mt-8 text-sm text-gray-500">Last updated: January 15, 2024</div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Acceptance of Terms */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">1</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Acceptance of Terms</h2>
            </div>
            <p className="text-gray-600 mb-4">
              By accessing and using the Evimeria website and services, you acknowledge that you have read, understood,
              and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our
              website or services.
            </p>
            <p className="text-gray-600">
              These terms apply to all visitors, users, and others who access or use our service, including customers
              who purchase products from our website.
            </p>
          </div>

          {/* Products & Services */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">2</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Products & Services</h2>
            </div>
            <p className="text-gray-600 mb-4">
              Evimeria offers promotional and branded products including custom apparel, accessories, corporate gifts,
              and event merchandise. Product descriptions, images, and specifications are provided for informational
              purposes and may vary from actual products.
            </p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Product availability is subject to change without notice
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Colors and designs may vary slightly from images and mockups
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Custom products are made to order and specifications provided by the customer
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                We reserve the right to discontinue products at any time
              </li>
            </ul>
          </div>

          {/* Orders & Payments */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">3</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Orders & Payments</h2>
            </div>
            <p className="text-gray-600 mb-4">
              When you place an order with us, you are making an offer to purchase our products. We accept various
              payment methods including credit cards, bank transfers, and other approved payment services.
            </p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Prices are listed in USD unless otherwise specified
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Payment is required before order processing begins
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Order confirmation will be sent via email
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                We reserve the right to cancel orders for any reason
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Bulk orders may require additional verification
              </li>
            </ul>
          </div>

          {/* Shipping & Delivery */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">4</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Shipping & Delivery</h2>
            </div>
            <p className="text-gray-600 mb-4">
              We ship to locations within Zambia and Zimbabwe. Delivery times vary based on product type, customization
              requirements, and shipping location.
            </p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Standard delivery: 5-7 business days
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Custom products: 10-14 business days
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Expedited shipping available for additional cost
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Delivery times are estimates and not guaranteed
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Risk of loss passes to customer upon delivery
              </li>
            </ul>
          </div>

          {/* Returns & Refunds */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">5</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Returns & Refunds</h2>
            </div>
            <p className="text-gray-600 mb-4">
              We want you to be satisfied with your purchase. Returns and exchanges are accepted under specific
              conditions. Custom products are only returnable if there is a manufacturing defect.
            </p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Non-custom items may be returned within 30 days
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Items must be unused and in original packaging
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Customer pays return shipping costs
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Refunds processed within 5-10 business days
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
              Restocking costs may apply to customer&apos;s responsibility
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Damaged items will be replaced at no charge
              </li>
            </ul>
          </div>

          {/* User Responsibilities */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">6</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">User Responsibilities</h2>
            </div>
            <p className="text-gray-600 mb-4">As a user of our website and services, you agree to:</p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Provide accurate and truthful information
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Maintain the security of your account credentials
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Use our services only for lawful purposes
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Respect intellectual property rights
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Not interfere with or disrupt our services
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Comply with all applicable laws and regulations
              </li>
            </ul>
          </div>

          {/* Limitation of Liability */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">7</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Limitation of Liability</h2>
            </div>
            <p className="text-gray-600 mb-4">
              Evimeria&apos;s liability is limited to the maximum extent permitted by law. We are not liable for:
            </p>
            <ul className="space-y-2 text-gray-600 ml-6">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Indirect, incidental, or consequential damages
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Loss of profits, data, or business opportunities
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Damages arising from third-party services
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Force majeure events beyond our control
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                Changes in delivery or service interruptions
              </li>
            </ul>
            <p className="text-gray-600 mt-4">
              Our total liability shall not exceed the amount paid by the specific product or service in question.
            </p>
          </div>

          {/* Changes to Terms */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">8</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Changes to Terms</h2>
            </div>
            <p className="text-gray-600 mb-4">
              We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately
              upon posting on our website. Your continued use of our services after changes are posted constitutes
              acceptance of the new terms.
            </p>
            <p className="text-gray-600">
              We encourage you to review these terms periodically to stay informed of any updates. Significant changes
              will be communicated via email to registered users.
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
              <h2 className="text-2xl font-bold text-gray-900">Questions About These Terms?</h2>
            </div>
            <p className="text-gray-600 mb-6">
              If you have any questions about these terms, please contact us before using our services. We&apos;re here to
              help clarify any concerns you may have.
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
    </div>
  )
}
