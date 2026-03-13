
"use client"
import { SignupForm } from "@/components/signup-form"
import { useState } from "react";
import { toast } from "sonner";
import SignupUser from "@/lib/SignupUser";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export type ApiResponse = {
  success: boolean
  message: string;
  errorCode?: string;
  payload?: {
    id: string;
    name: string;
  }
}

export default function Page() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [UserData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(UserData.password !== UserData.confirmPassword){
      toast.error("Password isn't matching");
      return;
    }
    try{
      setIsLoading(true);
      if(!UserData){
        toast.error("No data found from your side.")
        return;
      }
        const res: ApiResponse = await SignupUser({name: UserData.name, email: UserData.email, password: UserData.password})
      if(!res || !res?.success){
        toast.error(res.message);
        return;
      }
      const signinRes = await signIn("credentials", {
      email: UserData.email,
      password: UserData.password,
      redirect: false
    });
    if(!signinRes){
        console.log("Error loggin user.");
        toast.error("Invalid Credentials.");
        return;
    }
      toast.success(res.message);
      router.push('/dashboard');
      return;
      }
      catch(error) {
      if(error instanceof Error){
        console.log("Error:- ", error);
        toast.error(error.message);
        return;
      }else{
        console.log("Error:- ", error);
        return;
      }
    }
    finally {
      setIsLoading(false);
    }
  }
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <SignupForm userSignupData={UserData} setUserSignupData={setUserData} handleCreateAccount={handleSubmit} isLoading={isLoading}/>
      </div>
    </div>
  )
}