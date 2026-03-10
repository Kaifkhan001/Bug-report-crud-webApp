import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full h-screen bg-black text-white flex items-center justify-center flex-col md:flex-row px-6 gap-3">
      <div className="w-full  h-1/2 md:w-1/2 flex flex-col items-start justify-center gap-4 ">
      <h2 className="text-3xl font-bold">© 2026 CRUD Playground</h2>
      <span className="">This application is built for learning, testing, and experimenting with core CRUD operations.
      Created to practice real-world logic, clean structure, and a bit of sanity while coding.
      No users were harmed. A few bugs were, eventually.</span>
       </div>
      <div className="w-full  h-1/2 md:w-1/2 flex items-start justify-start ">
      <Image 
      src={'/Image01.jpg'}
      width={500}
      height={500}
      alt="Picture of the Home page"
      className="rounded-xl"
      />  
      </div>
      
    </div>
  )
}
