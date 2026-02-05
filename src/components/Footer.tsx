'use client'

import { motion } from 'framer-motion'
import { Instagram, Facebook, Twitter, MapPin } from 'lucide-react'

const footerLinks = {
  quickLinks: [
    { name: 'Home', href: '#home' },
    { name: 'Our Legacy', href: '#legacy' },
    { name: 'Farmer Stories', href: '#stories' },
    { name: 'Contact', href: '#contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 md:pt-20 pb-6 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.a
              href="#home"
              className="font-serif text-xl md:text-2xl font-bold text-white mb-4 block"
              whileHover={{ scale: 1.05 }}
            >
              Nadeem<span className="text-apple-red">Fruit</span>
            </motion.a>
            <p className="text-gray-400 leading-relaxed mb-4 text-sm md:text-base">
              Founded by <strong>Farooq Ahmad</strong> in Pachahar, Pulwama. 
              For over 20 years, we&apos;ve been the trusted buyer for Kashmiri farming families.
            </p>
            <p className="text-gray-400 text-xs md:text-sm mb-4">
              Best prices guaranteed. Full responsibility for farmers&apos; fruit.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="w-9 h-9 md:w-10 md:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-apple-red transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h4 className="font-serif text-base md:text-lg font-semibold mb-4 md:mb-6">Quick Links</h4>
            <ul className="space-y-2 md:space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-apple-red transition-colors duration-300 text-sm md:text-base"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="md:hidden lg:block"
          >
            <h4 className="font-serif text-base md:text-lg font-semibold mb-4 md:mb-6">Contact</h4>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-2 text-gray-400 text-sm md:text-base">
                <MapPin size={16} className="text-apple-red flex-shrink-0" />
                <span>Pachahar, Pulwama, Kashmir</span>
              </div>
              <p className="text-gray-400 text-sm md:text-base">hello@nadeemfruit.com</p>
              <p className="text-gray-400 text-sm md:text-base">+91 99064 56624</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="hidden md:block"
          >
            <h4 className="font-serif text-base md:text-lg font-semibold mb-4 md:mb-6">Contact</h4>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-2 text-gray-400 text-sm md:text-base">
                <MapPin size={16} className="text-apple-red flex-shrink-0" />
                <span>Pachahar, Pulwama, Kashmir</span>
              </div>
              <p className="text-gray-400 text-sm md:text-base">hello@nadeemfruit.com</p>
              <p className="text-gray-400 text-sm md:text-base">+91 99064 56624</p>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-gray-800 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-400 text-xs md:text-sm text-center md:text-left">
            © {new Date().getFullYear()} Nadeem Fruit. All rights reserved.
          </p>
          <div className="flex gap-4 md:gap-6 text-xs md:text-sm">
            <a href="#" className="text-gray-400 hover:text-apple-red transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-apple-red transition-colors duration-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
