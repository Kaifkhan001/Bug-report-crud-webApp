import { connectDB } from "@/lib/db";
import Form, { FormType } from "@/models/formSchema.model";
import { NextRequest, NextResponse } from "next/server";

// GET - fetch all bug reports for a user
export async function GET(req: NextRequest){
    try {
        await connectDB();
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('userId');

        if(!userId){
            return NextResponse.json({
                success: false,
                message: "userId is required",
                errorCode: "ID_NOT_FOUND"
            }, { status: 400 });
        }

        const items: FormType[] = await Form.find({ user: userId }).sort({ createdAt: -1 });

        return NextResponse.json({
            success: true,
            message: "Items fetched succesfully",
            payload: items
        }, { status: 200 });

    } catch (error) {
        console.log("Error fetching items:- ", error);
        return NextResponse.json({
            success: false,
            message: "Internel Error",
            errorCode: "INTERNAL_ERROR"
        }, { status: 500 });
    }
}
