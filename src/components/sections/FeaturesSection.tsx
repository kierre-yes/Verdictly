"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { 
  Brain, 
  Zap, 
  Shield, 
  Users, 
  BarChart3, 
  Lightbulb, 
  Sparkles,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const mustardYellow = "#D4AF37";
const darkBlue = "#080e6e";

export default function FeaturesSection() {
  const shouldReduceMotion = useReducedMotion();

  const features = [
    {
      icon: Brain,
      title: "Ember AI Assistant",
      description: "Get instant answers about Philippine laws, regulations, and legal procedures from our specialized AI trained on local legislation.",
      benefits: ["Philippine Legal Knowledge", "24/7 Availability", "Contextual Responses"],
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: Users,
      title: "Community Discussions",
      description: "Join thoughtful discussions with fellow Filipinos passionate about law and politics in a Reddit-style format.",
      benefits: ["Topic-based Forums", "Expert Contributors", "Moderated Discussions"],
      color: "from-green-500 to-teal-600"
    },
    {
      icon: Shield,
      title: "Verified Sources",
      description: "Access curated collections of trusted legislation, court decisions, and official government documents.",
      benefits: ["Official Documents", "Fact-checked Content", "Citation Links"],
      color: "from-red-500 to-rose-600"
    },
    {
      icon: Lightbulb,
      title: "Critical Thinking Tools",
      description: "Challenge your perspectives with structured debate formats and evidence-based discussion frameworks.",
      benefits: ["Debate Structure", "Source Verification", "Bias Detection"],
      color: "from-indigo-500 to-blue-600"
    },
    {
      icon: BarChart3,
      title: "Legal Research Hub",
      description: "Comprehensive database of Philippine laws, jurisprudence, and legal analysis tools for deeper understanding.",
      benefits: ["Case Law Database", "Legal Templates", "Research Tools"],
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: Zap,
      title: "Real-time Updates",
      description: "Stay informed with the latest political developments, new legislation, and court decisions as they happen.",
      benefits: ["News Alerts", "Legislative Tracking", "Policy Updates"],
      color: "from-yellow-500 to-orange-600"
    }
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
    <section id="features" className="relative py-24 bg-gradient-to-b from-gray-50 to-white dark:from-zinc-900 dark:to-zinc-800">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-8 -left-8 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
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
              className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-700 dark:text-blue-300 border-blue-200/50"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Powerful Features
            </Badge>
          </motion.div>

          <motion.h2 
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Everything you need for
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              informed discussions
            </span>
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            A comprehensive platform designed specifically for Filipino law and politics enthusiasts, 
            combining community-driven discussions with AI-powered legal assistance.
          </motion.p>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Card className="h-full bg-white/70 dark:bg-zinc-800/70 backdrop-blur-sm border-gray-200/50 dark:border-zinc-700/50 shadow-lg hover:shadow-2xl transition-all duration-300">
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div 
                      className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r ${feature.color} shadow-lg`}
                    >
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <motion.div
                      whileHover={shouldReduceMotion ? {} : { rotate: 45 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <ArrowRight className="w-5 h-5 text-gray-400" />
                    </motion.div>
                  </div>

                  <div>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {feature.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="text-center mt-16"
        >
          <motion.div variants={itemVariants}>
            <div 
              className="inline-flex p-8 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-200/50 dark:border-zinc-700/50"
              style={{
                background: `linear-gradient(135deg, ${darkBlue}15 0%, ${mustardYellow}15 100%)`
              }}
            >
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Ready to join the community?
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
                  Join thousands of Filipinos already engaging in informed legal and political discussions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="text-white shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`
                    }}
                  >
                    Start Free Trial
                  </Button>
                  <Button variant="outline" size="lg">
                    View Demo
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
