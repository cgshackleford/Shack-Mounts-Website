import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Wind, Wrench, Compass, Truck, Radio, Waves, ShoppingCart, Mail } from "lucide-react";

const features = [
  { icon: Shield, title: "IP68 / MIL-STD-810G", desc: "Built to survive dust, water, shocks, and real-world abuse." },
  { icon: Wind, title: "Stable in 60 mph winds", desc: "Triple-layer vibration dampening keeps link steady off-road." },
  { icon: Zap, title: "90-second deployment", desc: "Tool-free setup with quick-release clamp and magnetic base." },
  { icon: Wrench, title: "Vehicle-ready", desc: "Clamp (1–4”), 200-lb magnet, 1.5–5 ft telescoping mast." },
  { icon: Compass, title: "Precision alignment", desc: "Bubble level, compass, and glow markers for night ops." },
  { icon: Waves, title: "Starlink compatible", desc: "Manual dish adapter with 0–90° tilt and 360° rotation." },
];

const useCases = [
  { icon: Truck, title: "Outdoor & Overlanding", desc: "Keep cameras rolling and work uploading—anywhere you park." },
  { icon: Radio, title: "First Responders", desc: "Reliable comms for incident command, SAR, and disaster relief." },
  { icon: Shield, title: "Military / Tactical", desc: "Rapid field deployment for forward teams and FOBs." },
];

const faqs = [
  { q: "Will this work with my vehicle?", a: "Yes—use the quick-release clamp (1–4” width) or the 200-lb magnetic base on suitable metal surfaces." },
  { q: "Is it really tool-free?", a: "Yes, field setup is under 90 seconds without tools. Stow and go just as fast." },
  { q: "What about rain, dust, and mud?", a: "The system targets IP68 ingress protection and MIL-STD-810G testing on production units." },
  { q: "Do you sell direct to agencies?", a: "Yes, we support bulk/contract orders for departments and units. Ask about first responder pricing." },
];

function SectionTitle({ kicker, title, subtitle }) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <div className="uppercase tracking-widest text-xs text-white/60">{kicker}</div>
      <h2 className="mt-2 text-3xl md:text-4xl font-semibold leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-white/80">{subtitle}</p>}
    </div>
  );
}

