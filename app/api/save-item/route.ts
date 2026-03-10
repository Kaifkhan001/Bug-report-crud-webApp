import { connectDB } from "@/lib/db";
import Form from "@/models/formSchema.model";
import User from "@/models/User.model";
import { NextRequest, NextResponse } from "next/server";

// POST - create a new bug report
export async function POST(req: NextRequest){
    try {
        await connectDB();
        const body = await req.json();
        const { title, description, status, priority, dueDate, userId } = body;

        if(!userId) {
            return NextResponse.json({
                success: false,
                message: "userId not found in request",
                errorCode: "ID_NOT_FOUND"
            }, { status: 404 });
        }

        const user = await User.findById(userId);
        if(!user) {
            return NextResponse.json({
                success: false,
                message : "No user found with this id",
                errorCode: "USER_NOT_FOUND"
            }, { status: 404 });
        }

        const form = await Form.create({
            title,
            description,
            status: status || 'pending',
            priority: priority || 'low',
            dueDate: dueDate ? new Date(dueDate) : new Date(),
            user: userId
        });

        return NextResponse.json({
            success: true,
            message: "Bug report saved succesfully",
            payload: {
                id: form._id,
                title: form.title,
                description: form.description,
                status: form.status,
                priority: form.priority,
                dueDate: form.dueDate,
            }
        }, { status: 201 });

    } catch (error) {
        console.log("Error saving item:- ", error);
        return NextResponse.json({
            success: false,
            message: "Internel Error",
            errorCode: "INTERNAL_ERROR"
        }, { status: 500 });
    }
}
