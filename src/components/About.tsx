'use client'

import { motion } from 'framer-motion'
import { Users, Handshake, Home, MapPin } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-leaf-dark font-medium tracking-wider uppercase text-xs md:text-sm">Who We Are</span>
            <motion.h2
              className="font-serif text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 mt-3 md:mt-4 mb-4 md:mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              More Than a Buyer — <br />
              <span className="text-apple-red">A Trusted Partner</span>
            </motion.h2>

            <motion.div
              className="bg-white rounded-lg md:rounded-xl p-4 md:p-5 mb-4 md:mb-6 border-l-4 border-apple-red"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              <p className="text-xs md:text-sm text-gray-500 mb-1">Founded by</p>
              <p className="font-serif text-lg md:text-xl font-bold text-gray-800">Farooq Ahmad</p>
              <p className="text-xs md:text-sm text-leaf-dark flex items-center gap-1 mt-1">
                <MapPin size={14} className="md:w-[16px] md:h-[16px]" />
                Pachahar, Pulwama, Kashmir
              </p>
            </motion.div>

            <motion.p
              className="text-sm md:text-lg text-gray-600 leading-relaxed mb-4 md:mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              When a farmer hands us their harvest, they&apos;re trusting us with their family&apos;s livelihood. 
              That trust is sacred to us. For over 20 years, we&apos;ve honored that trust with fair dealings, 
              transparent weights, and guaranteed payments.
            </motion.p>
            <motion.p
              className="text-sm md:text-lg text-gray-600 leading-relaxed mb-6 md:mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
            >
              Many of our farmer partners have been with us for 10, 15, even 20 years. 
              That&apos;s the legacy we&apos;re proud of.
            </motion.p>

            <div className="grid grid-cols-3 gap-3 md:gap-6">
              {[
                { icon: Users, value: '1000+', label: 'Farmers' },
                { icon: Handshake, value: '20+', label: 'Years' },
                { icon: Home, value: '50+', label: 'Villages' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + 0.1 * index }}
                >
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <stat.icon className="text-apple-red w-4 h-4 md:w-5 md:h-5" />
                    <span className="font-serif text-lg md:text-2xl font-bold text-gray-800">{stat.value}</span>
                  </div>
                  <p className="text-gray-500 text-xs md:text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative order-first md:order-last"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl md:shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-apple-red/20 to-leaf/10" />
              <svg
                className="w-full h-full object-cover"
                viewBox="0 0 600 500"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <linearGradient id="skyGradient3" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#FFE4B5', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#F5DEB3', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
                <rect fill="url(#skyGradient3)" width="600" height="500" />
                <path
                  d="M0,380 Q100,350 200,370 Q300,390 400,360 Q500,330 600,350 L600,500 L0,500 Z"
                  fill="#8B7355"
                />
                <path
                  d="M0,420 Q150,400 300,410 T600,400 L600,500 L0,500 Z"
                  fill="#A0522D"
                />
                {[...Array(10)].map((_, i) => (
                  <g key={i}>
                    <rect
                      x={50 + i * 60}
                      y={380 - (i % 3) * 30}
                      width={30 + (i % 2) * 10}
                      height={40 + (i % 3) * 20}
                      fill="#8B4513"
                    />
                    <polygon
                      points={`${65 + i * 60},${360 - (i % 3) * 30} ${65 + i * 60},${330 - (i % 3) * 30} ${90 + i * 60},${360 - (i % 3) * 30}`}
                      fill="#654321"
                    />
                    <circle
                      cx={65 + i * 60}
                      cy={395 - (i % 3) * 30}
                      r={15}
                      fill="#A91B0D"
                      opacity={0.9 - (i % 3) * 0.2}
                    />
                  </g>
                ))}
                <circle cx="500" cy="100" r="50" fill="#FFD700" opacity="0.8" />
                {[...Array(8)].map((_, i) => (
                  <circle
                    key={i}
                    cx={100 + (i % 4) * 120}
                    cy={150 + Math.floor(i / 4) * 60}
                    r={8}
                    fill="#FFD700"
                    opacity={0.6 - (i % 2) * 0.2}
                  />
                ))}
                <text
                  x="300"
                  y="470"
                  textAnchor="middle"
                  fill="#5D4037"
                  fontSize="14"
                  fontFamily="serif"
                >
                  Trusted by Kashmiri Farmers Since 2005
                </text>
              </svg>
              <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8">
                <div className="glassmorphism-dark rounded-lg md:rounded-xl p-3 md:p-4">
                  <p className="font-serif text-sm md:text-lg text-white italic">
                    &quot;Nadeem Fruit has been buying our apples for years. They are family.&quot;
                  </p>
                  <p className="text-white/80 text-xs md:text-sm mt-1 md:mt-2">— Local Farmer, Pulwama</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
