'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const stories = [
  {
    quote: "Before Nadeem Fruit, we never knew if we'd get fair prices. Now, they guarantee us the best rate in the market. Our children go to better schools because of this partnership.",
    author: "Abdul Rashid",
    village: "Baramulla",
    years: "Partner for 45 years",
  },
  {
    quote: "I was skeptical at first. But 35 years later, I'm still here. They've never cheated us, never delayed payment. This is rare in this business.",
    author: "Farooq Ahmed",
    village: "Shopian",
    years: "Partner for 35 years",
  },
  {
    quote: "When my father passed away, Nadeem Fruit stood by our family. They helped us continue the orchard. This trust is priceless.",
    author: "Imran Khán",
    village: "Gulmarg",
    years: "Partner for 50 years",
  },
]

export default function Stories() {
  return (
    <section id="stories" className="py-16 md:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-10 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-leaf-dark font-medium tracking-wider uppercase text-xs md:text-sm">Farmer Stories</span>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 mt-3 md:mt-4 mb-4 md:mb-6">
            Trusted by <span className="text-apple-red">Thousands of Families</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-2">
            Don&apos;t take our word for it. Hear from the farming families who have trusted us with their harvest for decades.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {stories.map((story, index) => (
            <motion.div
              key={story.author}
              className="bg-white rounded-xl md:rounded-2xl p-5 md:p-8 shadow-lg relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 * index, duration: 0.5 }}
              whileHover={{ y: -3 }}
            >
              <Quote className="text-apple-red/30 absolute top-4 left-4 w-6 h-6 md:w-8 md:h-8" />
              <div className="relative z-10 pl-8 md:pl-10">
                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4 md:mb-6 italic">
                  &quot;{story.quote}&quot;
                </p>
                <div className="border-t border-gray-100 pt-3 md:pt-4">
                  <p className="font-serif text-base md:text-lg font-bold text-gray-800">{story.author}</p>
                  <p className="text-leaf-dark text-xs md:text-sm">{story.village}</p>
                  <p className="text-gray-400 text-xs mt-0.5 md:mt-1">{story.years}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
