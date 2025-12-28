"use client"

import React, { use } from 'react'
import { 
  ArrowLeft, 
  Download, 
  ExternalLink, 
  Mail, 
  Copy, 
  CheckCircle2, 
  Clock, 
  CreditCard,
  User,
  Globe,
  ShieldCheck,
  Receipt,
  ArrowUpRight
} from 'lucide-react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

export default function TransactionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const transaction = {
    id: id,
    amount: "$15,254.00",
    status: "Paid",
    date: "Dec 24, 2025, 10:42 AM",
    description: "Enterprise Plan Subscription - Annual",
    customer: {
      name: "Amazon Web Services",
      email: "finance@amazon.com",
      phone: "+1 (555) 000-1234",
      address: "410 Terry Ave N, Seattle, WA 98109, USA",
      taxId: "US123456789"
    },
    paymentMethod: {
      type: "Credit Card",
      brand: "Visa",
      last4: "4242",
      expiry: "12/28",
      origin: "United States",
      network: "Visa"
    },
    stripeInfo: {
      paymentIntent: "pi_3O5xJc2eZvKYlo2C0pQz9",
      charge: "ch_3O5xJc2eZvKYlo2C0uY8",
      customer: "cus_P3rS0nAl1z3d",
      fee: "$442.37",
      net: "$14,811.63"
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Copied to clipboard")
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Back Button & Actions */}
      <div className="flex items-center justify-between">
        <Link href="/admin/payments">
          <Button variant="ghost" className="rounded-xl gap-2 text-gray-500 hover:text-black dark:hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to Payments
          </Button>
        </Link>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl gap-2 border-gray-200 dark:border-gray-800">
            <Download className="h-4 w-4" /> Download Receipt
          </Button>
          <Button className="bg-[#f44336] hover:bg-[#d32f2f] text-white rounded-xl gap-2">
            <Mail className="h-4 w-4" /> Resend Email
          </Button>
        </div>
      </div>

      {/* Main Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white dark:bg-[#1e293b] p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Transaction ID</p>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold dark:text-white">{transaction.id}</h1>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-gray-400" onClick={() => copyToClipboard(transaction.id)}>
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <Clock className="h-4 w-4" />
              <span className="text-sm">{transaction.date}</span>
            </div>
            <Badge className="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 border-none px-3 py-1 rounded-lg">
              {transaction.status}
            </Badge>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-400 mb-1">Total Amount Paid</p>
          <p className="text-5xl font-bold dark:text-white tracking-tight">{transaction.amount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Customer & Payment Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Customer Info */}
          <section className="bg-white dark:bg-[#1e293b] rounded-[2rem] border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex items-center gap-2">
              <User className="h-5 w-5 text-gray-400" />
              <h3 className="font-bold dark:text-white">Customer Information</h3>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Name</p>
                <p className="font-semibold dark:text-gray-200">{transaction.customer.name}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Email</p>
                <p className="font-semibold dark:text-gray-200">{transaction.customer.email}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Phone</p>
                <p className="font-semibold dark:text-gray-200">{transaction.customer.phone}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Tax ID</p>
                <p className="font-semibold dark:text-gray-200">{transaction.customer.taxId}</p>
              </div>
              <div className="md:col-span-2 space-y-1">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Billing Address</p>
                <p className="font-semibold dark:text-gray-200">{transaction.customer.address}</p>
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-white dark:bg-[#1e293b] rounded-[2rem] border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-gray-400" />
              <h3 className="font-bold dark:text-white">Payment Method</h3>
            </div>
            <div className="p-8">
              <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-[#0f172a] rounded-2xl border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center shadow-sm">
                    <CreditCard className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="font-bold dark:text-white">{transaction.paymentMethod.brand} •••• {transaction.paymentMethod.last4}</p>
                    <p className="text-sm text-gray-400">Expires {transaction.paymentMethod.expiry}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">Origin</p>
                  <div className="flex items-center gap-2 font-semibold dark:text-gray-200">
                    <Globe className="h-4 w-4" /> {transaction.paymentMethod.origin}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Summary & Metadata */}
        <div className="space-y-8">
          {/* Payment Summary */}
          <section className="bg-white dark:bg-[#1e293b] rounded-[2rem] border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex items-center gap-2">
              <Receipt className="h-5 w-5 text-gray-400" />
              <h3 className="font-bold dark:text-white">Payment Summary</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium dark:text-gray-200">{transaction.amount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Stripe Fees (2.9% + 30¢)</span>
                <span className="font-medium text-red-500">-{transaction.stripeInfo.fee}</span>
              </div>
              <Separator className="dark:bg-gray-800" />
              <div className="flex justify-between items-center">
                <span className="font-bold dark:text-white">Net Revenue</span>
                <span className="text-xl font-bold text-emerald-500">{transaction.stripeInfo.net}</span>
              </div>
            </div>
          </section>

          {/* Metadata / Stripe Details */}
          <section className="bg-white dark:bg-[#1e293b] rounded-[2rem] border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-gray-400" />
              <h3 className="font-bold dark:text-white">Metadata</h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Stripe Payment Intent</p>
                <div className="flex items-center justify-between text-sm bg-gray-50 dark:bg-[#0f172a] p-2 rounded-lg group">
                  <code className="text-gray-600 dark:text-gray-400 truncate max-w-[180px]">{transaction.stripeInfo.paymentIntent}</code>
                  <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => copyToClipboard(transaction.stripeInfo.paymentIntent)}>
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Stripe Customer ID</p>
                <div className="flex items-center justify-between text-sm bg-gray-50 dark:bg-[#0f172a] p-2 rounded-lg group">
                  <code className="text-gray-600 dark:text-gray-400 truncate max-w-[180px]">{transaction.stripeInfo.customer}</code>
                  <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => copyToClipboard(transaction.stripeInfo.customer)}>
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <Button variant="outline" className="w-full rounded-xl gap-2 border-gray-200 dark:border-gray-800 text-sm">
                View in Stripe Dashboard <ArrowUpRight className="h-3 w-3" />
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
