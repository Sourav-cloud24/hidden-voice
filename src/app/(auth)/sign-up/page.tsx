"use client";

import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { ApiResponse } from "@/types/ApiResponse";
import { useDebounce } from "use-debounce";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "@/Schemas/signUpSchema";
import * as z from "zod";

export default function SignUp() {
  const [usernameMessage, setUsernameMessage] = useState("");
  console.log("usernameMessage-->", usernameMessage);
  const router = useRouter();

  const {
    register,
    watch,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const username = watch("username");
  const [debouncedUsername] = useDebounce(username, 500);

  useEffect(() => {
    const checkUsername = async () => {
      if (!debouncedUsername) return;

      //   setUsernameMessage("Checking username...");

      try {
        const response = await axios.get<ApiResponse>(
          `/api/check-username?username=${debouncedUsername}`,
        );

        setUsernameMessage(response.data.message);
      } catch (error) {
        const axiosError = error as AxiosError<ApiResponse>;
        console.log(axiosError.response?.data.message);
        setUsernameMessage(
          axiosError.response?.data.message || "Error checking username",
        );
      }
    };

    checkUsername();
  }, [debouncedUsername]);

  const onSubmit = async (data: z.infer<typeof signupSchema>) => {
    try {
      const response = await axios.post<ApiResponse>("/api/sign-up", data);
      if (response.data.success) {
        router.replace(`/verify/${data.username}`);
      }
    } catch (error) {
      console.error("Error signing up:", error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-4xl font-bold text-center mb-6">
          Join Us and Start Your Journey!
        </h2>
        <p className="text-gray-30 text-center mb-3">
          Sign up to start your journey with us!
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Username */}

          <div>
            <label className="block text-sm font-medium mb-1">Username</label>

            <input
              type="text"
              placeholder="Enter username"
              {...register("username")}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
            />
            {/* {
            errors.username ? (
              <p className="text-sm mt-1 text-red-600">
                {errors.username.message}
              </p>
            ) : (
              usernameMessage && (
                <p className={`text-sm mt-1 text-red-600`}>{usernameMessage}</p>
              )
            )} */}
            {usernameMessage && (
              <p className={`text-sm mt-1 text-red-600`}>{usernameMessage}</p>
            )}
          </div>

          {/* Email */}

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>

            <input
              type="email"
              placeholder="Enter email"
              {...register("email")}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
            />
            {errors.email && (
              <p className="text-sm mt-1 text-red-600">
                {errors.email.message}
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
              isSubmitting || usernameMessage === "Username is already taken"
            }
            className="w-full py-2 bg-black text-white font-semibold rounded-lg hover:bg-black/90 transition"
          >
            {isSubmitting ? "Signing up...." : "Sign Up"}
          </button>
        </form>

        {/* Login Link */}

        <p className="text-sm text-center mt-6 text-gray-600">
          Already have an account?
          <span className="text-blue-600 cursor-pointer ml-1">Login</span>
        </p>
      </div>
    </div>
  );
}
