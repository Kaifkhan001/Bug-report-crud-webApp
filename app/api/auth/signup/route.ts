import { UserSignupValidation } from "@/app/Validation";
import User from "@/models/User.model";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";

export async function POST(req: NextRequest){
    try {
        console.log("Iniside the route.ts");
        await connectDB();
        // extract details from the req
        const data = await req.json();
        // validate that
        const result = UserSignupValidation.safeParse(data);
        console.log("Data:- ");
        if(!result.success){
            return NextResponse.json({
                success: false,
                message: result.error.issues[0].message,
                errorCode: "INVALID_CREDENTIALS"
            }, { status: 400 });
        }
        const { email, password, name } = result.data;
        // check whether user already exits or not
        const isUser = await User.findOne({ email });
        if(isUser){
            return NextResponse.json({
                success: false,
                message: "User Already Exists",
                errorCode: "DUPLICATE_USER"
            }, { status: 409 }); 
        }
        // hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        // save the details to that database
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });
        // return the response  
        return NextResponse.json({
            success: true,
            message: "User gets Registered Successfully",
            errorCode: "REGISTRATION_SUCCESSFULL",
            data: {
                id: newUser._id,
                name: newUser.name
            }
        }, { status: 201 });
    } catch (error) {
        console.error("Error:- ", error);
        return NextResponse.json({
            success: false,
            message: "Internel error",
            errorCode: "INTERNEL_ERROR"
        }, { status: 500 })
    }
}