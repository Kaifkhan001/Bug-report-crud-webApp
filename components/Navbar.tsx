"use client"
import { Navbar01 } from '@/components/ui/shadcn-io/navbar-01';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';

const Navbar = () => {
  const router = useRouter();
  const { data: session, status } = useSession();
  return (
    <div>
      <Navbar01 onSignInClick={() => router.push('/auth/signin')} onCtaClick={() => router.push('/auth/signup')} isLoggedIn={status == "authenticated"} logoutText='Logout' onLogout={() => signOut({ callbackUrl: "/"})} onDashboardClick={() => router.push('/dashboard')}/>
    </div>
  )
}

export default Navbar
