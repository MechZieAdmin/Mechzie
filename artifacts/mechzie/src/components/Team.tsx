import { useState } from "react";
import { motion } from "framer-motion";
import {
  FadeSlideIn,
  StaggeredGrid,
  staggerItem,
} from "@/components/ui/card-animations";

export interface TeamMember {
  name: string;
  designation: string;
  initials: string;
  image?: string;
}

const teamPhoto = (file: string) =>
  `${import.meta.env.BASE_URL}images/team/${file}`;

export const teamMembers: TeamMember[] = [
  { name: "A.Ganesh", designation: "Founder", initials: "AG", image: teamPhoto("ganesh.jpeg") },
  { name: "Vignan Muraharirao", designation: "Co-Founder", initials: "VM", image: teamPhoto("vignan.jpeg") },
  { name: "Ananth", designation: "CTO", initials: "A", image: teamPhoto("ananth.jpeg") },
  { name: "Siva Santosh", designation: "Platform Engineer", initials: "SS", image: teamPhoto("siva-santosh.jpeg") },
  { name: "Thrishank Chintham", designation: "Full Stack Developer", initials: "TC", image: teamPhoto("thrishank.jpeg") },
  { name: "Jyotish Kumar Borra", designation: "UI/UX Developer", initials: "JB", image: teamPhoto("jyotish.jpeg") },
  { name: "Sudarshan", designation: "Flutter Developer", initials: "S", image: teamPhoto("sudarshan.jpeg") },
  { name: "Priya", designation: "Design Engineer", initials: "P", image: teamPhoto("priya.jpeg") },
];

interface TeamCardProps {
  member: TeamMember;
  index?: number;
}

export function TeamCard({ member, index }: TeamCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(member.image) && !imageFailed;

  return (
    <motion.article
      variants={staggerItem}
      className="group relative w-full"
      aria-label={`${member.name}, ${member.designation}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border/70 bg-secondary shadow-[0_18px_45px_-28px_rgba(0,0,0,0.85)] transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-primary/40 group-hover:shadow-[0_28px_55px_-28px_hsl(var(--primary)/0.35)] motion-reduce:transform-none">
        {showImage ? (
          <img
            src={member.image}
            alt={`Portrait of ${member.name}`}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="team-portrait absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 via-secondary to-background"
            aria-hidden="true"
          >
            <span
              className="text-[clamp(3.4rem,7vw,5.5rem)] leading-none text-primary/80"
              style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.08em" }}
            >
              {member.initials}
            </span>
          </div>
        )}

        {/* Soft top scrim keeps the index legible on bright studio backdrops */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent"
        />
        {/* Deep bottom scrim anchors the name and role over any photo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-black via-black/65 to-transparent"
        />

        {typeof index === "number" && (
          <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.18em] text-white/75 sm:left-5 sm:top-5">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary" />
            {String(index + 1).padStart(2, "0")}
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
          <span
            aria-hidden="true"
            className="mb-3 block h-[2px] w-6 bg-primary transition-[width] duration-300 ease-out group-hover:w-12"
          />
          <p className="text-[9px] font-semibold uppercase leading-none tracking-[0.16em] text-primary sm:text-[10.5px] sm:tracking-[0.2em]">
            {member.designation}
          </p>
          <h3
            className="mt-2 text-[1.35rem] leading-[0.92] text-white sm:text-[1.6rem]"
            style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.05em" }}
          >
            {member.name}
          </h3>
        </div>
      </div>
    </motion.article>
  );
}

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative overflow-hidden border-t border-border bg-secondary/45 py-24 md:py-32"
    >
      {/* Blueprint grid + warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--border) / 0.55) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border) / 0.55) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-primary/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-14rem] left-[-8%] h-[28rem] w-[28rem] rounded-full bg-primary/[0.05] blur-3xl"
      />

      <div className="container relative mx-auto px-6">
        <div className="mb-14 grid gap-7 lg:mb-16 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <FadeSlideIn>
              <div className="mb-5 flex items-center gap-3">
                <span className="section-divider" />
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
                  Meet the team
                </span>
              </div>
            </FadeSlideIn>
            <FadeSlideIn delay={0.06}>
              <h2
                id="team-heading"
                className="text-[clamp(2.75rem,6.2vw,4.4rem)] leading-[0.94] text-foreground"
                style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.06em" }}
              >
                The People Behind <span className="text-primary">MechZie</span>
              </h2>
            </FadeSlideIn>
          </div>

          <FadeSlideIn delay={0.12} className="lg:col-span-5 lg:border-l lg:border-border/70 lg:pl-8">
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:max-w-md">
              A small, hands-on crew of engineers and designers building a clearer,
              more dependable roadside rescue experience.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <span className="inline-flex items-center gap-2 text-primary">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
                08 people
              </span>
              <span aria-hidden="true" className="hidden h-px w-6 bg-border sm:block" />
              <span>Engineering · Design · Product</span>
            </div>
          </FadeSlideIn>
        </div>

        <StaggeredGrid className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5" stagger={0.06}>
          {teamMembers.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </StaggeredGrid>
      </div>
    </section>
  );
}
