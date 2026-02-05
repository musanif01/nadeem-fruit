'use client'

import { motion } from 'framer-motion'
import { Wallet, Shield, Truck, CheckCircle } from 'lucide-react'

const commitments = [
  {
    icon: Wallet,
    title: 'Best Market Prices',
    description: 'We guarantee the highest prices in the market. Our farmers never get less than what their fruit is worth.',
  },
  {
    icon: Shield,
    title: 'Full Responsibility',
    description: 'Once we take your fruit, it\'s our responsibility. Any loss or damage is ours, not yours.',
  },
  {
    icon: CheckCircle,
    title: 'Guaranteed Payment',
    description: 'No waiting, no deductions. Your payment is guaranteed once the deal is made.',
  },
  {
    icon: Truck,
    title: 'Free Transport',
    description: 'We arrange and pay for transportation from your orchard to our collection center.',
  },
]

export default function Sourcing() {
  return (
    <section id="sourcing" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-10 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-leaf-dark font-medium tracking-wider uppercase text-xs md:text-sm">Our Commitment</span>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 mt-3 md:mt-4 mb-4 md:mb-6">
            Your Fruit, <span className="text-apple-red">Our Responsibility</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-2">
            When you sell to Nadeem Fruit, you don&apos;t just get a buyer — you get a partner who protects your interests.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {commitments.map((item, index) => (
            <motion.div
              key={item.title}
              className="bg-cream rounded-xl md:rounded-2xl p-4 md:p-6 hover:shadow-xl transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-apple-red/10 rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:bg-apple-red transition-colors duration-300">
                <item.icon className="w-6 h-6 md:w-7 md:h-7 text-apple-red group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-base md:text-xl font-bold text-gray-800 mb-2 md:mb-3">{item.title}</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 md:mt-16 bg-gradient-to-r from-apple-red to-apple-light rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Ccircle cx=%2750%27 cy=%2750%27 r=%272%27 fill=%27white%27 opacity=%270.1%27/%3E%3C/svg%3E')] opacity-50" />
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 text-center">
            <div className="flex flex-col items-center">
              <span className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1 md:mb-2">100%</span>
              <p className="text-white/80 text-sm md:text-base">Transparent Weighing</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1 md:mb-2">Best</span>
              <p className="text-white/80 text-sm md:text-base">Market Rates Guaranteed</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1 md:mb-2">Zero</span>
              <p className="text-white/80 text-sm md:text-base">Risk for Farmers</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
