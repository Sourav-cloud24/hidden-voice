"use client";

import { Switch } from "@/components/ui/switch";
import { AcceptMessageSchema } from "@/Schemas/acceptMessageSchema";
import { ApiResponse } from "@/types/ApiResponse";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import { useCallback } from "react";
import { useForm } from "react-hook-form";

const SwitchBox = () => {
  const { register, watch, setValue } = useForm({
    resolver: zodResolver(AcceptMessageSchema),
  });

  const acceptMessages = watch("acceptMessages");

  const fetchAcceptMessage = useCallback(async () => {
    try {
      const res = await axios.get<ApiResponse>("/api/accept-messages");
      setValue("acceptMessages", res.data.isAcceptingMessages ?? false);
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
    }
  }, [setValue]);

  const handleSwitchChange = async () => {
    try {
      const res = await axios.post<ApiResponse>("/api/accept-messages", {
        acceptMessages: !acceptMessages,
      });
      setValue("acceptMessages", !acceptMessages);
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
    }
  };
  return (
    <div>
      <Switch
        {...register("acceptMessages")}
        checked={acceptMessages}
        onCheckedChange={handleSwitchChange}
      />
      <span>
        Accept messages: {acceptMessages ? "On" : "Off"}
      </span>
    </div>
  );
};

export default SwitchBox;
