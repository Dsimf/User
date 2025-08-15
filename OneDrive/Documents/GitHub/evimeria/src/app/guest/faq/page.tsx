"use client"
import { useState } from "react"

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const faqData = [
    {
      category: "Orders & Payments",
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h7M9 18h7"
          />
        </svg>
      ),
      questions: [
        {
          question: "How do I place an order?",
          answer:
            "Simply browse our products, add items to your cart, and follow the checkout process. You can pay securely using major credit cards, bank transfers, or other approved payment methods.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for larger orders. All payments are processed securely through our encrypted payment system.",
        },
      ],
    },
    {
      category: "Shipping & Delivery",
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01" />
        </svg>
      ),
      questions: [
        {
          question: "How long does shipping take?",
          answer:
            "Standard delivery takes 5-7 business days within Zambia and Zimbabwe. Express shipping is available for 2-3 business days. Custom products may require additional time for production.",
        },
        {
          question: "Do you ship internationally?",
          answer:
            "Currently, we ship within Zambia and Zimbabwe. International shipping is available for bulk orders - please contact us for a custom quote and shipping timeline.",
        },
      ],
    },
    {
      category: "Customization Services",
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3H5a2 2 0 00-2 2v12a4 4 0 004 4h2a2 2 0 002-2V5a2 2 0 00-2-2z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 9h6m-6 4h6m2 5l-8-8 8-8" />
        </svg>
      ),
      questions: [
        {
          question: "Can I customize products with my logo?",
          answer:
            "Yes! We offer logo printing, embroidery, and engraving services. Upload your logo during checkout or contact our design team for assistance with artwork preparation.",
        },
        {
          question: "What file formats do you accept for logos?",
          answer:
            "We accept PNG, JPG, PDF, AI, and EPS files. For best results, provide vector files (AI, EPS) with high resolution. Our design team can help optimize your artwork if needed.",
        },
      ],
    },
    {
      category: "Returns & Refunds",
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
      ),
      questions: [
        {
          question: "What is your return policy?",
          answer:
            "We offer 30-day returns for non-customized items in original condition. Customized products are only returnable if there's a manufacturing defect. Return shipping costs are the customer's responsibility.",
        },
        {
          question: "How do I request a refund?",
          answer:
            "Contact our support team with your order number and reason for return. We'll provide a return label and process your refund within 5-10 business days once we receive the items.",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}

      {/* Hero Section */}
      <section className="relative h-80 bg-gradient-to-r from-orange-50 to-orange-100">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
            <p className="text-lg text-gray-600 mb-8">
              Find answers to common questions about our products, services, and policies.
            </p>

          </div>
        </div>
      </section>
      <section className="py-8 bg-white">
         {/* Search Bar */}
            <div className="max-w-md mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for an answer..."
                  className="w-full px-4 py-3 pl-10 border text-gray-400 border-orange-300 rounded-full focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <svg
                  className="absolute left-3 top-3.5 w-5 h-5 text-orange-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {faqData.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="bg-orange-100 px-6 py-4 border-b border-orange-200">
                <div className="flex items-center">
                  <div className="mr-3">{category.icon}</div>
                  <h2 className="text-xl font-bold text-gray-900">{category.category}</h2>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {category.questions.map((item, questionIndex) => {
                  const globalIndex = categoryIndex * 10 + questionIndex
                  const isOpen = openItems.includes(globalIndex)

                  return (
                    <div key={questionIndex}>
                      <button
                        onClick={() => toggleItem(globalIndex)}
                        className="w-full px-6 py-4 text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-gray-900">{item.question}</h3>
                          <svg
                            className={`w-5 h-5 text-orange-500 transition-transform ${
                              isOpen ? "transform rotate-180" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Support Section */}
      <section className="py-16 bg-orange-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-black mb-4">Couldn&apos;t find what you were looking for?</h2>
          <p className="text-black text-lg mb-8">
            Our support team is here to help you with any questions or concerns you may have.
          </p>
          <button className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-3 rounded-lg font-medium transition-colors">
            Contact Our Support Team
          </button>
        </div>
      </section>

      {/* Footer */}
    </div>
  )
}
