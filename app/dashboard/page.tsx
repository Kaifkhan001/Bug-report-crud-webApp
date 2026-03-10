"use client"

import Data from "@/components/ui/Data"
import UserForm from "@/components/ui/user-input-form"
import SaveItemToDB from "@/lib/SaveItemToDb";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export type Status = 'pending' | 'in-progress' | 'completed';
export type Priority = 'low' | 'meduim' | 'high';

export interface ItemsType {
     _id?: string;
     title: string;
     description: string;
     status: Status;
     priority: Priority;
     dueDate: string;
    }



export default function Dashboard() {
  const { data: session, status } = useSession();
  const [items, setItems] = useState<ItemsType[]>([]);
  const [loading, setLoading] = useState(false);

  // fetch all items from db when component loads
  useEffect(() => {
    if(status === "authenticated" && session?.user?.id){
      fetchItems();
    }
  }, [status, session])

  const fetchItems = async() => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/get-items?userId=${session?.user?.id}`);
      if(res.data.success){
        setItems(res.data.payload);
      }
    } catch (error) {
      console.log("Error fetching items:- ", error);
      toast.error("Failed to load your bug reports");
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = async(value: ItemsType) => {
    console.log("Value:- ", value);
    SaveItemToDB(value, session?.user.id || "")
    .then((res) => {
      if(res?.success){
      toast.success(res.message);
      // add the new item with its id from db
      setItems((prev) => [res.payload, ...prev]);
      return;
    }
    })
    .catch((error) => {
      console.log("Error Saving the item data to the db.");
      toast.error(error.message);
      return;
    })
    
  }

  const handleDelete = async(itemId: string) => {
    try {
      const res = await axios.delete('/api/delete-item', {
        data: { itemId, userId: session?.user?.id }
      });
      if(res.data.success){
        toast.success("Bug report deleted");
        setItems((prev) => prev.filter((item) => item._id !== itemId));
      }
    } catch (error) {
      console.log("Error deleting item:- ", error);
      toast.error("Something went wrong while deleting");
    }
  }

  const handleUpdate = async(itemId: string, updatedData: Partial<ItemsType>) => {
    try {
      const res = await axios.put('/api/update-item', {
        itemId,
        userId: session?.user?.id,
        ...updatedData
      });
      if(res.data.success){
        toast.success("Bug report updated");
        setItems((prev) => prev.map((item) => item._id === itemId ? res.data.payload : item));
      }
    } catch (error) {
      console.log("Error updating item:- ", error);
      toast.error("Something went wrong while updating");
    }
  }
  

  return (
   <div className="min-h-screen w-full flex flex-col items-center justify-start gap-6 p-6 ">
    <UserForm handleSubmit={handleSubmit}/>
    {loading ? (
      <div className="flex w-full max-w-2xl flex-col gap-6 min-h-[30vh] overflow-y-auto border border-gray-500 px-4 py-6 rounded-2xl items-center justify-center">
        <p className="text-muted-foreground">Loading your reports...</p>
      </div>
    ) : (
      <Data items={items} onDelete={handleDelete} onUpdate={handleUpdate}/>
    )}
   </div>
  )
}
