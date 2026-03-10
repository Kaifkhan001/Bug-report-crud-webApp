"use client"
import { LoginForm } from "@/components/login-form"
import { useState } from "react";
import { signIn } from 'next-auth/react';
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Page() {
  const [userLoginData, setUserLoginData] = useState({
    email: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const res = await signIn("credentials", {
      email: userLoginData.email,
      password: userLoginData.password,
      redirect: false
    });
    if(!res?.ok){
        console.log("Error:- ", res?.error);
        toast.error("Error, Please try again.");
        return;
    }
    toast.success("Logged in Successfully.");
    router.push('/dashboard');
    return;
    } catch (error) {
      console.error("Error while logging:- ", error);
      // toast.error(error.message);
      return;
    }finally{
      setIsLoading(false);
    }

    console.log("User data:- ", userLoginData);
  }
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm handleSubmit={handleSubmit} setUserLoginData={setUserLoginData} userLoginData={userLoginData} isLoading={isLoading}/>
      </div>
    </div>
  )
}