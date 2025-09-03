"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Separator } from "~/components/ui/separator";
import { Badge } from "~/components/ui/badge";
import { Checkbox } from "~/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Eye, EyeOff, Github, Mail, Lock, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";

interface LoginFormProps {
  callbackUrl?: string;
}

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  remember: z.boolean().optional()
});

type FormValues = z.infer<typeof schema>;

export function LoginForm({ callbackUrl }: LoginFormProps) {
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: false },
    mode: "onBlur",
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setFormError("");
    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
        callbackUrl: callbackUrl || "/dashboard",
      });

      if (result?.error) {
        setError("email", { message: "" });
        setError("password", { message: "" });
        setFormError("Invalid email or password");
      } else if (result?.url) {
        window.location.href = result.url;
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleProviderSignIn = async (provider: string) => {
    setLoading(true);
    setFormError("");
    try {
      await signIn(provider, { callbackUrl: callbackUrl || "/dashboard" });
    } catch {
      setFormError("Failed to sign in with provider");
      setLoading(false);
    }
  };

  const onPasswordKeyEvent = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const isOn = e.getModifierState && e.getModifierState("CapsLock");
    setCapsLockOn(isOn);
  };

  const mustardYellow = "#D4AF37";
  const darkBlue = "#080e6e";

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="bg-white/95 dark:bg-zinc-900/95 border shadow-2xl backdrop-blur-sm">
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none rounded-lg"
          style={{
            background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`,
          }}
        />
        
        <CardHeader className="space-y-6 pb-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="inline-block mb-4"
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`,
                }}
              >
                <Lock className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <Badge 
              variant="secondary" 
              className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-700 dark:text-blue-300 border-blue-200/50 mb-4"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Secure Login
            </Badge>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-center space-y-3"
          >
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Welcome back to Verdictly
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400 text-base">
              Rejoin the community and continue your journey to informed civic engagement
            </CardDescription>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-6 relative z-10">
          {/* Social Login Buttons */}
          <div className="space-y-3">
            <Button
              variant="outline"
              onClick={() => handleProviderSignIn("google")}
              disabled={loading}
              className="w-full h-12 font-medium text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-800 transition-all duration-200 shadow-sm cursor-pointer"
            >
              <Mail className="w-5 h-5 mr-3" />
              Continue with Google
            </Button>
            
            <Button
              variant="outline"
              onClick={() => handleProviderSignIn("github")}
              disabled={loading}
              className="w-full h-12 font-medium text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-800 transition-all duration-200 shadow-sm cursor-pointer"
            >
              <Github className="w-5 h-5 mr-3" />
              Continue with GitHub
            </Button>
          </div>
    
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="relative"
          >
            <Separator />
            <div className="absolute inset-0 flex justify-center items-center">
              <span className="bg-white dark:bg-zinc-900 px-4 text-sm text-gray-500 font-medium">
                Or continue with email
              </span>
            </div>
          </motion.div>

          {/* Error Display */}
          {formError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20"
            >
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" />
                <p className="text-sm font-medium text-red-700 dark:text-red-400">{formError}</p>
              </div>
            </motion.div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 relative z-20"
            noValidate
          >

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Email address
              </Label>
              <Input
                {...register("email")}
                id="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                className={`h-12 transition-all duration-200 ${errors.email ? 'border-red-500 focus:ring-red-200' : 'focus:ring-blue-200'}`}
              />
              {errors.email && (
                <p className="text-sm text-red-600 dark:text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Password
              </Label>
              <div className="relative">
                <Input
                  {...register("password")}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  onKeyUp={onPasswordKeyEvent}
                  onKeyDown={onPasswordKeyEvent}
                  className={`h-12 pr-12 transition-all duration-200 ${errors.password ? 'border-red-500 focus:ring-red-200' : 'focus:ring-blue-200'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors z-10 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              {errors.password && (
                <p className="text-sm text-red-600 dark:text-red-400">
                  {errors.password.message}
                </p>
              )}
              
              {capsLockOn && (
                <div className="flex items-center p-2 rounded-lg bg-amber-50 border border-amber-200 dark:bg-amber-900/20 dark:border-amber-800">
                  <AlertCircle className="w-4 h-4 text-amber-600 mr-2" />
                  <span className="text-xs text-amber-700 dark:text-amber-400 font-medium">
                    Caps Lock is on
                  </span>
                </div>
              )}
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <input
                  {...register("remember")}
                  type="checkbox"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span>Remember me</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 text-base font-semibold shadow-lg transition-all duration-200 text-white cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${darkBlue} 0%, ${mustardYellow} 100%)`,
              }}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign in to your account"
              )}
            </Button>
          </form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="text-center pt-6 border-t border-gray-200 dark:border-gray-700"
          >
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 transition-colors"
              >
                Join the community
              </Link>
            </p>
          </motion.div>
        </CardContent>
      </Card>
    </div>
  );
}
