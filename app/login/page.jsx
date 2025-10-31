"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Label } from "@radix-ui/react-label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { handleLogin } from "../actions";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

const loginSchema = z.object({
  email: z.string().email("Invalid email").min(1, "Email is required"),
  password: z.string().min(1, "Password is required"),
});

const Login = () => {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const { setUser } = useAuth();

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(data) {
    setServerError("");
    const result = await handleLogin(data);

    if (result.status === "success") {
      // Redirect to dashboard or home page
      setUser(result.user);
      router.push("/dashboard");
    } else {
      setServerError(result.message);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/60 p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-3">
            Welcome Back
          </h1>
          <p className="text-gray-600 text-lg">
            Sign in to your account to continue
          </p>
        </div>

        {/* Server error message */}
        {serverError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm font-medium">{serverError}</p>
          </div>
        )}

        <Form {...form}>
          <form
            className="flex flex-col gap-6"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            {/* email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <Label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Email Address
                  </Label>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      {...field}
                      disabled={isSubmitting}
                      className="h-12 px-4 text-base transition-all duration-300 border-2 border-gray-200 hover:border-green-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl bg-white/50"
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm font-medium mt-2" />
                </FormItem>
              )}
            />

            {/* password */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <Label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Password
                  </Label>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      {...field}
                      disabled={isSubmitting}
                      className="h-12 px-4 text-base transition-all duration-300 border-2 border-gray-200 hover:border-green-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl bg-white/50"
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm font-medium mt-2" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 text-base font-semibold bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none rounded-xl shadow-lg hover:shadow-xl mt-2"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </div>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </Form>

        {/* Sign up link */}
        <div className="mt-8 text-center pt-6 border-t border-gray-200/60">
          <p className="text-gray-600">
            Don&apos;t have an account?
            <a
              href="/signup"
              className="text-green-600 hover:text-green-700 font-semibold transition-colors duration-200 hover:underline"
            >
              Sign up here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