export default function ShackMountsLanding() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-[#0b0f14] text-white overflow-x-hidden">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-[60vmax] w-[60vmax] rounded-full blur-3xl opacity-30"
             style={{background: "radial-gradient(circle at 30% 30%, #22d3ee, transparent 60%)"}}/>
        <div className="absolute -bottom-40 -right-40 h-[60vmax] w-[60vmax] rounded-full blur-3xl opacity-25"
             style={{background: "radial-gradient(circle at 70% 70%, #a78bfa, transparent 60%)"}}/>
      </div>

      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5"/>
          <span className="font-semibold tracking-wide">Shack Mounts</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#use" className="hover:text-white">Use Cases</a>
          <a href="#specs" className="hover:text-white">Specs</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
        <a href="#preorder" className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-xl bg-white text-black">
          <ShoppingCart className="h-4 w-4"/> Preorder
        </a>
      </nav>

      <header className="max-w-6xl mx-auto px-4 pt-10 md:pt-20 pb-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              className="text-4xl md:text-6xl font-semibold leading-tight"
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.8}}
            >
              Unbreakable Vehicle-Mounted Connectivity
            </motion.h1>
            <p className="mt-4 text-white/80 text-lg">
              A rugged, fully mechanical Starlink mount for outdoor explorers, first responders, and military teams. Deploy in under 90 seconds. Stay online in rough terrain and high winds.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#preorder" className="px-5 py-3 rounded-xl bg-white text-black font-medium">Preorder — from $379</a>
              <a href="#features" className="px-5 py-3 rounded-xl border border-white/20 hover:border-white/40">See features</a>
            </div>
            <p className="mt-3 text-xs text-white/60">Agencies & units: bulk pricing available.</p>
          </div>
          <div>
            <div className="aspect-video rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl grid place-items-center text-white/60">
              <span>Product demo area</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 pb-10 text-center text-white/50 text-sm">
        Field-tested with local responders and overland crews • Designed & assembled in the USA
      </div>

      <section id="features" className="max-w-6xl mx-auto px-4 py-16">
        <SectionTitle kicker="Features" title="Built for missions and mountains" subtitle="Everything you need for reliable, rapid deployment—nothing you don’t." />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({icon:Icon, title, desc}, i) => (
            <div key={i} className="p-5 rounded-2xl border border-white/10 bg-white/5">
              <Icon className="h-5 w-5"/>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-2 text-white/80 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="use" className="max-w-6xl mx-auto px-4 py-16">
        <SectionTitle kicker="Use Cases" title="One system, three theaters" />
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {useCases.map(({icon:Icon, title, desc}, i) => (
            <div key={i} className="p-5 rounded-2xl border border-white/10 bg-white/5">
              <Icon className="h-5 w-5"/>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-2 text-white/80 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="specs" className="max-w-6xl mx-auto px-4 py-16">
        <SectionTitle kicker="Specs" title="Field-ready hardware" />
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl border border-white/10 bg-white/5">
            <h3 className="font-semibold">Core Case</h3>
            <ul className="mt-3 text-sm text-white/80 space-y-2 list-disc list-inside">
              <li>6061-T6 aluminum frame with reinforced inserts</li>
              <li>1.5 lbs • 9” × 4.5” × 1.8” collapsed</li>
              <li>0–90° tilt • 360° rotation</li>
              <li>Glow markers • compass • bubble level</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl border border-white/10 bg-white/5">
            <h3 className="font-semibold">Vehicle Add-On</h3>
            <ul className="mt-3 text-sm text-white/80 space-y-2 list-disc list-inside">
              <li>Quick-release clamp (1–4” width)</li>
              <li>200-lb magnetic base</li>
              <li>1.5–5 ft telescoping mast with gel dampers</li>
              <li>Tool-free setup in under 90 seconds</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="pricing" className="max-w-6xl mx-auto px-4 py-16">
        <SectionTitle kicker="Pricing" title="Choose your kit" />
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
            <div className="text-sm uppercase tracking-widest text-white/60">Base Package</div>
            <div className="mt-2 text-4xl font-semibold">$379</div>
            <ul className="mt-4 text-sm text-white/80 space-y-2 list-disc list-inside">
              <li>Core Case</li>
              <li>Vehicle Add-On</li>
              <li>Hard Case</li>
            </ul>
            <a href="#preorder" className="mt-6 inline-block px-4 py-2 rounded-xl bg-white text-black">Preorder</a>
          </div>
          <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
            <div className="text-sm uppercase tracking-widest text-white/60">Premium Bundle</div>
            <div className="mt-2 text-4xl font-semibold">$479</div>
            <ul className="mt-4 text-sm text-white/80 space-y-2 list-disc list-inside">
              <li>Everything in Base</li>
              <li>Protective cover</li>
              <li>Wind stabilization kit</li>
              <li>Beacon mount</li>
            </ul>
            <a href="#preorder" className="mt-6 inline-block px-4 py-2 rounded-xl bg-white text-black">Preorder</a>
          </div>
        </div>
      </section>

      <section id="preorder" className="max-w-3xl mx-auto px-4 py-16">
        <SectionTitle kicker="Preorder" title="Be first in line" subtitle="We’ll notify you the moment units are ready. Departments and units: ask about bulk pricing." />
        <form
          className="mt-8 flex flex-col sm:flex-row gap-3"
          onSubmit={(e)=>{e.preventDefault(); alert(`Thanks! We'll be in touch at ${email}.`); setEmail("");}}
        >
          <input
            required
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Email address"
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/40"
          />
          <button type="submit" className="px-5 py-3 rounded-xl bg-white text-black font-medium inline-flex items-center gap-2">
            <Mail className="h-4 w-4"/> Notify Me
          </button>
        </form>
        <p className="mt-3 text-xs text-center text-white/60">We’ll never share your email. Unsubscribe anytime.</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <SectionTitle kicker="FAQ" title="Answers, fast" />
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {faqs.map((f, i)=> (
            <div key={i} className="p-5 rounded-2xl border border-white/10 bg-white/5">
              <div className="font-medium">{f.q}</div>
              <p className="mt-2 text-sm text-white/80">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-semibold">Shack Mounts, LLC</div>
            <p className="mt-2 text-white/70">Unbreakable connectivity—built for explorers, responders, and warriors.</p>
          </div>
          <div>
            <div className="font-semibold">Contact</div>
            <p className="mt-2 text-white/70">Email: hello@shackmounts.com</p>
            <p className="text-white/70">Instagram / YouTube / X: @shackmounts</p>
          </div>
          <div>
            <div className="font-semibold">Links</div>
            <p className="mt-2 text-white/70"><a className="hover:underline" href="#preorder">Preorder</a> · <a className="hover:underline" href="#pricing">Pricing</a> · <a className="hover:underline" href="#specs">Specs</a></p>
          </div>
        </div>
        <div className="text-center text-white/50 text-xs pb-6">© {new Date().getFullYear()} Shack Mounts. All rights reserved.</div>
      </footer>
    </div>
  );
}