import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  FileSpreadsheet,
  Users,
  Bell,
  ShieldAlert,
  Handshake,
  BarChart3,
  Sparkles,
  Menu,
  X,
  RotateCcw,
  CalendarCheck,
  PhoneCall,
  Building2,
  Layers
} from 'lucide-react';

export default function App() {
  const [heroEmail, setHeroEmail] = useState('');
  const [bottomEmail, setBottomEmail] = useState('');
  const [submittedHero, setSubmittedHero] = useState(false);
  const [submittedBottom, setSubmittedBottom] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Interactive $4.2M Aging Bucket Selector ('all' | 'current' | '30' | '90' | '90plus')
  const [selectedBucket, setSelectedBucket] = useState('all');

  // 5 Core Questions Explorer State
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);

  // Interactive Collection Sequence & Payment Promise Simulator State
  const [selectedAccountKey, setSelectedAccountKey] = useState('northstar');
  const [sequenceState, setSequenceState] = useState('idle'); // 'idle' | 'sending' | 'promised'

  // Interactive Working Capital & Cash Unlock Calculator State
  const [openReceivables, setOpenReceivables] = useState(4200000);

  // Interactive Payment Promise Watchdog State
  const [promiseTriggered, setPromiseTriggered] = useState(false);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (heroEmail.trim()) setSubmittedHero(true);
  };

  const handleBottomSubmit = (e) => {
    e.preventDefault();
    if (bottomEmail.trim()) setSubmittedBottom(true);
  };

  const runSmartCollection = () => {
    setSequenceState('sending');
    setTimeout(() => {
      setSequenceState('promised');
    }, 1450);
  };

  const agingBuckets = [
    {
      id: 'all',
      label: 'Total Receivables',
      amount: '$4.2M',
      share: '100% of Open Book',
      accent: 'border-[#062C2B]',
      topPriority: {
        customer: 'Northstar Industrial Supply',
        amount: '$245,000',
        daysLate: '38 Days Late',
        likelihood: '91% Likely to Pay This Week',
        contactPerson: 'Elena Rostova — VP of Finance',
        bestTime: 'Today at 10:30 AM (Right after weekly AP check run)',
        reason:
          'Highest overdue balance with strong payment history—a single direct follow-up unlocks $245,000 immediately before month-end.'
      }
    },
    {
      id: 'current',
      label: 'Current (Not Yet Due)',
      amount: '$2.4M',
      share: '57% of Receivables',
      accent: 'border-[#059669]',
      topPriority: {
        customer: 'BluePeak Healthcare Group',
        amount: '$310,000',
        daysLate: 'Due in 4 Days',
        likelihood: '98% On-Time Probability',
        contactPerson: 'Marcus Vance — Accounts Payable Lead',
        bestTime: 'Tomorrow at 9:00 AM (Courtesy invoice confirmation)',
        reason:
          'Large upcoming invoice—confirming receipt now prevents purchase-order delays and guarantees on-time wire settlement.'
      }
    },
    {
      id: '30',
      label: '1–30 Days Late',
      amount: '$900K',
      share: '21% of Receivables',
      accent: 'border-[#D97706]',
      topPriority: {
        customer: 'Crestline Retail Partners',
        amount: '$142,500',
        daysLate: '19 Days Late',
        likelihood: '94% Likely to Pay',
        contactPerson: 'Hannah Sterling — Controller',
        bestTime: 'Today at 2:00 PM (Friendly payment link reminder)',
        reason:
          'Reliable payer whose invoice missed their mid-month batch—a polite reminder converts $142,500 to cash within 48 hours.'
      }
    },
    {
      id: '90',
      label: '31–90 Days Late',
      amount: '$600K',
      share: '14% of Receivables',
      accent: 'border-[#EA580C]',
      topPriority: {
        customer: 'Northstar Industrial Supply',
        amount: '$245,000',
        daysLate: '38 Days Late',
        likelihood: '89% Likely to Pay with Call',
        contactPerson: 'Elena Rostova — VP of Finance',
        bestTime: 'Today at 10:30 AM (Priority phone + email outreach)',
        reason:
          'Crossing past 35 days overdue—reaching out to their VP of Finance today secures a firm payment promise before the account stalls.'
      }
    },
    {
      id: '90plus',
      label: '90+ Days Late',
      amount: '$300K',
      share: '8% of Receivables',
      accent: 'border-[#DC2626]',
      topPriority: {
        customer: 'Apex Freight & Logistics',
        amount: '$118,000',
        daysLate: '94 Days Late',
        likelihood: '64% Recovery Score — Escalate Now',
        contactPerson: 'David Thorne — Chief Operating Officer',
        bestTime: 'Immediate Executive Escalation Notice',
        reason:
          'Previous AP contact stopped responding—Cattili elevates outreach to their COO with a structured settlement schedule.'
      }
    }
  ];

  const activeBucketObj = agingBuckets.find((b) => b.id === selectedBucket) || agingBuckets[0];

  const fiveCoreQuestions = [
    {
      num: '01',
      question: 'Who owes money?',
      badge: 'Instant Invoice Ingestion',
      headline: 'Every open customer invoice unified in one live ledger.',
      detail:
        'Cattili pulls every unpaid invoice, credit memo, and partial payment from your accounting and billing systems automatically—giving you a crystal-clear view of every dollar owed across your entire customer base.'
    },
    {
      num: '02',
      question: 'How late are they?',
      badge: 'Real-Time Aging Analysis',
      headline: 'Live aging buckets from Current to 90+ days overdue.',
      detail:
        'No more exporting Friday afternoon spreadsheets. Cattili groups every customer balance into Current, 1–30 days, 31–90 days, and 90+ days overdue—flagging accounts the moment they slip past due.'
    },
    {
      num: '03',
      question: 'How likely are they to pay?',
      badge: 'Payment Prediction & Risk Scoring',
      headline: 'Spot slow payers and risky accounts weeks before they default.',
      detail:
        'Cattili studies each customer’s past payment habits, invoice dispute patterns, and seasonal delays to score how likely they are to pay on time—separating harmless forgetfulness from real credit risk.'
    },
    {
      num: '04',
      question: 'Who should be contacted?',
      badge: 'Smart Stakeholder Routing',
      headline: 'Reach the person who actually approves the check.',
      detail:
        'When an Accounts Payable clerk goes silent at 45 days overdue, Cattili automatically routes follow-ups to the customer’s Controller, VP of Finance, or executive sponsor.'
    },
    {
      num: '05',
      question: 'When should they be contacted?',
      badge: 'Precision Outreach Timing',
      headline: 'Send reminders right before their weekly payment run.',
      detail:
        'Instead of blasting generic emails at random times, Cattili schedules each reminder and call at the exact day and hour each customer processes vendor payouts—multiplying response rates.'
    }
  ];

  const customerAccounts = {
    northstar: {
      name: 'Northstar Industrial Supply',
      invoiceNum: 'INV-2026-8841',
      balance: '$245,000',
      daysLate: '38 Days Late',
      riskScore: 'Medium Risk • 89% Pay Likelihood',
      recommendedAction: 'Send Executive Follow-Up + Request Firm Payment Date',
      contact: 'Elena Rostova (VP of Finance)',
      promiseOutcome: 'Confirmed $245,000 ACH transfer scheduled for Friday at 2:00 PM'
    },
    crestline: {
      name: 'Crestline Retail Partners',
      invoiceNum: 'INV-2026-9014',
      balance: '$142,500',
      daysLate: '19 Days Late',
      riskScore: 'Low Risk • 95% Pay Likelihood',
      recommendedAction: 'Send Friendly Reminder with 1-Click Payment Portal Link',
      contact: 'Hannah Sterling (Controller)',
      promiseOutcome: 'Confirmed $142,500 invoice approved in Wednesday payout batch'
    },
    apex: {
      name: 'Apex Freight & Logistics',
      invoiceNum: 'INV-2026-7410',
      balance: '$118,000',
      daysLate: '94 Days Late',
      riskScore: 'High Risk • Escalation Required',
      recommendedAction: 'Trigger Leadership Escalation & 2-Installment Recovery Plan',
      contact: 'David Thorne (Chief Operating Officer)',
      promiseOutcome: 'Signed 2-part payment promise: $59,000 today + $59,000 in 14 days'
    }
  };

  const selectedCustomer = customerAccounts[selectedAccountKey];

  // Calculator Figures
  const cashUnlocked = Math.round(openReceivables * 0.24);
  const dsoDaysReduced = 16;
  const annualHoursSaved = Math.round((openReceivables / 1000000) * 420);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#062C2B] treasury-grid relative">

      {/* SECTION 1: FLOATING PILL NAVIGATION BAR */}
      <div className="sticky top-4 z-50 px-4 sm:px-6">
        <header className="max-w-6xl mx-auto bg-white/95 backdrop-blur-md border border-[#062C2B]/15 rounded-2xl shadow-lg px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-[#062C2B] text-white flex items-center justify-center rounded-xl">
              <TrendingUp className="h-5 w-5 text-[#10B981]" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-[#062C2B] leading-none">
                Cattili<span className="text-[#059669]">.</span>
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-bold uppercase tracking-widest text-[#062C2B]/70">
            <a href="#command-deck" className="hover:text-[#059669] transition-colors">
              $4.2M Live Deck
            </a>
            <a href="#five-questions" className="hover:text-[#059669] transition-colors">
              5 Smart Answers
            </a>
            <a href="#collection-lab" className="hover:text-[#059669] transition-colors">
              Collection Simulator
            </a>
            <a href="#cash-calculator" className="hover:text-[#059669] transition-colors">
              Cash Unlock ROI
            </a>
          </nav>

          <div className="hidden sm:flex items-center">
            <a
              href="#early-access"
              className="px-5 py-2.5 bg-[#062C2B] hover:bg-[#059669] text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-colors"
            >
              Join Private Testing
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl border border-[#062C2B]/15 text-[#062C2B]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-w-6xl mx-auto mt-2 bg-white rounded-2xl border border-[#062C2B]/15 shadow-xl p-6 space-y-4">
            <a href="#command-deck" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#062C2B]">
              $4.2M Receivables Command Deck
            </a>
            <a href="#five-questions" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#062C2B]">
              5 Questions Cattili Answers
            </a>
            <a href="#collection-lab" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#062C2B]">
              Collection &amp; Payment Promise Lab
            </a>
            <a href="#cash-calculator" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#062C2B]">
              Cash Flow Unlock Calculator
            </a>
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 bg-[#059669] text-white text-xs font-bold uppercase tracking-widest rounded-xl"
            >
              Request Early Access
            </a>
          </div>
        )}
      </div>

      {/* SECTION 2: CENTERED EDITORIAL HERO + FULL-WIDTH $4.2M RECEIVABLES COMMAND DECK */}
      <section id="command-deck" className="pt-14 pb-24 px-6 border-b border-[#062C2B]/10">
        <div className="max-w-5xl mx-auto text-center mb-14">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] text-xs font-bold uppercase tracking-widest mb-7">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Autonomous Accounts Receivable &amp; Cash Collection</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#062C2B] leading-[1.04] mb-6">
            Improve cash collection <span className="text-[#059669]">without increasing your finance team.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#062C2B]/70 max-w-3xl mx-auto leading-relaxed mb-10">
            Stop letting millions of dollars sit trapped in unpaid customer invoices. Cattili shows you who owes money, how late they are, how likely they are to pay, who should be contacted first, and the exact moment to reach out.
          </p>

          {/* Centered Email Capture Bar */}
          <div className="max-w-xl mx-auto">
            {!submittedHero ? (
              <form
                onSubmit={handleHeroSubmit}
                className="flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-2xl border-2 border-[#062C2B] shadow-xl"
              >
                <input
                  type="email"
                  required
                  value={heroEmail}
                  onChange={(e) => setHeroEmail(e.target.value)}
                  placeholder="Enter your work email (CFO, Controller, AR)..."
                  className="w-full px-4 py-3.5 text-[#062C2B] placeholder-[#062C2B]/40 focus:outline-none text-base font-medium"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#062C2B] hover:bg-[#059669] text-white font-bold uppercase tracking-widest text-xs rounded-xl whitespace-nowrap transition-colors flex items-center justify-center cursor-pointer"
                >
                  Request Early Access <ArrowRight className="ml-2 h-4 w-4 text-[#10B981]" />
                </button>
              </form>
            ) : (
              <div className="p-6 bg-white rounded-2xl border-2 border-[#059669] shadow-lg text-left flex items-start space-x-4">
                <CheckCircle2 className="h-7 w-7 text-[#059669] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-black text-[#062C2B] text-sm uppercase tracking-wider">
                    Private Testing Spot Reserved
                  </h4>
                  <p className="text-sm text-[#062C2B]/80 mt-1">
                    Your early access request is confirmed. Our finance onboarding specialists will reach out shortly.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Full-Width Interactive $4.2M Receivables Command Deck */}
        <div className="max-w-6xl mx-auto bg-white rounded-3xl border-2 border-[#062C2B] shadow-2xl overflow-hidden">
          <div className="bg-[#062C2B] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <DollarSign className="h-5 w-5 text-[#10B981]" />
              <span className="text-xs font-black uppercase tracking-widest">
                Live Finance Command Dashboard • Total Receivables: $4.2M
              </span>
            </div>
            <span className="text-xs font-semibold text-emerald-300">
              Click any aging bucket below to see who Cattili prioritizes first
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {/* 5 Aging Bucket Selector Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
              {agingBuckets.map((bucket) => (
                <button
                  key={bucket.id}
                  onClick={() => setSelectedBucket(bucket.id)}
                  className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                    selectedBucket === bucket.id
                      ? 'bg-[#062C2B] text-white border-[#062C2B] shadow-lg'
                      : `bg-[#F8FAFC] text-[#062C2B] ${bucket.accent}/30 hover:border-[#059669]`
                  }`}
                >
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider block mb-1 ${
                      selectedBucket === bucket.id ? 'text-emerald-300' : 'text-[#062C2B]/55'
                    }`}
                  >
                    {bucket.label}
                  </span>
                  <span className="text-2xl sm:text-3xl font-black block">{bucket.amount}</span>
                  <span
                    className={`text-[11px] font-medium block mt-1 ${
                      selectedBucket === bucket.id ? 'text-white/70' : 'text-[#062C2B]/50'
                    }`}
                  >
                    {bucket.share}
                  </span>
                </button>
              ))}
            </div>

            {/* Dynamic "Contact Customer X First" Recommendation Banner */}
            <div className="p-6 sm:p-8 rounded-2xl bg-emerald-50/70 border-2 border-[#059669] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#059669] text-white text-xs font-black uppercase tracking-wider mb-3">
                  <span>#1 Priority Action • Contact First</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#062C2B] mb-2">
                  Contact {activeBucketObj.topPriority.customer} first ({activeBucketObj.topPriority.amount})
                </h3>
                <p className="text-sm sm:text-base text-[#062C2B]/80 leading-relaxed">
                  {activeBucketObj.topPriority.reason}
                </p>
              </div>

              <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-[#062C2B]/12 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="font-bold text-[#062C2B]/55">Status:</span>
                  <span className="font-black text-[#D97706]">{activeBucketObj.topPriority.daysLate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-[#062C2B]/55">Payment Prediction:</span>
                  <span className="font-black text-[#059669]">{activeBucketObj.topPriority.likelihood}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-[#062C2B]/55">Who to Contact:</span>
                  <span className="font-black text-[#062C2B]">{activeBucketObj.topPriority.contactPerson}</span>
                </div>
                <div className="pt-2 border-t border-[#062C2B]/10">
                  <span className="font-bold text-[#062C2B]/55 block mb-0.5">Best Time to Reach Out:</span>
                  <span className="font-black text-[#062C2B]">{activeBucketObj.topPriority.bestTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE 5-QUESTION COLLECTION INTELLIGENCE EXPLORER */}
      <section id="five-questions" className="py-24 px-6 bg-white border-b border-[#062C2B]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-[#059669] text-xs font-bold uppercase tracking-widest block mb-3">
              Complete Visibility Across Every Open Invoice
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#062C2B] tracking-tight mb-4">
              Five answers your finance team gets automatically every morning.
            </h2>
            <p className="text-lg text-[#062C2B]/70">
              Click any question below to inspect how Cattili turns messy aging reports into a clear daily collection game plan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
            {fiveCoreQuestions.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveQuestionIdx(idx)}
                className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                  activeQuestionIdx === idx
                    ? 'bg-[#062C2B] text-white border-[#062C2B] shadow-lg'
                    : 'bg-[#F8FAFC] text-[#062C2B] border-[#062C2B]/10 hover:border-[#059669]'
                }`}
              >
                <span className="text-xs font-black text-[#10B981] block mb-1">
                  Question {item.num}
                </span>
                <span className="font-black text-base leading-snug block">{item.question}</span>
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-[#F8FAFC] border border-[#062C2B]/15 p-8 sm:p-10 shadow-md">
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-[#059669] text-xs font-black uppercase tracking-wider mb-3">
              {fiveCoreQuestions[activeQuestionIdx].badge}
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-[#062C2B] mb-3">
              {fiveCoreQuestions[activeQuestionIdx].headline}
            </h3>
            <p className="text-base sm:text-lg text-[#062C2B]/75 max-w-3xl leading-relaxed">
              {fiveCoreQuestions[activeQuestionIdx].detail}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE COLLECTION WORKFLOW, ESCALATION & PAYMENT PROMISE LAB */}
      <section id="collection-lab" className="py-24 px-6 border-b border-[#062C2B]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#059669] text-xs font-bold uppercase tracking-widest block mb-3">
              Interactive Outreach &amp; Payment Promise Simulator
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#062C2B] tracking-tight mb-4">
              Turn overdue invoices into confirmed payment dates in one click.
            </h2>
            <p className="text-lg text-[#062C2B]/70 max-w-2xl mx-auto">
              Pick an overdue customer account below and launch Cattili’s tailored reminder, escalation, and payment-promise workflow.
            </p>
          </div>

          {/* 3 Overdue Customer Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {Object.entries(customerAccounts).map(([key, acct]) => (
              <button
                key={key}
                onClick={() => {
                  setSelectedAccountKey(key);
                  setSequenceState('idle');
                }}
                className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                  selectedAccountKey === key
                    ? 'bg-[#062C2B] text-white border-[#062C2B] shadow-lg'
                    : 'bg-white text-[#062C2B] border-[#062C2B]/12 hover:border-[#059669]'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-black uppercase text-[#10B981]">{acct.balance}</span>
                  <span className="text-[11px] font-bold text-[#D97706]">{acct.daysLate}</span>
                </div>
                <span className="font-black text-base block">{acct.name}</span>
              </button>
            ))}
          </div>

          {/* Active Account Collection Console */}
          <div className="bg-white rounded-3xl border-2 border-[#062C2B] shadow-2xl overflow-hidden">
            <div className="bg-[#062C2B] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-300 block">
                  {selectedCustomer.invoiceNum} • {selectedCustomer.riskScore}
                </span>
                <h3 className="text-xl sm:text-2xl font-black">{selectedCustomer.name}</h3>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-amber-500 text-[#062C2B] text-xs font-black uppercase">
                {selectedCustomer.balance} Owed ({selectedCustomer.daysLate})
              </span>
            </div>

            <div className="p-6 sm:p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#062C2B]/12">
                  <span className="text-xs font-black uppercase tracking-wider text-[#062C2B]/55 block mb-1">
                    Recommended Decision-Maker
                  </span>
                  <p className="font-black text-base text-[#062C2B]">{selectedCustomer.contact}</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#062C2B]/12">
                  <span className="text-xs font-black uppercase tracking-wider text-[#062C2B]/55 block mb-1">
                    Next Best Collection Step
                  </span>
                  <p className="font-black text-base text-[#059669]">{selectedCustomer.recommendedAction}</p>
                </div>
              </div>

              {sequenceState === 'idle' && (
                <div className="text-center py-2">
                  <button
                    onClick={runSmartCollection}
                    className="px-8 py-4 bg-[#059669] hover:bg-[#047857] text-white text-xs font-black uppercase tracking-widest rounded-xl transition-colors inline-flex items-center cursor-pointer shadow-lg"
                  >
                    Launch Smart Outreach &amp; Lock Payment Promise <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              )}

              {sequenceState === 'sending' && (
                <div className="py-6 text-center">
                  <div className="max-w-md mx-auto h-2 bg-[#062C2B]/10 rounded-full overflow-hidden mb-4">
                    <div className="w-1/2 h-full bg-[#059669] animate-cash-sweep"></div>
                  </div>
                  <p className="text-sm font-black uppercase tracking-wider text-[#062C2B]">
                    Delivering Personalized Outreach to {selectedCustomer.contact} &amp; Logging Payment Commitment...
                  </p>
                </div>
              )}

              {sequenceState === 'promised' && (
                <div className="p-6 rounded-2xl bg-emerald-50 border-2 border-[#059669]">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center space-x-2.5">
                      <Handshake className="h-6 w-6 text-[#059669]" />
                      <h4 className="font-black text-base text-[#062C2B]">
                        Payment Promise Recorded &amp; Watchdog Active
                      </h4>
                    </div>
                    <button
                      onClick={() => setSequenceState('idle')}
                      className="text-xs font-black uppercase tracking-widest text-[#062C2B] hover:text-[#059669] inline-flex items-center cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Reset Account
                    </button>
                  </div>
                  <p className="text-sm font-bold text-emerald-950">
                    ✓ {selectedCustomer.promiseOutcome}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE WORKING CAPITAL & CASH UNLOCK CALCULATOR */}
      <section id="cash-calculator" className="py-24 px-6 bg-white border-b border-[#062C2B]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#059669] text-xs font-bold uppercase tracking-widest block mb-3">
              Interactive Treasury Impact Estimator
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#062C2B] tracking-tight mb-4">
              See how much trapped cash you can unlock without adding headcount.
            </h2>
            <p className="text-lg text-[#062C2B]/70 max-w-2xl mx-auto">
              Adjust your company’s average open Accounts Receivable balance below to estimate the immediate working capital Cattili brings into your bank account.
            </p>
          </div>

          <div className="bg-[#F8FAFC] rounded-3xl border border-[#062C2B]/15 p-8 sm:p-10 shadow-lg">
            <div className="mb-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#062C2B]/60">
                  Your Total Open Receivables Balance
                </span>
                <span className="text-4xl font-black text-[#059669]">
                  ${(openReceivables / 1000000).toFixed(1)}M
                </span>
              </div>

              <input
                type="range"
                min="1000000"
                max="25000000"
                step="500000"
                value={openReceivables}
                onChange={(e) => setOpenReceivables(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#059669]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-[#062C2B]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#062C2B]/55 block mb-2">
                  Overdue Cash Unlocked Fast
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#059669]">
                  ${cashUnlocked.toLocaleString()}
                </span>
                <span className="text-xs text-[#062C2B]/65 font-semibold block mt-1">
                  Collected from 30–90+ day late accounts
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#062C2B]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#062C2B]/55 block mb-2">
                  Faster Cash Collection Speed
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#062C2B]">
                  -{dsoDaysReduced} Days
                </span>
                <span className="text-xs text-[#059669] font-bold block mt-1">
                  Average reduction in Days Sales Outstanding
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#062C2B]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#062C2B]/55 block mb-2">
                  Finance Team Hours Saved
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#062C2B]">
                  {annualHoursSaved.toLocaleString()} hrs/yr
                </span>
                <span className="text-xs text-[#062C2B]/65 font-semibold block mt-1">
                  Zero extra collectors required as you grow
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: OVER-EXAGGERATED 9-PILLAR PLATFORM CAPABILITIES */}
      <section className="py-24 px-6 border-b border-[#062C2B]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-[#059669] text-xs font-bold uppercase tracking-widest block mb-3">
              Complete Cash Collection Command
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#062C2B] tracking-tight mb-4">
              Every unpaid invoice tracked, scored, and collected automatically.
            </h2>
            <p className="text-lg text-[#062C2B]/70">
              Cattili replaces manual aging spreadsheets and repetitive chasing emails with nine powerful capabilities built to accelerate cash flow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            <div className="ledger-card p-8 rounded-3xl">
              <FileSpreadsheet className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-xl font-black text-[#062C2B] mb-2">Automatic Invoice Ingestion</h3>
              <p className="text-sm text-[#062C2B]/75 leading-relaxed">
                Pulls every new invoice, due date, and partial payment directly from your accounting system in real time with zero manual data entry.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl">
              <Clock className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-xl font-black text-[#062C2B] mb-2">Live Aging Analysis</h3>
              <p className="text-sm text-[#062C2B]/75 leading-relaxed">
                Breaks down every dollar across Current, 1–30 days, 31–90 days, and 90+ days late so you see overdue bottlenecks the moment they appear.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl">
              <TrendingUp className="h-8 w-8 text-[#062C2B] mb-5" />
              <h3 className="text-xl font-black text-[#062C2B] mb-2">Accurate Payment Prediction</h3>
              <p className="text-sm text-[#062C2B]/75 leading-relaxed">
                Forecasts exactly which invoices will clear this week and which customers are about to slip past due—giving CFOs reliable cash visibility.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl">
              <ShieldAlert className="h-8 w-8 text-[#DC2626] mb-5" />
              <h3 className="text-xl font-black text-[#062C2B] mb-2">Customer Risk Scoring</h3>
              <p className="text-sm text-[#062C2B]/75 leading-relaxed">
                Scores every customer account by payment reliability and balance exposure so your team focuses immediately on high-value, high-risk accounts.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl">
              <Bell className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-xl font-black text-[#062C2B] mb-2">Smart Automated Reminders</h3>
              <p className="text-sm text-[#062C2B]/75 leading-relaxed">
                Sends polite, branded reminders at the exact best time for each customer—preserving great client relationships while getting you paid faster.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl">
              <Layers className="h-8 w-8 text-[#062C2B] mb-5" />
              <h3 className="text-xl font-black text-[#062C2B] mb-2">Tailored Collection Workflows</h3>
              <p className="text-sm text-[#062C2B]/75 leading-relaxed">
                Applies gentle nudges for VIP accounts and firm follow-up cadences for chronic late payers automatically without manual calendar reminders.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl">
              <PhoneCall className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-xl font-black text-[#062C2B] mb-2">Automatic Executive Escalation</h3>
              <p className="text-sm text-[#062C2B]/75 leading-relaxed">
                Elevates stalled invoices from junior AP contacts straight to customer finance leaders and your internal account owners when deadlines pass.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl">
              <Handshake className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-xl font-black text-[#062C2B] mb-2">Payment Promises Tracker</h3>
              <p className="text-sm text-[#062C2B]/75 leading-relaxed">
                Logs every customer commitment to pay on a specific date and automatically follows up the morning after if the wire hasn’t landed.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl">
              <BarChart3 className="h-8 w-8 text-[#062C2B] mb-5" />
              <h3 className="text-xl font-black text-[#062C2B] mb-2">Executive Finance Dashboards</h3>
              <p className="text-sm text-[#062C2B]/75 leading-relaxed">
                Gives CFOs and Controllers a real-time view of cash collected, aging trends, collector productivity, and expected weekly cash inflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: INTERACTIVE PAYMENT PROMISE & ESCALATION WATCHDOG */}
      <section className="py-24 px-6 bg-white border-b border-[#062C2B]/10">
        <div className="max-w-5xl mx-auto bg-[#062C2B] text-white rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] block mb-3">
                Never Lose Track of a “Check Is in the Mail” Promise
              </span>
              <h2 className="text-2xl sm:text-4xl font-black mb-4">
                Every payment promise tracked to the exact hour.
              </h2>
              <p className="text-base text-white/75 leading-relaxed mb-6">
                When a customer promises to pay $142,500 by Friday, Cattili pauses routine reminders until Friday afternoon—and automatically triggers an escalation notice if the payment fails to clear.
              </p>

              {!promiseTriggered ? (
                <button
                  onClick={() => setPromiseTriggered(true)}
                  className="px-6 py-3.5 bg-[#10B981] hover:bg-[#059669] text-[#062C2B] font-black uppercase tracking-widest text-xs rounded-xl transition-colors inline-flex items-center cursor-pointer"
                >
                  <CalendarCheck className="h-4 w-4 mr-2" /> Simulate Missed Payment Promise Escalation
                </button>
              ) : (
                <div className="p-4 rounded-xl bg-white/10 border border-amber-400/50 text-xs text-amber-200 font-semibold">
                  ✓ Friday 5:00 PM deadline passed without settlement — Cattili automatically notified the customer’s Controller and alerted your AR Lead.
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white text-[#062C2B] rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#062C2B]/10 pb-3">
                <span className="text-xs font-black uppercase tracking-wider">Active Promise Ledger</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#059669] text-[11px] font-black">
                  3 Monitored
                </span>
              </div>
              <div className="text-xs space-y-3">
                <div className="p-3 rounded-xl bg-[#F8FAFC]">
                  <div className="flex justify-between font-black">
                    <span>Crestline Retail</span>
                    <span className="text-[#059669]">$142,500</span>
                  </div>
                  <span className="text-[#062C2B]/60">Promised: Friday 2:00 PM • Reminders Paused</span>
                </div>
                <div className="p-3 rounded-xl bg-[#F8FAFC]">
                  <div className="flex justify-between font-black">
                    <span>Northstar Supply</span>
                    <span className="text-[#059669]">$245,000</span>
                  </div>
                  <span className="text-[#062C2B]/60">Promised: Next Tuesday • Auto-Check Scheduled</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: MANUAL AGING SPREADSHEETS VS. CATTILI COMPARISON TABLE */}
      <section className="py-24 px-6 border-b border-[#062C2B]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#059669] text-xs font-bold uppercase tracking-widest block mb-3">
              Why Finance Leaders Upgrade
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#062C2B] tracking-tight">
              Manual aging spreadsheets vs. Cattili.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border-2 border-[#062C2B] shadow-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#062C2B] text-white text-xs uppercase tracking-widest">
                  <th className="p-5 font-bold">Collection Activity</th>
                  <th className="p-5 font-bold text-amber-300">Manual Spreadsheets &amp; Generic Emails</th>
                  <th className="p-5 font-bold text-[#10B981]">With Cattili</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#062C2B]/10 bg-white">
                <tr>
                  <td className="p-5 font-black text-[#062C2B]">Daily Prioritization</td>
                  <td className="p-5 text-[#062C2B]/65">Working alphabetically down a static aging report</td>
                  <td className="p-5 font-bold text-[#059669]">Ranked by cash value, lateness &amp; pay likelihood</td>
                </tr>
                <tr className="bg-[#F8FAFC]">
                  <td className="p-5 font-black text-[#062C2B]">Customer Outreach</td>
                  <td className="p-5 text-[#062C2B]/65">Same generic reminder sent to every customer</td>
                  <td className="p-5 font-bold text-[#059669]">Tailored timing &amp; tone for each decision-maker</td>
                </tr>
                <tr>
                  <td className="p-5 font-black text-[#062C2B]">Payment Promises</td>
                  <td className="p-5 text-[#062C2B]/65">Written in sticky notes or buried in email threads</td>
                  <td className="p-5 font-bold text-[#059669]">Tracked automatically with missed-date escalation</td>
                </tr>
                <tr className="bg-[#F8FAFC]">
                  <td className="p-5 font-black text-[#062C2B]">Scaling Receivables</td>
                  <td className="p-5 text-[#062C2B]/65">Hiring more AR collectors as invoice volume grows</td>
                  <td className="p-5 font-bold text-[#059669]">Collect 2× more cash with your existing team</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 9: EXECUTIVE METRICS & BUILT FOR FINANCE LEADERSHIP */}
      <section className="py-24 px-6 bg-white border-b border-[#062C2B]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20">
            <div className="p-8 rounded-3xl bg-[#062C2B] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-[#10B981] mb-2">
                Faster Invoice Collection
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">34%</p>
              <p className="text-xs text-white/70">Reduction in overdue 30–90+ day receivables</p>
            </div>

            <div className="p-8 rounded-3xl bg-[#062C2B] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-2">
                Extra Headcount Needed
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">Zero</p>
              <p className="text-xs text-white/70">Scale invoice volume without expanding your AR team</p>
            </div>

            <div className="p-8 rounded-3xl bg-[#062C2B] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-[#10B981] mb-2">
                Promise Follow-Through
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">96%</p>
              <p className="text-xs text-white/70">Of recorded customer payment commitments collected on time</p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#059669] text-xs font-bold uppercase tracking-widest block mb-3">
              Engineered for Modern Finance Teams
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#062C2B] tracking-tight">
              Built for the leaders responsible for company cash flow.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="ledger-card p-8 rounded-3xl bg-[#F8FAFC]">
              <DollarSign className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-lg font-black text-[#062C2B] mb-2">Chief Financial Officers</h3>
              <p className="text-sm text-[#062C2B]/70 leading-relaxed">
                Accelerate working capital, reduce borrowing needs, and predict weekly cash inflows with confidence.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl bg-[#F8FAFC]">
              <BarChart3 className="h-8 w-8 text-[#062C2B] mb-5" />
              <h3 className="text-lg font-black text-[#062C2B] mb-2">Corporate Controllers</h3>
              <p className="text-sm text-[#062C2B]/70 leading-relaxed">
                Eliminate aging blind spots, keep clean audit trails on every collection step, and close books faster.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl bg-[#F8FAFC]">
              <Users className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-lg font-black text-[#062C2B] mb-2">AR &amp; Collections Managers</h3>
              <p className="text-sm text-[#062C2B]/70 leading-relaxed">
                Know every morning exactly which customer to contact first—while routine reminders run on autopilot.
              </p>
            </div>

            <div className="ledger-card p-8 rounded-3xl bg-[#F8FAFC]">
              <Building2 className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-lg font-black text-[#062C2B] mb-2">Growing B2B Companies</h3>
              <p className="text-sm text-[#062C2B]/70 leading-relaxed">
                Handle thousands of customer invoices smoothly without hiring additional collections staff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BOTTOM PRIVATE TESTING INVITATION & FOOTER */}
      <section id="early-access" className="py-28 px-6 bg-[#062C2B] text-white relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#10B981]/30 text-[#10B981] text-xs font-bold uppercase tracking-widest mb-8">
            <TrendingUp className="h-4 w-4" />
            <span>Private Early Access Program</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
            Turn unpaid invoices into cash in the bank—without hiring more staff.
          </h2>

          <p className="text-lg text-white/75 mb-12 max-w-xl mx-auto">
            Join CFOs, Controllers, and Accounts Receivable leaders in our private testing cohort. See who owes money, who to contact first, and accelerate your cash collection.
          </p>

          <div className="max-w-lg mx-auto">
            {!submittedBottom ? (
              <form onSubmit={handleBottomSubmit} className="flex flex-col space-y-4">
                <input
                  type="email"
                  required
                  value={bottomEmail}
                  onChange={(e) => setBottomEmail(e.target.value)}
                  placeholder="Enter your work email address..."
                  className="w-full px-6 py-4 rounded-2xl bg-white text-[#062C2B] placeholder-[#062C2B]/45 font-bold text-center text-base focus:outline-none focus:ring-4 focus:ring-[#10B981]"
                />
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#059669] hover:bg-[#10B981] text-white hover:text-[#062C2B] font-black uppercase tracking-widest text-sm transition-colors flex items-center justify-center cursor-pointer shadow-xl"
                >
                  Join Private Testing <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </form>
            ) : (
              <div className="p-8 rounded-3xl bg-white text-[#062C2B] text-center border-2 border-[#059669] shadow-2xl">
                <CheckCircle2 className="h-12 w-12 text-[#059669] mx-auto mb-4" />
                <h4 className="font-black text-xl uppercase tracking-wide mb-2">
                  Private Testing Spot Reserved
                </h4>
                <p className="text-sm text-[#062C2B]/80">
                  Your early access request is confirmed. Our finance onboarding specialists will reach out shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 bg-[#F8FAFC] border-t border-[#062C2B]/10 text-xs text-[#062C2B]/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <TrendingUp className="h-4 w-4 text-[#059669]" />
            <span className="font-black uppercase tracking-widest text-[#062C2B]">Cattili</span>
          </div>
          <p className="font-medium">
            &copy; 2026 Cattili Inc. Accounts Receivable Intelligence &amp; Cash Collection Automation.
          </p>
        </div>
      </footer>

    </div>
  );
}