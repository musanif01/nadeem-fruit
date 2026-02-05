'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Users, Heart } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream/80 to-cream" />

      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-apple-red/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 md:w-80 md:h-80 bg-leaf/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <motion.div
        className="relative z-10 text-center px-4 md:px-6 max-w-4xl mx-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="font-serif text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-800 mb-4 md:mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Where Kashmiri Farmers <br />
          <span className="text-apple-red">Trust Us With Their Harvest</span>
        </motion.h1>

        <motion.p
          className="text-base md:text-xl lg:text-2xl text-gray-600 mb-8 md:mb-10 max-w-3xl mx-auto font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          For over 20 years, Nadeem Fruit has been the trusted buyer for farming families in Kashmir Valley.
        </motion.p>

        <motion.div
          className="flex flex-row justify-center gap-8 md:gap-16 mb-8 md:mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Users className="text-apple-red w-5 h-5 md:w-6 md:h-6" />
              <span className="font-serif text-2xl md:text-4xl font-bold text-gray-800">1000+</span>
            </div>
            <p className="text-gray-500 text-xs md:text-sm">Farmer Partners</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Heart className="text-apple-red w-5 h-5 md:w-6 md:h-6" />
              <span className="font-serif text-2xl md:text-4xl font-bold text-gray-800">20+</span>
            </div>
            <p className="text-gray-500 text-xs md:text-sm">Years of Trust</p>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-apple-red text-white px-6 py-3 md:py-4 rounded-full font-medium hover:bg-apple-light transition-colors duration-300 text-center text-sm md:text-base"
          >
            Join Our Farmer Network
          </motion.a>
          <motion.a
            href="#legacy"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-white text-apple-red border-2 border-apple-red px-6 py-3 md:py-4 rounded-full font-medium hover:bg-cream transition-colors duration-300 text-center text-sm md:text-base"
          >
            Our Legacy
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="text-apple-red/40 w-6 h-6 md:w-8 md:h-8" />
      </motion.div>
    </section>
  )
}
