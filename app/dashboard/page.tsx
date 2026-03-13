"use client"

import Data from "@/components/ui/Data"
import UserForm from "@/components/ui/user-input-form"
import SaveItemToDB from "@/lib/SaveItemToDb";
import { FormType } from "@/models/formSchema.model";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { _ZodBoolean, boolean } from "zod";

export type Status = 'pending' | 'in-progress' | 'completed';
export type Priority = 'low' | 'meduim' | 'high';

type getItemApiResponse = {
   success: boolean;
   message: string;
   errorCode?: string;
   payload?: ItemsType[];
}

export interface ItemsType {
     _id?: string;
     title: string;
     description: string;
     status: Status;
     priority: Priority;
     dueDate: string;
    }

    export type deleteApiResponse  = {
      success: boolean;
      message: string;
      errorCode?: string;
    }

    export type updateApiResponse = {
      success: boolean;
      message: string;
      errorCode?: string;
      payload?: ItemsType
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
      const apiRes = await axios.get<getItemApiResponse>(`/api/get-items?userId=${session?.user?.id}`);
      const res: getItemApiResponse = apiRes.data;
      if(res?.success && res?.payload){
        setItems(res.payload);
      }
    } catch (error) {
      console.log("Error fetching items:- ", error);
      toast.error("Failed to load your bug reports");
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = async(value: ItemsType) => {
    // .then((res) => {
      try{
      const res = await SaveItemToDB(value, session?.user.id || "")
      if(!res || !res?.success) {
        toast.error("No data found");
        return;
      }
      if(res?.success){
      toast.success(res.message);
      toast.success(res.message);
      // add the new item with its id from db
      setItems((prev) => [{
        ...res.payload,
        _id: res.payload._id 
    }, ...prev]);
      return;
       }
     }
    catch(error) {
      if(error instanceof Error){
        console.log("Error Saving the item data to the db.");
        toast.error(error.message);
        return;
      }else{
        console.log("Error Saving the item data to the db.");
        toast.error('Internal Error.');
        return;
      }
    
  }
  }
  const handleDelete = async(itemId: string) => {
    try {
      const res = await axios({
          method: 'delete',
          url: '/api/delete-item',
          data: { itemId, userId: session?.user?.id }
      });
      const result = res.data as unknown as deleteApiResponse;
      if(result.success){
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
      const result = res.data as unknown as updateApiResponse;
      if(result.success){
        toast.success("Bug report updated");
        setItems((prev) => prev.map((item) => item._id === itemId ? (result.payload ?? item) : item));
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
