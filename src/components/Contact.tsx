'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Phone, MapPin, Clock, Handshake } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-leaf-dark font-medium tracking-wider uppercase text-xs md:text-sm">Get Started</span>
            <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 mt-3 md:mt-4 mb-4 md:mb-6">
              Start Selling <span className="text-apple-red">With Confidence</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              Ready to partner with a buyer you can trust? Reach out to us today. 
              We welcome farmers from all across Kashmir Valley.
            </p>

            <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
              {[
                { icon: Phone, label: 'Call Us', value: '+91 99064 56624', sub: 'Available 6 AM - 9 PM' },
                { icon: MapPin, label: 'Visit Us', value: 'Pachahar, Pulwama, Kashmir', sub: 'Near Main Market' },
                { icon: Clock, label: 'Working Hours', value: 'Mon - Sat: 6 AM - 8 PM', sub: 'Sunday: By Appointment' },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-3 md:gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + 0.1 * index }}
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-apple-red/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 md:w-5 md:h-5 text-apple-red" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 text-sm md:text-base">{item.label}</p>
                    <p className="text-gray-600 text-sm md:text-base">{item.value}</p>
                    <p className="text-gray-400 text-xs md:text-sm">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="p-4 md:p-5 bg-leaf/10 rounded-xl border border-leaf/20 mb-4 md:mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-start gap-3">
                <Handshake className="text-leaf-dark w-5 h-5 md:w-6 md:h-6 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-800 text-sm md:text-base">First time selling?</p>
                  <p className="text-gray-600 text-xs md:text-sm">Visit us with your fruit sample. We&apos;ll give you the best market rate on the spot.</p>
                </div>
              </div>
            </motion.div>

            <motion.a
              href="https://wa.me/919906456624"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 md:px-6 md:py-4 rounded-full font-medium hover:bg-[#20BD5A] transition-colors duration-300 text-sm md:text-base"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-xl">
              <h3 className="font-serif text-xl md:text-2xl font-bold text-gray-800 mb-5 md:mb-6">Send Us a Message</h3>
              <div className="space-y-4 md:space-y-5">
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Your Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-cream border-0 focus:ring-2 focus:ring-apple-red/20 focus:outline-none transition-all duration-300 text-sm md:text-base"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl bg-cream border-0 focus:ring-2 focus:ring-apple-red/20 focus:outline-none transition-all duration-300 text-sm md:text-base"
                    placeholder="Your contact number"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Village/Location
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-cream border-0 focus:ring-2 focus:ring-apple-red/20 focus:outline-none transition-all duration-300 text-sm md:text-base"
                    placeholder="Where is your orchard?"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-cream border-0 focus:ring-2 focus:ring-apple-red/20 focus:outline-none transition-all duration-300 resize-none text-sm md:text-base"
                    placeholder="Tell us about your fruit or any questions..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-apple-red text-white py-3 md:py-4 rounded-xl font-medium hover:bg-apple-light transition-colors duration-300 text-sm md:text-base"
                >
                  Send Message
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
