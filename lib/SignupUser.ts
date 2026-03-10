import axios from "axios";

interface UserDataType {
    name: string;
    email: string;
    password: string;
}

export default async function SignupUser(userData: UserDataType){
    console.log("Frontend data in the axios req:- ", userData);
    const res = await axios.post('/api/auth/signup', {
        ...userData
    });
    console.log("Res in the axios function:- ", res);
    return res.data;
}