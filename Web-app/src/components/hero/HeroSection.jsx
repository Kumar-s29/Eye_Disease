import { Component, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";
import AnimatedButton from "../common/AnimatedButton";
import ParticleBackground from "../common/ParticleBackground";
import ScanEffect from "./ScanEffect";

const withImportRetry = (importer, retries = 2, delay = 350) => {
  return new Promise((resolve, reject) => {
    importer()
      .then(resolve)
      .catch((error) => {
        if (retries <= 0) {
          reject(error);
          return;
        }

        setTimeout(() => {
          withImportRetry(importer, retries - 1, delay)
            .then(resolve)
            .catch(reject);
        }, delay);
      });
  });
};

const Eye3DScene = lazy(() => withImportRetry(() => import("./Eye3DScene")));

function StaticEyeFallback() {
  return (
    <div className="relative flex h-[360px] items-center justify-center rounded-[1.5rem] bg-gradient-to-b from-slate-900 to-slate-800 md:h-[430px]">
      <img
        src="/examples/sclera-good.svg"
        alt="Eye sample fallback"
        className="h-[82%] w-[82%] rounded-2xl object-cover opacity-90"
      />
      <p className="absolute bottom-4 rounded-full bg-black/40 px-3 py-1 text-xs text-slate-200">
        3D preview unavailable right now
      </p>
    </div>
  );
}

class EyeSceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Render static fallback to keep hero stable if WebGL/lazy load fails.
  }

  render() {
    if (this.state.hasError) {
      return <StaticEyeFallback />;
    }

    return this.props.children;
  }
}

const slideUp = {
  hidden: { opacity: 0, y: 34 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, delay: i * 0.13, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] border border-white/50 bg-gradient-to-br from-white/85 via-blue-50/80 to-indigo-50/70 p-6 shadow-glow sm:p-10 lg:p-12">
      <ParticleBackground />

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-7">
          <motion.p
            custom={0}
            variants={slideUp}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-medicalBlue/20 bg-white/75 px-4 py-2 text-sm font-semibold text-medicalBlue"
          >
            AI Healthcare Screening Platform
          </motion.p>

          <motion.h1
            custom={1}
            variants={slideUp}
            initial="hidden"
            animate="show"
            className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl"
          >
            AI-Powered Detection of Anemia and Jaundice
          </motion.h1>

          <motion.p
            custom={2}
            variants={slideUp}
            initial="hidden"
            animate="show"
            className="max-w-xl text-base text-slate-600 sm:text-lg"
          >
            Upload conjunctiva or sclera eye images and receive instant AI
            predictions with confidence scoring, severity insights, and
            explainability heatmaps.
          </motion.p>

          <motion.div
            custom={3}
            variants={slideUp}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-4"
          >
            <Link to="/diagnose">
              <AnimatedButton className="flex items-center gap-2">
                Start Diagnosis
                <ArrowRight size={18} />
              </AnimatedButton>
            </Link>
            <a href="#how-it-works">
              <AnimatedButton
                variant="secondary"
                className="flex items-center gap-2"
              >
                <PlayCircle size={18} />
                Learn More
              </AnimatedButton>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.24 }}
          className="relative"
        >
          <div className="absolute -left-4 -top-4 h-16 w-16 rounded-full bg-medicalBlue/30 blur-2xl" />
          <div className="absolute -bottom-6 -right-4 h-20 w-20 rounded-full bg-medicalTeal/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/30 p-3 backdrop-blur-sm">
            <EyeSceneErrorBoundary>
              <Suspense
                fallback={
                  <div className="flex h-[360px] items-center justify-center rounded-[1.5rem] bg-slate-900 text-sm text-slate-200 md:h-[430px]">
                    Loading 3D eye model...
                  </div>
                }
              >
                <Eye3DScene />
              </Suspense>
            </EyeSceneErrorBoundary>
            <ScanEffect />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
