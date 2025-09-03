"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Sparkles,
  ArrowRight,
  Award,
  Globe,
  TrendingUp,
  Shield
} from "lucide-react";
import Image from "next/image";

const mustardYellow = "#D4AF37";
const darkBlue = "#080e6e";

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  const values = [
    {
      icon: Target,
      title: "Truth",
      description: "We prioritize verified information and reliable sources to combat misinformation in Philippine politics and law.",
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: Heart,
      title: "Community",
      description: "Building connections among Filipinos who share a passion for legal knowledge and civic engagement.",
      color: "from-red-500 to-pink-600"
    },
    {
      icon: TrendingUp,
      title: "Education",
      description: "Empowering citizens with knowledge and critical thinking skills to make informed decisions about their governance.",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "Maintaining the highest standards of accuracy and transparency in all our content and AI responses.",
      color: "from-purple-500 to-indigo-600"
    }
  ];

  const stats = [
    { number: "5K+", label: "Community Members", icon: Users },
    { number: "500+", label: "Legal Discussions", icon: Target },
    { number: "1K+", label: "Verified Sources", icon: Award },
    { number: "24/7", label: "Ember AI Available", icon: Globe }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-white to-gray-50 dark:from-zinc-900 dark:to-zinc-800">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -right-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -left-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <Badge 
              variant="secondary" 
              className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-700 dark:text-purple-300 border-purple-200/50"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Our Story
            </Badge>
          </motion.div>

          <motion.h2 
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Transforming decisions
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              one choice at a time
            </span>
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            Born from a passion for informed civic engagement, Verdictly empowers Filipinos 
            to navigate law and politics with confidence, clarity, and community support.
          </motion.p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
              Fighting Misinformation Through Community
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                As an aspiring lawyer from the Philippines, I've witnessed firsthand how misinformation 
                and unreliable sources can mislead well-meaning citizens on important legal and political matters. 
                The proliferation of fake news has made it increasingly difficult for Filipinos to make 
                informed decisions about the issues that affect their lives.
              </p>
              <p>
                Verdictly was born from the need to create a trusted space where Filipinos passionate about 
                law and politics can engage in meaningful discussions backed by verified sources. By combining 
                Reddit-style community discussions with Ember AI—trained specifically on Philippine legal 
                knowledge—we provide a platform that promotes critical thinking and informed dialogue.
              </p>
              <p>
                Today, we're building a community of engaged citizens, law students, legal professionals, 
                and anyone interested in Philippine governance. Our mission is clear: to combat misinformation 
                and foster informed civic engagement through community-driven learning and AI-assisted research.
              </p>
            </div>
            <Button 
              size="lg"
              className="text-white shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`
              }}
            >
              Join Our Mission
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="aspect-square bg-gradient-to-br p-12 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`
                }}
              >
                <div className="text-center text-white">
                  <Eye className="w-16 h-16 mx-auto mb-4 opacity-90" />
                  <h4 className="text-2xl font-bold mb-2">Our Vision</h4>
                  <p className="text-lg opacity-90">
                    A world where every decision is informed, intentional, and impactful
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="text-center p-6 bg-white/70 dark:bg-zinc-800/70 backdrop-blur-sm border-gray-200/50 dark:border-zinc-700/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-3xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Our Core Values
          </motion.h3>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            The principles that guide every decision we make and every feature we build
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Card className="h-full bg-white/70 dark:bg-zinc-800/70 backdrop-blur-sm border-gray-200/50 dark:border-zinc-700/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div 
                      className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r ${value.color} shadow-lg`}
                    >
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                      {value.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="text-center"
        >
          <motion.div variants={itemVariants}>
            <div 
              className="inline-flex p-8 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-200/50 dark:border-zinc-700/50"
              style={{
                background: `linear-gradient(135deg, ${darkBlue}15 0%, ${mustardYellow}15 100%)`
              }}
            >
              <div className="text-center max-w-2xl">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Ready to join our community?
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Join thousands of Filipinos who are already engaging in meaningful discussions 
                  about law and politics. Start your journey to more informed civic participation today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="text-white shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`
                    }}
                  >
                    Start Your Free Trial
                  </Button>
                  <Button variant="outline" size="lg">
                    Contact Us
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
