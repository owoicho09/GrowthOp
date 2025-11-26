"use client"

import { useState, useEffect, useRef } from "react"
import { TrendingUp, Target, Zap, Menu, X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function SaaSLandingPage() {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [metrics, setMetrics] = useState({ demos: 0, customers: 0, pipeline: 0 })
  const [dealValue, setDealValue] = useState(50000)
  const [conversionRate, setConversionRate] = useState(20)
  const [targetDemos, setTargetDemos] = useState(25)
  const popupTimeoutRef = useRef<NodeJS.Timeout>()
  const metricsAnimatedRef = useRef(false)

  // Scroll listener for nav changes
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Popup trigger (12 seconds after load)
  useEffect(() => {
    popupTimeoutRef.current = setTimeout(() => {
      setShowPopup(true)
    }, 12000)
    return () => clearTimeout(popupTimeoutRef.current)
  }, [])

  // Animate metrics on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !metricsAnimatedRef.current) {
          metricsAnimatedRef.current = true
          animateMetrics()
        }
      },
      { rootMargin: "-100px" },
    )

    const element = document.getElementById("metrics-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const animateMetrics = () => {
    const duration = 2000
    const start = Date.now()

    const animate = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)

      setMetrics({
        demos: Math.floor(187 * progress),
        customers: Math.floor(41 * progress),
        pipeline: Math.floor(2.9 * progress * 100) / 100,
      })

      if (progress < 1) requestAnimationFrame(animate)
    }

    animate()
  }

  const calculateROI = () => {
    const monthlyPipeline = (targetDemos * dealValue * conversionRate) / 100
    const annualRevenue = monthlyPipeline * 12
    return { monthlyPipeline, annualRevenue }
  }

  const roi = calculateROI()

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="text-2xl font-bold text-slate-900">GrowthOp</div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-slate-700 hover:text-slate-900 transition">
              How It Works
            </a>
            <a href="#proof" className="text-slate-700 hover:text-slate-900 transition">
              Proof
            </a>
            <a href="#faq" className="text-slate-700 hover:text-slate-900 transition">
              FAQ
            </a>
            <button className="relative px-6 py-2 bg-red-500 text-white rounded-lg hover:scale-105 transition-transform">
              <span className="absolute inset-0 bg-red-400 rounded-lg animate-pulse opacity-50"></span>
              <span className="relative">Book Strategy Call</span>
            </button>
          </div>

          {/* Mobile Menu */}
          <button onClick={() => setIsNavOpen(!isNavOpen)} className="md:hidden text-slate-900">
            {isNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        {isNavOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 py-4">
            <div className="flex flex-col gap-4 px-4">
              <a href="#how-it-works" className="text-slate-700">
                How It Works
              </a>
              <a href="#proof" className="text-slate-700">
                Proof
              </a>
              <a href="#faq" className="text-slate-700">
                FAQ
              </a>
              <Button className="w-full bg-red-500 hover:bg-red-600">Book Strategy Call</Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight text-balance mb-6">
            Stop Chasing Leads. <br />
            Start Getting 15–40+ Qualified Demos Monthly—Automatically.
          </h1>

          <p className="text-xl lg:text-2xl text-slate-600 max-w-3xl mb-8 text-pretty">
            No more guesswork. Reliable demos, trial users, and revenue—built specifically for SaaS founders who are
            done with empty pipelines.
          </p>

          {/* Social Proof Bar */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 mb-8 text-center text-slate-700 animate-fade-in">
            <p className="text-sm md:text-base font-medium">
              Last 90 Days: <span className="text-red-500 font-bold">187 Booked Demos</span> •
              <span className="text-red-500 font-bold"> 41 New Customers</span> •
              <span className="text-red-500 font-bold"> $2.9M Pipeline Created</span>
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Button className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-lg rounded-lg shadow-lg hover:scale-105 transition-transform">
              Book Your Free Strategy Call
            </Button>
            <Button
              variant="outline"
              className="border-2 border-slate-700 text-slate-700 px-8 py-6 text-lg rounded-lg hover:bg-slate-50 bg-transparent"
            >
              <Send size={20} className="mr-2" />
              Message on WhatsApp
            </Button>
          </div>

          <p className="text-sm text-amber-600 font-semibold">⚡ Limited Onboarding—3 Founders Per Month</p>
        </div>
      </section>

      {/* Trust Metrics */}
      <section id="metrics-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Metric 1 */}
            <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow animate-fade-in">
              <p className="text-5xl font-bold text-red-500 mb-2">{metrics.demos}</p>
              <p className="text-xl font-semibold text-slate-900 mb-2">Booked Demos</p>
              <p className="text-slate-600 text-sm">Last 90 days—verified bookings, not vanity metrics</p>
            </div>

            {/* Metric 2 */}
            <div
              className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow animate-fade-in"
              style={{ animationDelay: "100ms" }}
            >
              <p className="text-5xl font-bold text-red-500 mb-2">{metrics.customers}</p>
              <p className="text-xl font-semibold text-slate-900 mb-2">New Customers</p>
              <p className="text-slate-600 text-sm">Trials converted to paid accounts</p>
            </div>

            {/* Metric 3 */}
            <div
              className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow animate-fade-in"
              style={{ animationDelay: "200ms" }}
            >
              <p className="text-5xl font-bold text-red-500 mb-2">${metrics.pipeline}M</p>
              <p className="text-xl font-semibold text-slate-900 mb-2">Pipeline Created</p>
              <p className="text-slate-600 text-sm">Full CRM attribution, verified tracking</p>
            </div>
          </div>
        </div>
      </section>

      {/* Inline CTA */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto border-2 border-red-200 bg-red-50/30 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Want 15–40 demos next month?</h2>
          <Button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg">→ Book My Free Audit</Button>
        </div>
      </section>

      {/* Engine Blocks */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">
            Three Proven Systems—Pick What Fits Your Stage
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Engine 1: Inbound */}
            <Card className="p-8 border-2 border-slate-200 hover:border-red-200 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp size={32} className="text-red-500" />
                <h3 className="text-2xl font-semibold text-slate-900">Inbound Authority System</h3>
              </div>

              <h4 className="text-xl font-semibold text-slate-900 mb-4">
                From Unknown → The Obvious Choice in Your Category
              </h4>

              <p className="text-slate-600 mb-6">
                Build founder-led positioning and content engines that attract qualified buyers. Expect consistent demo
                flow in 60–90 days.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {["Founder-led content", "Multi-channel repurposing", "Qualified inbound demos", "Shortened sales cycles"].map(
                  (pill) => (
                    <span key={pill} className="bg-slate-200 text-slate-700 text-sm px-3 py-1 rounded-full">
                      ✓ {pill}
                    </span>
                  ),
                )}
              </div>

              <div className="bg-amber-100 text-amber-700 px-4 py-2 rounded-lg mb-6 text-sm font-semibold">
                15–20 Qualified Demos/Month (Typical)
              </div>

              <Button variant="outline" className="w-full border-red-500 text-red-500 hover:bg-red-50 bg-transparent">
                Start Inbound Engine →
              </Button>

              <p className="text-xs text-slate-500 italic mt-4">
                Best for founders comfortable being visible, want long-term brand equity
              </p>
            </Card>

            {/* Engine 2: Outbound */}
            <Card className="p-8 border-2 border-slate-200 hover:border-red-200 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <Target size={32} className="text-slate-700" />
                <h3 className="text-2xl font-semibold text-slate-900">Outbound Precision Engine</h3>
              </div>

              <h4 className="text-xl font-semibold text-slate-900 mb-4">
                Pipeline This Month—Precise, Targeted, Automated
              </h4>

              <p className="text-slate-600 mb-6">
                Done-for-you ICP sourcing, AI enrichment, and multi-channel outreach. First qualified conversations in
                14–30 days.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {["ICP-matched sourcing", "AI lead scoring", "Full outbound campaigns", "Managed inbox", "Continous optimization"].map(
                  (pill) => (
                    <span key={pill} className="bg-slate-200 text-slate-700 text-sm px-3 py-1 rounded-full">
                      ✓ {pill}
                    </span>
                  ),
                )}
              </div>

              <div className="bg-amber-100 text-amber-700 px-4 py-2 rounded-lg mb-6 text-sm font-semibold">
                14–30 Days to First Conversations
              </div>

              <Button variant="outline" className="w-full border-red-500 text-red-500 hover:bg-red-50 bg-transparent">
                Launch Outbound Engine →
              </Button>

              <p className="text-xs text-slate-500 italic mt-4">
                Best for founders who need pipeline NOW without building personal brand
              </p>
            </Card>

            {/* Engine 3: Hybrid (Premium) */}
            <Card className="p-8 border-2 border-red-500 bg-red-50 relative">
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                Most Popular
              </div>

              <div className="flex items-center gap-3 mb-6">
                <Zap size={32} className="text-red-500" />
                <h3 className="text-2xl font-semibold text-slate-900">Hybrid Growth System</h3>
              </div>

              <h4 className="text-xl font-semibold text-slate-900 mb-4">
                Compound Growth—Authority + Outreach Working Together
              </h4>

              <p className="text-slate-600 mb-6">
                Combine both systems: content warms audiences, outbound closes deals. Your sales team only talks to hot
                leads.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  "Everything Inbound + Outbound",
                  "Warm audience targeting",
                  "Closed-loop attribution",
                  "Optimization loop",
                ].map((pill) => (
                  <span key={pill} className="bg-red-200 text-red-700 text-sm px-3 py-1 rounded-full">
                    ✓ {pill}
                  </span>
                ))}
              </div>

              <div className="bg-amber-100 text-amber-700 px-4 py-2 rounded-lg mb-6 text-sm font-semibold">
                15–40+ Qualified Conversations Monthly
              </div>

              <Button className="w-full bg-red-500 hover:bg-red-600 text-white">Build Hybrid System →</Button>

              <p className="text-xs text-slate-600 italic mt-4">
                Best for aggressive growth targets, well-funded, serious about category dominance
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">
            From Audit to Qualified Demos in 60 Days or Less
          </h2>

          <div className="space-y-8">
            {[
              {
                step: 1,
                title: "DISCOVER (2–3 Days)",
                icon: "🔍",
                desc: "We audit your ICP, buying signals, and product-market fit. Deep dive into what's actually working (or not) in your current pipeline.",
              },
              {
                step: 2,
                title: "BUILD (7–14 Days)",
                icon: "🛠️",
                desc: "Positioning frameworks, outreach sequences, content templates, landing assets—all customized to your ICP and value prop.",
              },
              {
                step: 3,
                title: "LAUNCH (Day 1–30)",
                icon: "🚀",
                desc: "Targeted outbound + authority content run simultaneously. Warm your ICP, book qualified demos, track every touchpoint.",
              },
              {
                step: 4,
                title: "OPTIMIZE (Ongoing)",
                icon: "📈",
                desc: "Continuous iteration, attribution analysis, and scaling. We double down on what converts, cut what doesn't.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex gap-6 animate-fade-in"
                style={{ animationDelay: `${item.step * 100}ms` }}
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                  {item.step < 4 && <div className="w-1 h-12 bg-red-200"></div>}
                </div>

                <div className="pb-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{item.icon}</span>
                    <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-slate-600 text-lg">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section id="proof" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-red-500 text-center mb-16">
            $2.9M Generated • 23 Inbound Demos/Month • 7-Week Sales Cycles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Featured Case */}
            <Card className="md:col-span-1 p-8 bg-slate-100 border-none">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full"></div>
                <div>
                  <p className="font-bold text-slate-900">SaaS Founder</p>
                  <p className="text-sm text-slate-600">HR Tech Vertical</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4">60 Days: 0 → 23 Inbound Demos</h3>

              <ul className="space-y-2 text-slate-600 text-sm">
                <li>✓ Built inbound engine from scratch</li>
                <li>✓ Closed 7 customers in first quarter</li>
                <li>✓ Average deal: $18K ARR</li>
                <li>✓ 7-week sales cycle</li>
              </ul>
            </Card>

            {/* Quick Wins */}
            <Card className="p-8 border-2 border-slate-200 bg-white">
              <p className="text-4xl font-bold text-red-500 mb-2">41</p>
              <p className="font-bold text-slate-900 mb-2">New Customers Acquired</p>
              <p className="text-slate-600 text-sm">Average conversion rate: 22% demo-to-paid</p>
            </Card>

            <Card className="p-8 border-2 border-slate-200 bg-white">
              <p className="text-4xl font-bold text-red-500 mb-2">187</p>
              <p className="font-bold text-slate-900 mb-2">Demos Booked</p>
              <p className="text-slate-600 text-sm">100% qualified against ICP criteria</p>
            </Card>

            <Card className="p-8 border-2 border-slate-200 bg-white">
              <p className="text-4xl font-bold text-red-500 mb-2">$2.9M</p>
              <p className="font-bold text-slate-900 mb-2">Pipeline Created</p>
              <p className="text-slate-600 text-sm">Full CRM attribution, verified tracking</p>
            </Card>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-12">
            Calculate Your Potential Pipeline Value
          </h2>

          <Card className="p-8 border-2 border-red-200 bg-gradient-to-br from-red-50 to-transparent">
            <div className="space-y-8">
              {/* Deal Value */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Average Deal Value: ${dealValue.toLocaleString()}
                </label>
                <input
                  type="range"
                  min="10000"
                  max="500000"
                  step="10000"
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>$10K</span>
                  <span>$500K</span>
                </div>
              </div>

              {/* Conversion Rate */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Demo → Paid Conversion Rate: {conversionRate}%
                </label>
                <input
                  type="range"
                  min="5"
                  max="40"
                  value={conversionRate}
                  onChange={(e) => setConversionRate(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>5%</span>
                  <span>40%</span>
                </div>
              </div>

              {/* Target Demos */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Target Demos/Month: {targetDemos}
                </label>
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={targetDemos}
                  onChange={(e) => setTargetDemos(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>10</span>
                  <span>50</span>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="mt-12 pt-8 border-t border-red-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Estimated Monthly Pipeline</p>
                  <p className="text-4xl font-bold text-red-500">${(roi.monthlyPipeline / 1000).toFixed(0)}K</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Estimated Annual Impact</p>
                  <p className="text-4xl font-bold text-red-500">${(roi.annualRevenue / 1000000).toFixed(1)}M</p>
                </div>
              </div>

              <p className="text-xs text-slate-500 text-center mt-6 italic">
                Conservative estimate—actual results vary by vertical and deal complexity
              </p>

              <Button className="w-full mt-6 bg-red-500 hover:bg-red-600 text-white py-6 text-lg">
                Book a Call to Validate These Numbers →
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-l-4 border-amber-400">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            Pipeline Promise
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Pipeline Guarantee—No Fluff, No Loopholes</h2>

          <p className="text-lg text-slate-700 mb-8">
            If we don't deliver 15 qualified conversations in your first 60 days (Hybrid or Outbound), we work for free
            until we do. No catches. No fine print.
            <br />
            <span className="font-semibold">We only win when you get results.</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["Verified Results (CRM-tracked)", "Founder-Owned Replies", "Full Transparency Dashboard"].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="text-2xl">✓</span>
                <span className="text-slate-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-12">Questions Founders Actually Ask</h2>

          <Accordion type="single" collapsible className="space-y-4">
            {[
              {
                q: "How fast will I see results?",
                a: "Timeline depends on your chosen system: Outbound Precision (14–30 days), Inbound Authority (60–90 days), Hybrid System (30 days outbound, 90 days compounding inbound). We build predictable pipeline, not overnight miracles.",
              },
              {
                q: "Do I need to be visible as a founder?",
                a: "Only for Inbound Authority—you'll be the voice of your brand. Outbound Precision works behind the scenes. Hybrid combines both: you build authority while we run targeted outreach.",
              },
              {
                q: 'What counts as a "qualified conversation"?',
                a: "Company size & vertical match, decision-maker role, active buying signals, budget alignment confirmed. No tire-kickers. Only prospects ready for real conversations.",
              },
              {
                q: "How do you integrate with our CRM?",
                a: "Native integrations with HubSpot, Pipedrive, Close, Salesforce, and custom Notion/Airtable workflows. Full attribution tracking visible in your dashboard.",
              },
              {
                q: "What are typical demo-to-paid conversion rates?",
                a: "Industry average is 10–30% depending on complexity. Our clients typically see 18–25% because we pre-screen against your ICP criteria.",
              },
              {
                q: "What's your contract structure?",
                a: "Month-to-month for Outbound, 90-day minimum for Inbound, 6-month for Hybrid. Our Pipeline Guarantee applies—we work free until we deliver.",
              },
            ].map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border border-slate-200 rounded-lg px-6">
                <AccordionTrigger className="py-4 hover:no-underline text-lg font-semibold text-slate-900">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 pb-4">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-500 to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-4">Ready to Stop Chasing and Start Closing?</h2>

          <p className="text-xl opacity-90 mb-2">
            We only accept 3 new founders per month to protect results quality. Book your slot before we're full for
            December.
          </p>

          <div className="inline-block bg-red-600 px-4 py-2 rounded-full text-lg font-bold mb-8 animate-pulse">
            🔥 2 Slots Remaining This Month
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Button className="bg-white text-red-500 hover:bg-slate-100 px-8 py-6 text-lg rounded-lg shadow-2xl hover:scale-105 transition-transform">
              Book My Free Strategy Call
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white text-white hover:bg-red-600 px-8 py-6 text-lg rounded-lg bg-transparent"
            >
              <Send size={20} className="mr-2" />
              Message on WhatsApp Now
            </Button>
          </div>

          <p className="text-sm opacity-80">60-minute audit • Zero pressure • Founder replies personally</p>
        </div>
      </section>

      {/* Popup */}
      {showPopup && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <Card className="p-6 max-w-sm shadow-2xl border-2 border-red-500">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-bold text-slate-900 mb-2">Want 15–40 demos next month?</h3>

            <div className="flex gap-2">
              <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm">Book Call</Button>
              <Button variant="outline" className="flex-1 border-red-500 text-red-500 text-sm bg-transparent">
                <Send size={16} />
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Sticky Mobile CTA Bar */}
      {isScrolled && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 md:hidden z-40 animate-slide-up">
          <div className="flex gap-2">
            <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white">Book Call</Button>
            <Button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900">
              <Send size={20} />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
