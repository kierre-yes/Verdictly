"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "~/components/ui/button";
// Removed unused imports (Badge, AnimatePresence, ChevronDown, X) to avoid dead code
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "~/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "~/components/ui/sheet";
import { Menu, Sparkles, Shield, Users, BarChart3, Zap } from "lucide-react";

const mustardYellow = "#D4AF37";
const darkBlue = "#080e6e";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const features = [
    { title: "AI-Powered Analysis", description: "Get intelligent insights with advanced machine learning", icon: Zap, href: "/features/ai" },
    { title: "Real-time Collaboration", description: "Work together with your team in real-time", icon: Users, href: "/features/collaboration" },
    { title: "Advanced Analytics", description: "Deep insights and comprehensive reporting", icon: BarChart3, href: "/features/analytics" },
    { title: "Enterprise Security", description: "Bank-grade security and compliance", icon: Shield, href: "/features/security" },
  ];

  return (
    <motion.header
      initial={{ y: shouldReduceMotion ? 0 : -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60"
      role="navigation"
      aria-label="Primary"
      style={{ willChange: "transform, opacity" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <motion.div whileHover={shouldReduceMotion ? {} : { scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
            <Link href="/" className="flex items-center space-x-3" aria-label="Verdictly home">
              <Image src="/assets/verdictly_logo.png" alt="" width={32} height={32} className="drop-shadow-sm" />
              <span className="font-bold text-xl text-gray-900 dark:text-white">Verdictly</span>
            </Link>
          </motion.div>


          <div className="absolute left-1/2 transform -translate-x-1/2">
            <NavigationMenu className="hidden md:flex" aria-label="Site">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-10">Features</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[500px] lg:w-[600px] lg:grid-cols-[.75fr_1fr]">
                      <div className="row-span-3">
                        <div
                          className="flex h-full w-full select-none flex-col justify-end rounded-md p-6 no-underline outline-none focus:shadow-md"
                          style={{ background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)` }}
                          aria-hidden="true"
                        >
                          <Sparkles className="h-6 w-6 text-white mb-2" aria-hidden="true" />
                          <div className="mb-2 mt-4 text-lg font-medium text-white">Verdictly Platform</div>
                          <p className="text-sm leading-tight text-white/80">
                            Transform uncertainty into clarity with AI-powered decision making.
                          </p>
                        </div>
                      </div>
                      {features.map((feature) => (
                        <NavigationMenuLink key={feature.title} asChild>
                          <button
                            onClick={() => {
                              const element = document.getElementById('features');
                              element?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground w-full text-left"
                          >
                            <div className="flex items-center space-x-2">
                              <feature.icon className="h-4 w-4" aria-hidden="true" />
                              <div className="text-sm font-medium leading-none">{feature.title}</div>
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{feature.description}</p>
                          </button>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <button
                    onClick={() => {
                      const element = document.getElementById('pricing');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                  >
                    Pricing
                  </button>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <button
                    onClick={() => {
                      const element = document.getElementById('about');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                  >
                    About
                  </button>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Spacer for balance */}
          <div className="w-[120px] hidden md:block"></div>


          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Toggle menu">
                <Menu className="h-6 w-6" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]" aria-label="Mobile">
              <div className="flex flex-col space-y-6 mt-6">
                <div className="flex items-center space-x-2">
                  <Image src="/assets/verdictly_logo.png" alt="" width={24} height={24} className="rounded" />
                  <span className="font-bold text-lg">Verdictly</span>
                </div>

                <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
                  <div>
                    <h3 className="font-medium text-sm text-gray-500 uppercase tracking-wider mb-3">Features</h3>
                    <div className="space-y-2">
                      {features.map((feature) => (
                        <button
                          key={feature.title}
                          onClick={() => {
                            const element = document.getElementById('features');
                            element?.scrollIntoView({ behavior: 'smooth' });
                            setIsOpen(false);
                          }}
                          className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent transition-colors w-full text-left"
                        >
                          <feature.icon className="h-4 w-4 text-gray-500" aria-hidden="true" />
                          <div>
                            <div className="font-medium text-sm">{feature.title}</div>
                            <div className="text-xs text-gray-500">{feature.description}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button 
                      onClick={() => {
                        const element = document.getElementById('pricing');
                        element?.scrollIntoView({ behavior: 'smooth' });
                        setIsOpen(false);
                      }}
                      className="block p-2 rounded-md hover:bg-accent transition-colors w-full text-left"
                    >
                      Pricing
                    </button>
                    <button 
                      onClick={() => {
                        const element = document.getElementById('about');
                        element?.scrollIntoView({ behavior: 'smooth' });
                        setIsOpen(false);
                      }}
                      className="block p-2 rounded-md hover:bg-accent transition-colors w-full text-left"
                    >
                      About
                    </button>
                  </div>
                </nav>

              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
