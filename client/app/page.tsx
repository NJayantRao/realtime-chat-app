"use client";

import { Button } from "@/components/ui/button";
import apiInstance from "@/lib/api";
import React, { useState } from "react";

const Page = () => {
  const [message, setMessage] = useState<string | null>(null);
  const handleSubmit = async () => {
    try {
      const res = await apiInstance.get("/");
      console.log(res);
      const data = res?.data?.message;
      setMessage(data);
    } catch (error) {
      console.log("[ERROR]: ", error);
    }
  };
  return (
    <div className="flex flex-col gap-5 justify-center items-center h-screen w-full ">
      Welcome to Home Page!
      <Button onClick={handleSubmit}>Ping Backend</Button>
      {message && <div>{message}</div>}
    </div>
  );
};

export default Page;
