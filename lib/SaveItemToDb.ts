import { ItemsType } from "@/app/dashboard/page";
import axios from "axios";

type SaveItemResponse = {
    success: boolean;
    message: string;
    payload: ItemsType;
}

export default async function SaveItemToDB(value: ItemsType, userId: string){
    const res = await axios.post<SaveItemResponse>('/api/save-item', {
        ...value,
        userId
    });
    return res.data;
}
