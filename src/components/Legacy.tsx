'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Clock, TrendingUp, Heart } from 'lucide-react'

export default function Legacy() {
  const milestones = [
    {
      title: 'The Beginning',
      description: 'Farooq Ahmad started Nadeem Fruit in Pachahar, Pulwama with a simple promise to farmers: honest prices, guaranteed payments.',
    },
    {
      title: 'Growing Trust',
      description: 'Expanded to 200+ farmer partners. Became known as the most reliable buyer in Pulwama district.',
    },
    {
      title: 'Expanding Reach',
      description: 'Extended our network to 500+ farmers across Pulwama, Shopian, and Anantnag districts.',
    },
    {
      title: 'Today',
      description: '1000+ farmer families trust us. Two decades of commitment to Kashmiri farming community.',
    },
  ]

  return (
    <section id="legacy" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-leaf-dark font-medium tracking-wider uppercase text-xs md:text-sm">Our Legacy</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mt-3 md:mt-4 mb-4 md:mb-6">
            <span className="text-apple-red">20+ Years</span> of Earned Trust
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-2">
            Since 2005, Nadeem Fruit has been more than a buyer — we&apos;ve been a partner to Kashmiri farming families. 
            Founded by <strong>Farooq Ahmad</strong> in Pachahar, Pulwama, our reputation is built on keeping our word.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-20">
          {[
            { icon: ShieldCheck, title: 'Fair Pricing', desc: 'Best market rates, guaranteed' },
            { icon: Clock, title: 'Guaranteed Payment', desc: 'No delays, no deductions' },
            { icon: TrendingUp, title: 'Market Access', desc: 'Best rates across all seasons' },
            { icon: Heart, title: 'Farmer First', desc: 'Your success is our priority' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="bg-cream rounded-xl md:rounded-2xl p-4 md:p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              whileHover={{ y: -3 }}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-apple-red/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <item.icon className="w-6 h-6 md:w-7 md:h-7 text-apple-red" />
              </div>
              <h3 className="font-serif text-base md:text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-xs md:text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.title}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 * index, duration: 0.5 }}
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-apple-red rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full" />
              </div>
              <h4 className="font-serif text-base md:text-lg font-bold text-gray-800 mb-2">{milestone.title}</h4>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed px-2">{milestone.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
