import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { useCollection } from "@/lib/cms";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";
import t4 from "@/assets/team-4.jpg";

const FALLBACK_IMAGES = [t1, t2, t3, t4];

interface Member {
  id: string;
  name: string;
  role: string;
  expertise: string | null;
  image_url: string | null;
}

export function Team() {
  const { data } = useCollection<Member>("team_members");
  const team = data ?? [];

  return (
    <section id="team" className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="The team"
          title="Meet the PressKnight crew"
          description="A senior, hand-picked team of engineers, designers, and strategists you can trust with your brand."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-border/60 bg-surface shadow-card transition-all hover:border-primary/40 hover:shadow-elegant"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={m.image_url || FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]}
                  alt={m.name}
                  loading="lazy"
                  width={768}
                  height={896}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                {m.expertise && (
                  <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                    {m.expertise}
                  </div>
                )}
                <div className="mt-1 font-display text-lg font-semibold">{m.name}</div>
                <div className="text-sm text-muted-foreground">{m.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
