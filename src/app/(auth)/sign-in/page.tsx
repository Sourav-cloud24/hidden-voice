"use client";

import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { signinSchema, signupSchema } from "@/Schemas/signUpSchema";
import * as z from "zod";
import { signIn } from "next-auth/react";

export default function SignIn() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<z.infer<typeof signinSchema>>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      // identifier: "",
      password: "",
    },
  });

  const onSubmit = async(data:z.infer<typeof signinSchema>) => {
    console.log("Alert console---", data)
    const response = await signIn("credentials", {
      identifier: data.identifier,
      password: data.password,
      redirect: false,
    })
    if (response?.ok) {
      router.replace("/dashboard");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-4xl font-bold text-center mb-6">
          Join Us and Start Your Journey!
        </h2>
        <p className="text-gray-30 text-center mb-3">
          Sign in to start your journey with us!
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Email */}

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>

            <input
              type="email"
              placeholder="Enter email"
              {...register("identifier")}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
            />
            {errors.identifier && (
              <p className="text-sm mt-1 text-red-600">
                {errors.identifier.message}
              </p>
            )}
          </div>

          {/* Password */}

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>

            <input
              type="password"
              placeholder="Enter password"
              {...register("password")}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
            />

            {errors.password && (
              <p className="text-sm mt-1 text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}

          <button
            type="submit"
            disabled={
              isSubmitting
            }
            className="w-full py-2 bg-black text-white font-semibold rounded-lg hover:bg-black/90 transition"
          >
            {isSubmitting ? "Signing in...." : "Sign In"}
          </button>
        </form>

        {/* Login Link */}

        <p className="text-sm text-center mt-6 text-gray-600">
          Donot have an account?
          <span className="text-blue-600 cursor-pointer ml-1">Sign Up</span>
        </p>
      </div>
    </div>
  );
}
