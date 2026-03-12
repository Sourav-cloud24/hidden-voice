"use client";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import axios from "axios";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

const VerifyCode = () => {
  const params = useParams();
  const [code, setCode] = useState("");
  const maxLength = 6;
  const router = useRouter();

  const verifyUserWithCode = async () => {
    try {
      const response = await axios.post("/api/verify-code", {
        username: params.username,
        code: code,
      });
      if (response.data.success) {
        router.replace("/sign-in");
      }
      console.log("RESPONSE....", response)
    } catch (error) {
      console.error("Error verifying user:", error);
    }
  };
  return (
    <div>
      {/* <Field className="w-fit">
      <FieldLabel htmlFor="digits-only">Digits Only</FieldLabel> */}
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-5xl font-bold mb-4 text-center">
            Verify Your Account
          </h1>
          <p className="text-[16px] text-center mb-2">Enter the verification code sent to your email</p>
          <InputOTP
            id="digits-only"
            maxLength={6}
            value={code}
            onChange={(value) => setCode(value)}
            pattern={REGEXP_ONLY_DIGITS}
          >
            <InputOTPGroup>
              {Array.from({ length: maxLength }).map((_, index) => {
                return <InputOTPSlot key={index} index={index} />;
              })}
            </InputOTPGroup>
          </InputOTP>
          <div className="text-center">
            <button
              className="mt-3 py-2 text-center px-6 rounded-md cursor-pointer bg-black text-white  disabled:bg-gray-400 disabled:cursor-not-allowed"
              onClick={verifyUserWithCode}
              disabled={code.length !== maxLength}
            >
              Verify
            </button>
          </div>
        </div>
      </div>
      {/* </Field> */}
    </div>
  );
};

export default VerifyCode;
