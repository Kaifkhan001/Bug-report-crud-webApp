import { ApiResponse } from "@/app/auth/signup/page";
import axios from "axios";

export type signupUserRes = {
    success: boolean;
    message: string;
    errorCode?: string;
    payload?: {
        id: string;
        name: string;
    }
} 

interface UserDataType {
    name: string;
    email: string;
    password: string;
}

export default async function SignupUser(userData: UserDataType): Promise<signupUserRes> {
    try {
        const res = await axios.post('/api/auth/signup', { ...userData });
        const result = res.data as unknown as signupUserRes;
        return result;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        if (error?.response?.data) {
            return error.response.data;
        }
        throw error;
    }
}