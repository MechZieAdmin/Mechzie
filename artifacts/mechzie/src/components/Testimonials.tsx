import {
  PiShieldCheck,
  PiLightning,
  PiMapPin,
  PiPhoneCall,
  PiCreditCard,
  PiLifebuoy,
} from "react-icons/pi";
import { SpotlightCard, TiltCard, FadeSlideIn, StaggeredGrid, staggerItem } from "@/components/ui/card-animations";
import { motion } from "framer-motion";

const pillars = [
  {
    Icon: PiShieldCheck,
    title: "Verified mechanics only",
    desc: "Our team checks every mechanic's documents before they can go online and take a single job.",
  },
  {
    Icon: PiLightning,
    title: "The first to accept comes to you",
    desc: "We send your request to nearby mechanics at the same time. The first to accept comes to you — no calling around.",
  },
  {
    Icon: PiMapPin,
    title: "Live tracking all the way",
    desc: "Follow your mechanic on the map and see exactly when they'll arrive.",
  },
  {
    Icon: PiPhoneCall,
    title: "Talk in the app",
    desc: "Call or chat inside the app, so you can explain the problem without sharing your number.",
  },
  {
    Icon: PiCreditCard,
    title: "Clear, in-app payment",
    desc: "Pay safely in the app. You see every charge before you pay — no arguing at the roadside.",
  },
  {
    Icon: PiLifebuoy,
    title: "Booking for someone else",
    desc: "Send help to a family member or friend and choose who the mechanic contacts — you or them.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <FadeSlideIn>
            <span className="section-divider mb-5" />
          </FadeSlideIn>
          <FadeSlideIn delay={0.06}>
            <h2
              className="text-[clamp(2.6rem,6vw,4.2rem)] leading-none text-foreground mb-5"
              style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.06em" }}
            >
              Why Riders Trust MechZie
            </h2>
          </FadeSlideIn>
          <FadeSlideIn delay={0.12}>
            <p className="text-muted-foreground text-base leading-relaxed max-w-md">
              Not promises — here's how it actually works.
            </p>
          </FadeSlideIn>
        </div>

        {/* Cards */}
        <StaggeredGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl">
          {pillars.map((pillar, i) => (
            <motion.div key={i} variants={staggerItem}>
              <TiltCard maxTilt={6}>
                <SpotlightCard className="p-6 h-full group">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                    <pillar.Icon size={20} />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground mb-2 leading-snug tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{pillar.desc}</p>
                </SpotlightCard>
              </TiltCard>
            </motion.div>
          ))}
        </StaggeredGrid>
      </div>
    </section>
  );
}
