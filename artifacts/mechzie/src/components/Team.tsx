import { useState } from "react";
import { motion } from "framer-motion";
import {
  FadeSlideIn,
  SpotlightCard,
  StaggeredGrid,
  TiltCard,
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
}

export function TeamCard({ member }: TeamCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(member.image) && !imageFailed;

  return (
    <motion.article
      variants={staggerItem}
      className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] xl:w-[calc(25%-0.938rem)] max-w-[22rem]"
      aria-label={`${member.name}, ${member.designation}`}
    >
      <TiltCard maxTilt={3} className="h-full">
        <SpotlightCard className="group h-full overflow-hidden">
          <div className="relative aspect-[4/4.4] overflow-hidden bg-secondary">
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle at 50% 28%, hsl(var(--primary) / 0.18), transparent 58%)",
              }}
            />
            {showImage ? (
              <img
                src={member.image}
                alt={`Portrait of ${member.name}`}
                loading="lazy"
                decoding="async"
                onError={() => setImageFailed(true)}
                className="team-portrait relative h-full w-full object-cover object-top"
              />
            ) : (
              <div className="team-portrait relative flex h-full w-full items-center justify-center">
                <span
                  aria-hidden="true"
                  className="text-[clamp(4.5rem,8vw,7rem)] leading-none text-primary/85"
                  style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.08em" }}
                >
                  {member.initials}
                </span>
              </div>
            )}
          </div>

          <div className="relative border-t border-border/70 p-5 text-center">
            <h3 className="font-sans text-base font-semibold tracking-normal text-foreground">
              {member.name}
            </h3>
            <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
              {member.designation}
            </p>
          </div>
        </SpotlightCard>
      </TiltCard>
    </motion.article>
  );
}

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative overflow-hidden border-t border-border bg-secondary/45 py-24 md:py-28"
    >
      <div
        className="absolute left-1/2 top-0 h-[30rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.06] blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <FadeSlideIn>
            <span className="section-divider mx-auto mb-5" />
          </FadeSlideIn>
          <FadeSlideIn delay={0.06}>
            <h2
              id="team-heading"
              className="mb-5 text-[clamp(2.6rem,6vw,4.2rem)] leading-none text-foreground"
              style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.06em" }}
            >
              The People Behind MechZie
            </h2>
          </FadeSlideIn>
          <FadeSlideIn delay={0.12}>
            <p className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground">
              The team designing and building a clearer, more dependable roadside rescue experience.
            </p>
          </FadeSlideIn>
        </div>

        <StaggeredGrid className="flex flex-wrap justify-center gap-5" stagger={0.06}>
          {teamMembers.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </StaggeredGrid>
      </div>
    </section>
  );
}
