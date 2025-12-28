"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Scale, FileCheck, AlertCircle, Ban, Gavel, UserCheck } from 'lucide-react'

const PolicySection = ({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) => (
  <motion.section 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-16 last:mb-0"
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981]">
        {icon}
      </div>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
    </div>
    <div className="space-y-4 text-white/60 leading-relaxed text-sm">
      {children}
    </div>
  </motion.section>
)

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#10b981]/30">
      <Navbar />
      
      {/* Hero Section */}
      <div className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.1),transparent_50%)] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] text-[12px] font-bold mb-6 uppercase tracking-wider">
              Legal
            </span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Terms of <span className="text-[#10b981]">Service</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              Please read these terms carefully before using our platform. By using Autonity, you agree to these terms.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="pb-40 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white/[0.02] border border-white/10 rounded-[40px] p-8 md:p-16 backdrop-blur-sm relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Scale className="w-32 h-32 text-[#10b981]" />
            </div>

            <PolicySection title="Acceptance of Terms" icon={<FileCheck className="w-5 h-5" />}>
              <p>
                By accessing or using Autonity's services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
              </p>
              <p>
                We reserve the right to update or change these terms at any time without prior notice. Your continued use of the service after any such changes constitutes your acceptance of the new terms.
              </p>
            </PolicySection>

            <PolicySection title="User Conduct" icon={<UserCheck className="w-5 h-5" />}>
              <p>
                You agree to use our services only for lawful purposes and in a way that does not infringe the rights of, restrict or inhibit anyone else's use and enjoyment of the platform. Prohibited behavior includes:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Harassing or causing distress or inconvenience to any person</li>
                <li>Transmitting obscene or offensive content</li>
                <li>Disrupting the normal flow of dialogue within our services</li>
                <li>Attempting to gain unauthorized access to our systems</li>
              </ul>
            </PolicySection>

            <PolicySection title="Intellectual Property" icon={<Gavel className="w-5 h-5" />}>
              <p>
                The AI-generated code produced by our platform is subject to the licensing terms of the plan you have selected. Generally, you retain ownership of the code you generate, but Autonity retains ownership of the underlying models and platform technology.
              </p>
              <p>
                All trademarks, logos, and service marks displayed on the site are the property of Autonity or other third parties. You are not permitted to use these marks without our prior written consent.
              </p>
            </PolicySection>

            <PolicySection title="Termination" icon={<Ban className="w-5 h-5" />}>
              <p>
                We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
              </p>
              <p>
                Upon termination, your right to use the service will immediately cease. If you wish to terminate your account, you may simply discontinue using the service.
              </p>
            </PolicySection>

            <PolicySection title="Limitation of Liability" icon={<AlertCircle className="w-5 h-5" />}>
              <p>
                In no event shall Autonity, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Your access to or use of or inability to access or use the service</li>
                <li>Any conduct or content of any third party on the service</li>
                <li>Any content obtained from the service</li>
                <li>Unauthorized access, use or alteration of your transmissions or content</li>
              </ul>
            </PolicySection>

            <PolicySection title="Governing Law" icon={<Scale className="w-5 h-5" />}>
              <p>
                These terms shall be governed and construed in accordance with the laws of California, United States, without regard to its conflict of law provisions.
              </p>
              <p>
                Our failure to enforce any right or provision of these terms will not be considered a waiver of those rights. If any provision of these terms is held to be invalid or unenforceable by a court, the remaining provisions of these terms will remain in effect.
              </p>
            </PolicySection>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
