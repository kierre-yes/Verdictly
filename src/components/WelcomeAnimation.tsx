"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Button } from "~/components/ui/button";
// Removed unused Badge import to avoid dead code
import { Card } from "~/components/ui/card";
import Link from "next/link";
import Header from "~/components/Header";
import Footer from "~/components/Footer";
import FeaturesSection from "~/components/sections/FeaturesSection";
import PricingSection from "~/components/sections/PricingSection";
import AboutSection from "~/components/sections/AboutSection";

const mustardYellow = "#D4AF37";
const darkBlue = "#080e6e";

export default function WelcomeAnimation() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 relative overflow-hidden">
        {/* Gradient background */}
        <motion.div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`,
            willChange: "opacity",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.4 : 1.2, ease: "easeOut" }}
        />

        {/* Floating Elements Background (decorative) */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.div
            className="absolute -top-4 -right-4 w-72 h-72 bg-white/5 rounded-full blur-3xl"
            style={{ willChange: "transform" }}
            animate={
              shouldReduceMotion
                ? { opacity: 0.5 }
                : { x: [0, 50, 0], y: [0, -30, 0] }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.3 }
                : { duration: 10, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <motion.div
            className="absolute -bottom-8 -left-8 w-96 h-96 bg-white/10 rounded-full blur-3xl"
            style={{ willChange: "transform" }}
            animate={
              shouldReduceMotion
                ? { opacity: 0.5 }
                : { x: [0, -40, 0], y: [0, 20, 0] }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.3 }
                : { duration: 12, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </div>

        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo Section */}
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0.5 : 0.8, ease: "easeOut" }}
              className="mb-8"
              style={{ willChange: "transform, opacity" }}
            >
              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="inline-block"
                style={{ willChange: "transform" }}
              >
                <Image
                  src="/assets/verdictly_logo.png"
                  alt="Verdictly Logo"
                  width={120}
                  height={120}
                  priority
                  sizes="120px"
                  className="mx-auto drop-shadow-2xl"
                />
              </motion.div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: shouldReduceMotion ? 0.5 : 0.8, ease: "easeOut" }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
              style={{ willChange: "transform, opacity" }}
            >
              Make{" "}
              <motion.span
                className="relative inline-block"
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{ willChange: "transform" }}
              >
                <span className="bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent">
                  Informed
                </span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-yellow-200 to-yellow-400 rounded-full"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.2, duration: shouldReduceMotion ? 0.5 : 0.8, ease: "easeOut" }}
                  aria-hidden="true"
                />
              </motion.span>
              <br />
              Decisions
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: shouldReduceMotion ? 0.5 : 0.8, ease: "easeOut" }}
              className="text-xl sm:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed"
              style={{ willChange: "transform, opacity" }}
            >
              A community platform for Filipinos passionate about law and politics, powered by Ember AI.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: shouldReduceMotion ? 0.5 : 0.8, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              style={{ willChange: "transform, opacity" }}
            >
              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{ willChange: "transform" }}
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-slate-900 hover:bg-white/90 shadow-2xl px-8 py-6 text-lg font-semibold h-auto"
                >
                  <Link href="/login">
                    Get Started Free
                    <motion.span
                      className="ml-2 inline-block"
                      animate={shouldReduceMotion ? {} : { x: [0, 4, 0] }}
                      transition={shouldReduceMotion ? { duration: 0.2 } : { duration: 1.5, repeat: Infinity }}
                      aria-hidden="true"
                      style={{ willChange: "transform" }}
                    >
                      →
                    </motion.span>
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{ willChange: "transform" }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white border-2 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 py-6 text-lg h-auto font-semibold"
                >
                  Watch Demo
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: shouldReduceMotion ? 0.5 : 0.8, ease: "easeOut" }}
              className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
              style={{ willChange: "opacity" }}
            >
              {[
                { number: "5K+", label: "Community Members" },
                { number: "500+", label: "Legal Discussions" },
                { number: "24/7", label: "Ember AI Assistant" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + index * 0.1, duration: 0.6, ease: "easeOut" }}
                  style={{ willChange: "transform, opacity" }}
                >
                  <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-6 text-center">
                    <motion.div
                      className="text-2xl font-bold text-white mb-1"
                      whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      style={{ willChange: "transform" }}
                    >
                      {stat.number}
                    </motion.div>
                    <div className="text-white/70 text-sm font-medium">{stat.label}</div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll hint (decorative) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: shouldReduceMotion ? 0.4 : 0.8, ease: "easeOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none"
          aria-hidden="true"
          style={{ willChange: "opacity" }}
        >
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
            transition={shouldReduceMotion ? { duration: 0.2 } : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center"
            style={{ willChange: "transform" }}
          >
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, 12, 0] }}
              transition={shouldReduceMotion ? { duration: 0.2 } : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
              style={{ willChange: "transform" }}
            />
          </motion.div>
        </motion.div>
      </div>
      
      {/* Additional Sections */}
      <FeaturesSection />
      <PricingSection />
      <AboutSection />
      
      <Footer />
    </div>
  );
}
