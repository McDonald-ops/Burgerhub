"use client";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";

import { useToast } from "@/components/ToastProvider";

export default function SignInPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [message, setMessage] = useState("");
  const { addToast } = useToast();

  const onSubmit = async (data) => {
    setMessage("");
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    if (res?.error) {
      setMessage("Invalid email or password.");
      addToast("Invalid email or password.", "error");
    } else {
      addToast("Signed in successfully", "success");
      window.location.href = "/";
    }
  };

  return (
    <div className="mx-auto max-w-sm w-full px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Sign in</h1>
      {message && <div className="mb-3 text-red-600 text-sm">{message}</div>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            className="mt-1 w-full border rounded px-3 py-2"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            className="mt-1 w-full border rounded px-3 py-2"
            {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 characters" } })}
          />
          {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded bg-black text-white py-2 hover:bg-gray-800 disabled:opacity-50"
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <p className="mt-3 text-sm">Don't have an account? <Link className="text-blue-600" href="/signup">Sign up</Link></p>
    </div>
  );
}