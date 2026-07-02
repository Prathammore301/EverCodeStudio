import { motion } from "motion/react";

const clients = [
  { name: "TechVision",   letter: "T", color: "#00D4FF" },
  { name: "NexaGroup",    letter: "N", color: "#2563EB" },
  { name: "Orion Labs",   letter: "O", color: "#7C3AED" },
  { name: "Prisma Co.",   letter: "P", color: "#EC4899" },
  { name: "Vertex Tech",  letter: "V", color: "#F97316" },
  { name: "Solaris",      letter: "S", color: "#FBBF24" },
  { name: "Quantum",      letter: "Q", color: "#00D4FF" },
  { name: "Apex Corp",    letter: "A", color: "#2563EB" },
  { name: "Helios",       letter: "H", color: "#7C3AED" },
  { name: "ZenFlow",      letter: "Z", color: "#EC4899" },
];

function ClientLogo({ client }: { client: (typeof clients)[0] }) {
  return (
    <div className="flex items-center gap-3 px-7 py-3 flex-shrink-0">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors duration-200"
        style={{
          background: `linear-gradient(135deg, ${client.color}22, ${client.color}12)`,
          border: `1px solid ${client.color}28`,
          color: client.color,
        }}
      >
        {client.letter}
      </div>
      <span className="text-sm text-[#0D0E15]/40 font-medium whitespace-nowrap">
        {client.name}
      </span>
    </div>
  );
}

function Dot() {
  return (
    <div
      className="w-1 h-1 rounded-full flex-shrink-0"
      style={{
        background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(0,212,255,0.3))",
      }}
    />
  );
}

export function Marquee() {
  const doubled = [...clients, ...clients];

  return (
    <section className="py-14 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-6 mb-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-[#0D0E15]/38 tracking-wide"
        >
          Trusted by startups, local businesses, and growing brands worldwide.
        </motion.p>
      </div>

      {/* Marquee track */}
      <div className="relative">
        {/* Edge fades */}
        <div
          className="absolute left-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #F8F9FA, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #F8F9FA, transparent)" }}
        />

        <div className="flex overflow-hidden">
          <motion.div
            className="flex items-center"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          >
            {doubled.map((client, i) => (
              <div key={i} className="flex items-center">
                <ClientLogo client={client} />
                {i < doubled.length - 1 && <Dot />}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
