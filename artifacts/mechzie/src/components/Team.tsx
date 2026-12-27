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

const leadership = teamMembers.slice(0, 2);
const crew = teamMembers.slice(2);

const memberNumber = (index?: number) =>
  typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

/* ── Founder feature card — horizontal profile plate ───────────────────── */
interface FounderCardProps {
  member: TeamMember;
  index: number;
}

function FounderCard({ member, index }: FounderCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(member.image) && !imageFailed;
  const number = memberNumber(index);

  return (
    <motion.article
      variants={staggerItem}
      className="group relative h-full"
      aria-label={`${member.name}, ${member.designation}`}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)] transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-primary/40 group-hover:shadow-[0_30px_60px_-30px_hsl(var(--primary)/0.35)] motion-reduce:transform-none lg:flex-row">
        {/* Portrait */}
        <div className="relative aspect-[16/11] w-full shrink-0 overflow-hidden bg-secondary sm:aspect-[4/5] lg:w-[46%]">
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
                className="text-[clamp(4rem,9vw,7rem)] leading-none text-primary/80"
                style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.08em" }}
              >
                {member.initials}
              </span>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent"
          />

          {number && (
            <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.18em] text-white/80">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary" />
              {number}
            </span>
          )}
        </div>

        {/* Editorial plate */}
        <div className="relative flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 right-3 select-none text-[8.5rem] leading-none text-primary/[0.08] transition-colors duration-300 group-hover:text-primary/[0.13]"
            style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.04em" }}
          >
            {member.initials}
          </span>

          <div className="relative flex items-center justify-between gap-3">
            <span className="pill-tag">{member.designation}</span>
          </div>

          <div className="relative mt-auto pt-10 lg:pt-14">
            <h3
              className="text-[clamp(2rem,2.7vw,2.65rem)] leading-[0.92] text-foreground"
              style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.05em" }}
            >
              {member.name}
            </h3>
            <span
              aria-hidden="true"
              className="mt-4 block h-[2px] w-9 bg-primary transition-[width] duration-300 ease-out group-hover:w-16"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Crew roster tile — compact horizontal directory row ───────────────── */
interface TeamCardProps {
  member: TeamMember;
  index?: number;
}

export function TeamCard({ member, index }: TeamCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(member.image) && !imageFailed;
  const number = memberNumber(index);

  return (
    <motion.article
      variants={staggerItem}
      className="group relative h-full"
      aria-label={`${member.name}, ${member.designation}`}
    >
      <div className="flex h-full items-center gap-4 rounded-2xl border border-border/70 bg-card/60 p-3 pr-4 transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:bg-card group-hover:shadow-[0_18px_40px_-24px_hsl(var(--primary)/0.35)] motion-reduce:transform-none sm:p-3.5 sm:pr-5">
        {/* Thumbnail */}
        <div className="relative h-[6.5rem] w-[5.25rem] shrink-0 overflow-hidden rounded-xl bg-secondary sm:h-[7rem] sm:w-[5.75rem]">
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
                className="text-[2.5rem] leading-none text-primary/80"
                style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.08em" }}
              >
                {member.initials}
              </span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="min-w-0 flex-1">
          {number && (
            <span className="font-mono text-[9px] tracking-[0.18em] text-muted-foreground/70">
              {number}
            </span>
          )}
          <p className="mt-1.5 text-[9px] font-semibold uppercase leading-none tracking-[0.15em] text-primary sm:text-[10px] sm:tracking-[0.18em]">
            {member.designation}
          </p>
          <h3
            className="mt-2 text-[1.4rem] leading-[0.94] text-foreground sm:text-[1.45rem] xl:text-[1.55rem]"
            style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.05em" }}
          >
            {member.name}
          </h3>
          <span
            aria-hidden="true"
            className="mt-3 block h-[2px] w-5 bg-primary/80 transition-[width] duration-300 ease-out group-hover:w-9"
          />
        </div>
      </div>
    </motion.article>
  );
}

/* ── Team section ──────────────────────────────────────────────────────── */
function GroupLabel({ title, range }: { title: string; range: string }) {
  return (
    <div className="mb-4 flex items-center gap-4 md:mb-5">
      <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.24em] text-foreground/85">
        {title}
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-border/70" />
      <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
        {range}
      </span>
    </div>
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

        {/* Leadership — larger split profile plates */}
        <FadeSlideIn delay={0.04}>
          <GroupLabel title="Leadership" range="01 — 02" />
        </FadeSlideIn>
        <StaggeredGrid className="grid gap-4 sm:grid-cols-2 lg:gap-5" stagger={0.08}>
          {leadership.map((member, index) => (
            <FounderCard key={member.name} member={member} index={index} />
          ))}
        </StaggeredGrid>

        {/* The crew — compact colour roster tiles */}
        <FadeSlideIn delay={0.06}>
          <div className="mt-12 md:mt-14">
            <GroupLabel title="The Crew" range="03 — 08" />
          </div>
        </FadeSlideIn>
        <StaggeredGrid className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3" stagger={0.05}>
          {crew.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index + leadership.length} />
          ))}
        </StaggeredGrid>
      </div>
    </section>
  );
}
