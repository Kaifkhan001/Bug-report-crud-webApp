import { connectDB } from "@/lib/db";
import Form from "@/models/formSchema.model";
import { NextRequest, NextResponse } from "next/server";

// DELETE - delete a bug report
export async function DELETE(req: NextRequest){
    try {
        await connectDB();
        const body = await req.json();
        const { itemId, userId } = body;

        if(!itemId || !userId){
            return NextResponse.json({
                success: false,
                message: "itemId and userId are required",
                errorCode: "MISSING_FIELDS"
            }, { status: 400 });
        }

        // check it belongs to this user before deleting
        const existingItem = await Form.findOne({ _id: itemId, user: userId });
        if(!existingItem){
            return NextResponse.json({
                success: false,
                message: "Item not found or you dont have permission to delete this",
                errorCode: "NOT_FOUND"
            }, { status: 404 });
        }

        await Form.findByIdAndDelete(itemId);

        return NextResponse.json({
            success: true,
            message: "Bug report deleted succesfully",
        }, { status: 200 });

    } catch (error) {
        console.log("Error deleting item:- ", error);
        return NextResponse.json({
            success: false,
            message: "Internel Error",
            errorCode: "INTERNAL_ERROR"
        }, { status: 500 });
    }
}
