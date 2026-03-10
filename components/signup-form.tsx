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
import { Input } from "@/components/ui/input";
import Link from "next/link";
import React from "react";

interface UserSignupData {
  name: string;
  email: string,
  password: string,
  confirmPassword: string
}

export function SignupForm({ handleCreateAccount,
  userSignupData,
  setUserSignupData,
  isLoading,
  className,
   ...props }: React.ComponentProps<typeof Card> & {
    className?: string,
    userSignupData: UserSignupData,
    setUserSignupData: React.Dispatch<React.SetStateAction<UserSignupData>>,
    isLoading: boolean,
    handleCreateAccount: (e: React.FormEvent<HTMLFormElement>) => void
   }) {
  return (
    <Card {...props} className={className}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleCreateAccount}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <Input 
              id="name" 
              type="text" 
              placeholder="John Doe" 
              required 
              value={userSignupData.name}
              onChange={(e) => setUserSignupData((prev) => ({
                ...prev,
                name: e.target.value
              }))}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={userSignupData.email}
                onChange={(e) => setUserSignupData((prev) => ({
                  ...prev,
                  email: e.target.value
                }))}
              />
              <FieldDescription>
                We&apos;ll use this to contact you. We will not share your email
                with anyone else.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input 
              id="password" 
              type="password" 
              value={userSignupData.password}
              onChange={(e) => setUserSignupData((prev) => ({
                ...prev,
                password: e.target.value
              }))}
              required />
              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="confirm-password">
                Confirm Password
              </FieldLabel>
              <Input 
              id="confirm-password" 
              type="password" 
              value={userSignupData.confirmPassword}
              onChange={(e) => setUserSignupData((prev) => ({
                ...prev,
                confirmPassword: e.target.value
              }))}
              required />
              <FieldDescription>Please confirm your password.</FieldDescription>
            </Field>
            <FieldGroup>
              <Field>
                {isLoading ? (
                  <Button type="submit" className="cursor-none">Loading...</Button>
                ) : (
                  <Button type="submit" className="hover:cursor-pointer">Create Account</Button>
                )}
                <Button variant="outline" type="button">
                  Sign up with Google
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <Link href="/auth/signin">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
