"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Shield, Lock, Eye, FileText, Bell, Globe } from 'lucide-react'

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

export default function PrivacyPage() {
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
              Privacy <span className="text-[#10b981]">Policy</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              Last updated: December 28, 2025. We care about your privacy and are committed to protecting your personal data.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="pb-40 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white/[0.02] border border-white/10 rounded-[40px] p-8 md:p-16 backdrop-blur-sm relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Shield className="w-32 h-32 text-[#10b981]" />
            </div>

            <PolicySection title="Introduction" icon={<FileText className="w-5 h-5" />}>
              <p>
                Welcome to Autonity. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our AI-powered coding platform.
              </p>
              <p>
                By using our services, you consent to the data practices described in this policy. If you do not agree with the terms of this privacy policy, please do not access the site or our services.
              </p>
            </PolicySection>

            <PolicySection title="Information We Collect" icon={<Eye className="w-5 h-5" />}>
              <p>
                We collect information that you provide directly to us, such as when you create an account, use our code generation tools, or contact support. This may include:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Account credentials (name, email, password)</li>
                <li>Profile information and preferences</li>
                <li>Code snippets and context provided for AI generation</li>
                <li>Communications with our team</li>
              </ul>
              <p>
                We also automatically collect certain information when you visit our site, including IP addresses, browser types, and usage patterns.
              </p>
            </PolicySection>

            <PolicySection title="How We Use Your Data" icon={<Lock className="w-5 h-5" />}>
              <p>
                Your data is used to provide, maintain, and improve our services, including:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Personalizing your experience with our AI models</li>
                <li>Processing transactions and sending related information</li>
                <li>Sending technical notices, updates, and security alerts</li>
                <li>Responding to your comments and questions</li>
                <li>Analyzing trends and usage to improve performance</li>
              </ul>
            </PolicySection>

            <PolicySection title="Data Security" icon={<Shield className="w-5 h-5" />}>
              <p>
                We implement a variety of security measures to maintain the safety of your personal information. We use industry-standard encryption (SSL/TLS) for data in transit and at rest.
              </p>
              <p>
                However, no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
              </p>
            </PolicySection>

            <PolicySection title="Updates to This Policy" icon={<Bell className="w-5 h-5" />}>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top.
              </p>
              <p>
                You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </PolicySection>

            <PolicySection title="Contact Us" icon={<Globe className="w-5 h-5" />}>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="mt-4 p-6 bg-white/5 rounded-2xl border border-white/10">
                <p className="font-bold text-white">Autonity Legal Team</p>
                <p>Email: legal@autonity.ai</p>
                <p>Address: 123 Engineering Way, Silicon Valley, CA 94025</p>
              </div>
            </PolicySection>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
