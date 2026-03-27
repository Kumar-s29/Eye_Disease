import { motion } from "framer-motion";
import {
  BrainCircuit,
  Camera,
  Lock,
  ScanEye,
  ShieldCheck,
  Sparkle,
  Stethoscope,
} from "lucide-react";
import HeroSection from "../components/hero/HeroSection";
import GlassCard from "../components/ui/GlassCard";
import useScrollAnimation from "../hooks/useScrollAnimation";

const steps = [
  {
    title: "Upload Eye Image",
    icon: Camera,
    text: "Conjunctiva for anemia or sclera for jaundice.",
  },
  {
    title: "AI Model Analysis",
    icon: BrainCircuit,
    text: "Vision model analyzes visual biomarkers instantly.",
  },
  {
    title: "Receive Prediction Result",
    icon: ScanEye,
    text: "Get prediction, confidence, severity, and Grad-CAM.",
  },
];

const features = [
  "AI-powered medical image analysis",
  "Instant prediction results",
  "Explainable AI with Grad-CAM visualization",
  "Privacy-first design and secure flow",
  "Session-based prediction history",
];

const benefits = [
  "Early health risk detection",
  "Fast screening for triage support",
  "Accessible AI healthcare tool",
  "Useful for research and education",
];

export default function Home() {
  const reveal = useScrollAnimation();

  return (
    <div className="space-y-12 md:space-y-16">
      <HeroSection />

      <section id="how-it-works" ref={reveal.ref} className="space-y-6">
        <h2 className="text-3xl font-bold text-slate-900">How It Works</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              animate={reveal.isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <GlassCard className="h-full">
                <step.icon className="mb-4 text-medicalBlue" />
                <h3 className="text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{step.text}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <GlassCard>
          <h2 className="text-2xl font-bold text-slate-900">Features</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {features.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Sparkle size={15} className="mt-1 text-medicalBlue" />
                {item}
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <h2 className="text-2xl font-bold text-slate-900">Benefits</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {benefits.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Stethoscope size={15} className="mt-1 text-medicalTeal" />
                {item}
              </li>
            ))}
          </ul>
        </GlassCard>
      </section>

      <section>
        <GlassCard className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-white/65 p-4">
            <Lock className="text-medicalBlue" />
            <h3 className="mt-3 font-semibold text-slate-900">
              Images are not stored permanently
            </h3>
          </div>
          <div className="rounded-2xl bg-white/65 p-4">
            <ShieldCheck className="text-medicalTeal" />
            <h3 className="mt-3 font-semibold text-slate-900">
              Secure processing pipeline
            </h3>
          </div>
          <div className="rounded-2xl bg-white/65 p-4">
            <BrainCircuit className="text-aiPurple" />
            <h3 className="mt-3 font-semibold text-slate-900">
              Privacy-first architecture
            </h3>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
