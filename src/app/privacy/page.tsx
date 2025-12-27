"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Lock, Eye, FileText, ChevronRight } from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

const Section = ({ title, children, icon: Icon }: { title: string, children: React.ReactNode, icon: any }) => (
  <motion.section 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-16 last:mb-0"
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="w-10 h-10 rounded-xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center">
        <Icon className="w-5 h-5 text-[#10b981]" />
      </div>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
    </div>
    <div className="space-y-4 text-white/60 leading-relaxed pl-14">
      {children}
    </div>
  </motion.section>
)

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30">
      <Navbar />

      <section className="pt-48 pb-24 px-6 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-[#10b981]/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-[#10b981]/5 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-24"
          >
            <div className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 px-4 py-1.5 rounded-full mb-8">
              <Shield className="w-4 h-4 text-[#10b981]" />
              <span className="text-[13px] font-medium text-[#10b981]">Privacy Matters</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              Privacy <span className="text-[#10b981]">Policy</span>
            </h1>
            <p className="text-xl text-white/40 max-w-2xl mx-auto leading-relaxed">
              Last updated: December 27, 2025. We care about your data and want to be transparent about how we use it.
            </p>
          </motion.div>

          <div className="bg-[#121212]/50 border border-white/5 rounded-[40px] p-8 md:p-16 backdrop-blur-xl">
            <Section title="Information We Collect" icon={Eye}>
              <p>
                We collect information that you provide directly to us when you create an account, use our AI tools, or communicate with us. This may include:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Account information (name, email, password)</li>
                <li>Usage data (how you interact with our AI and platform)</li>
                <li>Technical data (IP address, browser type, device information)</li>
                <li>Code snippets and prompts you provide to the AI for processing</li>
              </ul>
            </Section>

            <Section title="How We Use Your Data" icon={Lock}>
              <p>
                The information we collect is used to provide, maintain, and improve our services. Specifically, we use it to:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Personalize your experience and AI responses</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices, updates, and security alerts</li>
                <li>Monitor and analyze trends, usage, and activities</li>
                <li>Train our models (unless you opt-out in your settings)</li>
              </ul>
            </Section>

            <Section title="Data Security" icon={Shield}>
              <p>
                We take the security of your data seriously. NextAi uses industry-standard encryption and security protocols to protect your information.
              </p>
              <p>
                Our infrastructure is SOC2 compliant, and we perform regular security audits to ensure your code and personal data remain private and secure.
              </p>
            </Section>

            <Section title="Your Rights" icon={FileText}>
              <p>
                Depending on your location, you may have certain rights regarding your personal data:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>The right to access the data we hold about you</li>
                <li>The right to request deletion of your personal data</li>
                <li>The right to object to or restrict processing of your data</li>
                <li>The right to data portability</li>
              </ul>
            </Section>

            <Section title="Changes to This Policy" icon={ChevronRight}>
              <p>
                We may update this Privacy Policy from time to time. If we make significant changes, we will notify you through the platform or via email.
              </p>
              <p>
                Your continued use of NextAi after any changes indicates your acceptance of the new Privacy Policy.
              </p>
            </Section>

            <div className="mt-24 pt-12 border-t border-white/5 text-center">
              <p className="text-white/40 mb-6 italic">
                Have questions about our privacy practices?
              </p>
              <a 
                href="mailto:privacy@nextai.com"
                className="inline-flex items-center gap-2 text-[#10b981] font-bold hover:underline"
              >
                privacy@nextai.com
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
