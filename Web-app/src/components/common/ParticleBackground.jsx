import { motion } from "framer-motion";

const particles = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  size: 4 + ((i * 7) % 9),
  left: `${(i * 13) % 100}%`,
  top: `${(i * 29) % 100}%`,
  duration: 8 + (i % 7),
  delay: (i % 5) * 0.4,
}));

export default function ParticleBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem]">
      <div className="hero-grid absolute inset-0" />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-tr from-medicalBlue/20 to-medicalTeal/20 blur-[1px]"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -26, 6, 0],
            x: [0, 12, -10, 0],
            opacity: [0.2, 0.72, 0.35, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}
