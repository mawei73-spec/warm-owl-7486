'use client'

import { useState } from 'react'

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqSectionProps {
  heading?: string
  questions?: FaqItem[]
}

export default function FaqSection({
  heading = 'Frequently Asked Questions',
  questions = [
    { question: 'What is this promotion?', answer: 'This is an exciting new promotion for our users.' },
    { question: 'How do I participate?', answer: 'Simply click the CTA button to get started.' },
    { question: 'When does it end?', answer: 'Check the promotion page for specific dates.' },
  ],
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="px-6 py-16 bg-layer-1">
      <div className="max-w-3xl mx-auto">
        {heading && (
          <h2 className="text-3xl font-bold text-text-primary text-center mb-10">{heading}</h2>
        )}
        <div className="space-y-3">
          {questions.map((faq, index) => (
            <div key={index} className="bg-layer-2 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="text-text-primary font-medium">{faq.question}</span>
                <span className="text-text-secondary text-xl">
                  {openIndex === index ? '-' : '+'}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-text-secondary text-sm">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
