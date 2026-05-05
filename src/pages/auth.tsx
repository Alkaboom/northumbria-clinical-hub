import { useState } from "react";
import { useLocation, Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Heart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-context";
import { findUserByEmail, saveUser } from "@/lib/storage";
import type { User } from "@/lib/storage";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type LoginFormValues = z.infer<typeof loginSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;

interface AuthPageProps {
  mode: "login" | "register";
}

function LoginForm() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const [error, setError] = useState("");

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginFormValues) {
    setError("");
    const user = findUserByEmail(values.email);
    if (!user || user.password !== values.password) {
      setError("Invalid email or password. Please try again.");
      return;
    }
    login(user);
    setLocation("/dashboard");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3" data-testid="text-login-error">
            {error}
          </div>
        )}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email address</FormLabel>
              <FormControl>
                <Input type="email" placeholder="redacted@example.invalid" {...field} data-testid="input-email-login" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Enter your password" {...field} data-testid="input-password-login" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" size="lg" data-testid="button-submit-login">
          Sign In
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-primary font-medium hover:underline">
            Create one here
          </Link>
        </p>
      </form>
    </Form>
  );
}

function RegisterForm() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const [error, setError] = useState("");

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  function onSubmit(values: RegisterFormValues) {
    setError("");
    const existing = findUserByEmail(values.email);
    if (existing) {
      setError("An account with this email already exists. Please sign in.");
      return;
    }
    const user: User = {
      id: crypto.randomUUID(),
      name: values.name,
      email: values.email,
      password: values.password,
      createdAt: new Date().toISOString(),
    };
    saveUser(user);
    login(user);
    setLocation("/dashboard");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3" data-testid="text-register-error">
            {error}
          </div>
        )}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Emma Johnson" {...field} data-testid="input-name-register" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email address</FormLabel>
              <FormControl>
                <Input type="email" placeholder="redacted@example.invalid" {...field} data-testid="input-email-register" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="At least 8 characters" {...field} data-testid="input-password-register" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Repeat your password" {...field} data-testid="input-confirm-password-register" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" size="lg" data-testid="button-submit-register">
          Create Account
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-medium hover:underline">
            Sign in here
          </Link>
        </p>
      </form>
    </Form>
  );
}

export default function AuthPage({ mode }: AuthPageProps) {
  const isLogin = mode === "login";

  return (
    <div className="min-h-screen bg-[hsl(210,20%,98%)] flex flex-col">
      {/* Top bar */}
      <div className="bg-[hsl(211,100%,40%)] py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-white hover:text-blue-100 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to home</span>
          </Link>
          <div className="flex items-center gap-2 text-white">
            <Heart className="w-4 h-4" fill="currentColor" />
            <span className="text-sm font-semibold">Northumbria Clinical Hub</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-md">
          <Card className="shadow-lg border-[hsl(214,20%,88%)]">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto bg-[hsl(211,100%,40%)] rounded-full p-3 w-14 h-14 flex items-center justify-center mb-3">
                <Heart className="w-7 h-7 text-white" fill="currentColor" />
              </div>
              <CardTitle className="text-2xl font-bold text-[hsl(213,31%,15%)]">
                {isLogin ? "Welcome back" : "Create your account"}
              </CardTitle>
              <CardDescription className="text-[hsl(213,20%,45%)]">
                {isLogin
                  ? "Sign in to access your clinical placement preparation dashboard."
                  : "Join Northumbria Clinical Hub and start tracking your placement readiness."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLogin ? <LoginForm /> : <RegisterForm />}
            </CardContent>
          </Card>
          <p className="text-center text-xs text-[hsl(213,20%,55%)] mt-6">
            Your data is stored locally on this device. For academic use only.
          </p>
        </div>
      </div>
    </div>
  );
}
