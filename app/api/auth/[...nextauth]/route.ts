import User from "@/models/User.model";
import NextAuth, { type NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from 'next-auth/providers/google';
import bcrypt from 'bcryptjs'
import { connectDB } from "@/lib/db";


export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt"
  },
  providers: [
    CredentialsProvider({
        name: "Credentials",
        credentials: {
            email: {},
            password: {}
        },
       async authorize(credentials){
           await connectDB(); 
           if(!credentials) return null;
           const user = await User.findOne({ email: credentials.email });
           if(!user){
            throw new Error("NO_USER")
           }
          const isValidPass = await bcrypt.compare(credentials.password, user.password);

          if(!isValidPass) {
            throw new Error("WRONG_PASSWORD")
          }
          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name
          }
           
       },
    }),
    GoogleProvider({
      clientId: process.env.CLIENT_ID!,
      clientSecret: process.env.CLIENT_SECRET!
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if(user){
        token.id = user.id;
        token.email = user.email
      }
      return token;
    },
    async session({ session, token }){
      if(token){
        session.user.id = token.id;
        session.user.email = token.email
      }
      return session
    }
  },
  pages: {
    signIn: "/auth/signin",   // fixed typo: was "singin"
    signOut: "/",
    newUser: "/new-user"
  }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST };
