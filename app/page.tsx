export default function Page() {
  const faqs = [
    {
      q: "How does RetainIQ detect cancellation attempts?",
      a: "RetainIQ integrates via webhooks with your subscription provider (Stripe, Lemon Squeezy, etc.) and monitors cancellation events in real time, triggering personalized retention flows before the subscription ends."
    },
    {
      q: "What kind of retention offers can I present?",
      a: "You can offer discounts, billing pauses, plan downgrades, or custom messages — all automatically selected based on the customer's usage history and behavior analytics."
    },
    {
      q: "Do I need to change my existing checkout or billing setup?",
      a: "No. RetainIQ works alongside your existing setup via webhooks and an embeddable widget snippet. Integration takes under 15 minutes."
    }
  ];

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-20">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-widest uppercase">
          Subscription Retention
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Losing Subscribers.<br />
          <span className="text-[#58a6ff]">Retain Them Automatically.</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 leading-relaxed">
          RetainIQ detects cancellation attempts and instantly presents personalized offers — discounts, pauses, or downgrades — so you keep more customers without lifting a finger.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200"
        >
          Start Retaining for $19/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">No credit card required to try. Cancel anytime.</p>
      </section>

      {/* Features row */}
      <section className="max-w-3xl w-full grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: "⚡", title: "Instant Detection", desc: "Webhook-powered cancellation detection in real time." },
          { icon: "🎯", title: "Smart Offers", desc: "Behavior-based discounts, pauses, and downgrades." },
          { icon: "🔌", title: "Easy Embed", desc: "Drop-in widget. Live in under 15 minutes." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full mb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-extrabold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to slash churn</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited cancellation flows",
              "Discount, pause & downgrade offers",
              "Webhook integrations (Stripe, LS)",
              "Embeddable retention widget",
              "Analytics dashboard",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[#c9d1d9] text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full mb-16" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} RetainIQ. All rights reserved.
      </footer>
    </main>
  );
}
