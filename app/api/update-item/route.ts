import { connectDB } from "@/lib/db";
import Form from "@/models/formSchema.model";
import { NextRequest, NextResponse } from "next/server";

// PUT - update a bug report
export async function PUT(req: NextRequest){
    try {
        await connectDB();
        const body = await req.json();
        const { itemId, userId, title, description, status, priority, dueDate } = body;

        if(!itemId || !userId){
            return NextResponse.json({
                success: false,
                message: "itemId and userId are required",
                errorCode: "MISSING_FIELDS"
            }, { status: 400 });
        }

        // make sure the item belongs to the user
        const existingItem = await Form.findOne({ _id: itemId, user: userId });
        if(!existingItem){
            return NextResponse.json({
                success: false,
                message: "Item not found or you dont have permission",
                errorCode: "NOT_FOUND"
            }, { status: 404 });
        }

        const updatedItem = await Form.findByIdAndUpdate(
            itemId,
            { title, description, status, priority, dueDate: dueDate ? new Date(dueDate) : existingItem.dueDate },
            { new: true }
        );

        return NextResponse.json({
            success: true,
            message: "Bug report updated succesfully",
            payload: updatedItem
        }, { status: 200 });

    } catch (error) {
        console.log("Error updating item:- ", error);
        return NextResponse.json({
            success: false,
            message: "Internel Error",
            errorCode: "INTERNAL_ERROR"
        }, { status: 500 });
    }
}
