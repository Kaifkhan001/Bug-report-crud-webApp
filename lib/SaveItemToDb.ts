import { ItemsType } from "@/app/dashboard/page";
import axios from "axios";

export default async function SaveItemToDB(value: ItemsType, userId: string){
    console.log("Saving item for user:- ", userId);
    const res = await axios.post('/api/save-item', {
        ...value,
        userId
    });
    console.log("Save item res:- ", res.data);
    return res.data;
}
