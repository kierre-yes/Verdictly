"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { 
  Check, 
  X, 
  Crown, 
  Rocket, 
  Building2, 
  Sparkles,
  ArrowRight,
  Star
} from "lucide-react";

const mustardYellow = "#D4AF37";
const darkBlue = "#080e6e";

export default function PricingSection() {
  const shouldReduceMotion = useReducedMotion();

  const plans = [
    {
      name: "Community",
      icon: Rocket,
      price: "Free",
      period: "forever",
      description: "Perfect for individuals passionate about Philippine law and politics who want to join the discussion.",
      features: [
        { name: "Access to all community discussions", included: true },
        { name: "Basic Ember AI queries (50/month)", included: true },
        { name: "Verified source access", included: true },
        { name: "Community support", included: true },
        { name: "Premium legal research tools", included: false },
        { name: "Unlimited Ember AI queries", included: false },
        { name: "Priority support", included: false },
        { name: "Advanced moderation tools", included: false }
      ],
      cta: "Join Community",
      popular: false,
      color: "from-gray-500 to-gray-700"
    },
    {
      name: "Advocate",
      icon: Crown,
      price: "₱299",
      period: "per month",
      description: "Ideal for law students, paralegals, and legal professionals who need deeper insights and research capabilities.",
      features: [
        { name: "Everything in Community", included: true },
        { name: "Unlimited Ember AI queries", included: true },
        { name: "Premium legal research tools", included: true },
        { name: "Priority community support", included: true },
        { name: "Advanced citation tools", included: true },
        { name: "Case law analysis features", included: true },
        { name: "Document templates", included: true },
        { name: "Phone support", included: false }
      ],
      cta: "Start Free Trial",
      popular: true,
      color: "from-blue-500 to-purple-600"
    },
    {
      name: "Institution",
      icon: Building2,
      price: "Custom",
      period: "contact us",
      description: "Tailored solutions for law firms, universities, and organizations with specialized requirements.",
      features: [
        { name: "Everything in Advocate", included: true },
        { name: "Custom AI training", included: true },
        { name: "White-label community", included: true },
        { name: "24/7 dedicated support", included: true },
        { name: "Advanced admin controls", included: true },
        { name: "Custom integrations", included: true },
        { name: "Bulk user management", included: true },
        { name: "On-premise deployment", included: true }
      ],
      cta: "Contact Sales",
      popular: false,
      color: "from-purple-500 to-pink-600"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="pricing" className="relative py-24 bg-white dark:bg-zinc-900">

      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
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
              className="bg-gradient-to-r from-green-500/10 to-blue-500/10 text-green-700 dark:text-green-300 border-green-200/50"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Simple Pricing
            </Badge>
          </motion.div>

          <motion.h2 
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Choose the perfect plan
            </span>
            <br />
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              for your needs
            </span>
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            Start free and engage with the community. All plans include access to verified sources 
            and our supportive Filipino law and politics community.
          </motion.p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`relative ${plan.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <Badge 
                    className="text-white shadow-lg px-4 py-1"
                    style={{
                      background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`
                    }}
                  >
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <Card className={`h-full ${plan.popular ? 'ring-2 ring-blue-500/20 shadow-2xl' : 'shadow-lg'} bg-white/70 dark:bg-zinc-800/70 backdrop-blur-sm border-gray-200/50 dark:border-zinc-700/50 hover:shadow-2xl transition-all duration-300`}>
                <CardHeader className="space-y-6 text-center">
                  <div className="flex justify-center">
                    <div 
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-r ${plan.color} shadow-lg`}
                    >
                      <plan.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  <div>
                    <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {plan.name}
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {plan.description}
                    </CardDescription>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-baseline justify-center space-x-1">
                      <span className="text-4xl font-bold text-gray-900 dark:text-white">
                        {plan.price}
                      </span>
                      {plan.price !== "Free" && plan.price !== "Custom" && (
                        <span className="text-gray-600 dark:text-gray-400 text-lg">
                          /{plan.period.split(' ')[1]}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      {plan.period}
                    </p>
                  </div>

                  <Button
                    size="lg"
                    className={`w-full font-semibold ${
                      plan.popular 
                        ? 'text-white shadow-lg' 
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700'
                    }`}
                    style={plan.popular ? {
                      background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`
                    } : undefined}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardHeader>

                <CardContent className="space-y-6">
                  <Separator />
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      What's included:
                    </h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-3">
                          {feature.included ? (
                            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 dark:text-gray-600 flex-shrink-0 mt-0.5" />
                          )}
                          <span className={`text-sm ${
                            feature.included 
                              ? 'text-gray-700 dark:text-gray-300' 
                              : 'text-gray-400 dark:text-gray-600'
                          }`}>
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* FAQ/Additional Info */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="text-center mt-16 max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants}>
            <div className="bg-gray-50 dark:bg-zinc-800/50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Need something custom?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                We understand every institution has unique needs. Our custom solutions 
                can be tailored for law firms, universities, and government agencies with 
                specialized features and dedicated support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" size="lg">
                  Schedule a Demo
                </Button>
                <Button variant="ghost" size="lg" className="text-blue-600 hover:text-blue-700">
                  View Feature Comparison
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
