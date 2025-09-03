"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { Github, Twitter, Linkedin, Sparkles, Heart } from "lucide-react";

const mustardYellow = "#D4AF37";
const darkBlue = "#080e6e";

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const footerSections = [
    { title: "Product", links: [{ name: "Features", href: "/features" }, { name: "Pricing", href: "/pricing" }, { name: "Documentation", href: "/docs" }] },
    { title: "Company", links: [{ name: "About", href: "/about" }, { name: "Contact", href: "/contact" }, { name: "Blog", href: "/blog" }] },
    { title: "Legal", links: [{ name: "Privacy Policy", href: "/privacy" }, { name: "Terms of Service", href: "/terms" }, { name: "Security", href: "/security" }] },
  ];

  const socialLinks = [
    { name: "GitHub", icon: Github, href: "https://github.com/verdictly", color: "#333" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/verdictly", color: "#1DA1F2" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/verdictly", color: "#0077B5" },
  ];

  return (
    <footer className="relative bg-white dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800" role="contentinfo" aria-label="Footer">
      {/* Decorative gradient */}
      <div
        className="absolute inset-0 opacity-5"
        style={{ background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)` }}
        aria-hidden="true"
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.4 : 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          className="py-12 border-b border-gray-200 dark:border-zinc-800"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <motion.div whileHover={shouldReduceMotion ? {} : { scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }} className="inline-block mb-4">
              <Badge variant="secondary" className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-700 dark:text-blue-300 border-blue-200/50">
                <Sparkles className="w-3 h-3 mr-1" aria-hidden="true" />
                Stay Updated
              </Badge>
            </motion.div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Get the latest insights</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Subscribe to our newsletter for product updates, decision-making tips, and exclusive content.
            </p>

            <form
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Subscribe to newsletter"
            >
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Email address"
                  autoComplete="email"
                  required
                  className="w-full h-12 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-zinc-800 dark:border-zinc-700 dark:text-white transition-all duration-200"
                />
              </div>
              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="sm:flex-shrink-0"
                style={{ willChange: "transform" }}
              >
                <Button
                  className="w-full sm:w-auto h-12 px-6 text-white shadow-lg font-semibold"
                  style={{ background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)` }}
                  type="submit"
                >
                  Subscribe
                </Button>
              </motion.div>
            </form>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {/* Company Info */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center space-x-3 mb-4" aria-label="Verdictly home">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shadow-sm"
                  style={{ background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)` }}
                  aria-hidden="true"
                >
                  <Image src="/assets/verdictly_logo.png" alt="" width={24} height={24} className="rounded" />
                </div>
                <span className="font-bold text-xl text-gray-900 dark:text-white">Verdictly</span>
              </Link>

              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm">
                Transform uncertainty into clarity with our AI-powered decision platform. Make informed choices that drive success.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    whileHover={shouldReduceMotion ? {} : { scale: 1.08, y: -2, backgroundColor: social.color }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-white shadow-sm"
                    style={{ willChange: "transform, background-color" }}
                  >
                    <social.icon className="w-5 h-5" aria-hidden="true" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Footer Sections */}
            {footerSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                style={{ willChange: "transform, opacity" }}
              >
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
              <p>© 2025 Verdictly. All rights reserved.</p>
              <div className="flex items-center space-x-1" aria-label="Made in the Philippines">
                <span>Made by an aspiring lawyer</span>
                <motion.div
                  animate={shouldReduceMotion ? {} : { scale: [1, 1.2, 1] }}
                  transition={shouldReduceMotion ? { duration: 0.2 } : { duration: 1.5, repeat: Infinity }}
                  aria-hidden="true"
                  style={{ willChange: "transform" }}
                >
                  <Heart className="w-4 h-4 text-red-500 fill-current" />
                </motion.div>
                <span>in the Philippines</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
