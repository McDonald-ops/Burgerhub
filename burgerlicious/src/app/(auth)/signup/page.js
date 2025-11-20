"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Link from "next/link";
import { useToast } from "@/components/ToastProvider";

export default function SignUpPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [message, setMessage] = useState("");
  const { addToast } = useToast();

  const onSubmit = async (data) => {
    setMessage("");
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, password: data.password }),
      });
      const json = await res.json();
      if (!res.ok) {
        const msg = json?.message || "Signup failed.";
        setMessage(msg);
        addToast(msg, "error");
        return;
      }
      const msg = "Account created! You can now sign in.";
      setMessage(msg);
      addToast(msg, "success");
    } catch (err) {
      setMessage("Server error. Try again.");
      addToast("Server error. Try again.", "error");
    }
  };

  return (
    <div className="mx-auto max-w-sm w-full px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Sign up</h1>
      {message && <div className="mb-3 text-sm text-green-700">{message}</div>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            type="text"
            className="mt-1 w-full border rounded px-3 py-2"
            {...register("name", { required: "Name is required", minLength: { value: 2, message: "Min 2 characters" } })}
          />
          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
        </div>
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
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>
      <p className="mt-3 text-sm">Already have an account? <Link className="text-blue-600" href="/signin">Sign in</Link></p>
    </div>
  );
}