"use client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import Link from "next/link";

interface UserData {
  email: string;
  password: string;
}

export function LoginForm({
  className,
  handleSubmit,
  setUserLoginData,
  isLoading,
  userLoginData,
  ...props
}: React.ComponentProps<"div"> & {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  setUserLoginData: React.Dispatch<React.SetStateAction<UserData>>,
  userLoginData: { email: string; password: string;},
  isLoading: boolean
}) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={userLoginData.email}
                  onChange={(e) => setUserLoginData((prev) => ({
                    ...prev,
                    email: e.target.value
                  }))}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input 
                id="password" 
                type="password" 
                required 
                value={userLoginData.password}
                onChange={(e) => setUserLoginData((prev) => ({
                  ...prev,
                  password: e.target.value
                }))}
                />
              </Field>
              <Field>
                {isLoading ? (
                  <Button type="submit">Loading...</Button>
                ) : (
                  <Button type="submit">Login</Button>
                )}
                <Button variant="outline" type="button">
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link href="/auth/signup">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
