import connectDB from "@/lib/dbConnect";
import { getServerSession, User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { UserModel } from "@/model/User";
import { success } from "zod";


export async function DELETE(request: Request, {params}: {params: {messageId: string}}) {
    const { messageId } = params;
    await connectDB();
    const session = await getServerSession(authOptions);
    const user = session?.user as User;
    // const { searchParams } = new URL(request.url);
    // const username = searchParams.get("username");

    if (!session || !session.user) {
        return Response.json(
            {
                success: false,
                message: "Not Authenticated",
            },
            { status: 401 },
        )
    }

    try {
        const updateData = await UserModel.updateOne(
            {_id: user._id},
            {$pull: {messages: {_id:messageId}}}
        )

        if (updateData.modifiedCount === 0) {
            return Response.json(
                {
                    success: false,
                    message:"Message not found or already deleted"
                },{ status: 404 }
            )
        }

        return Response.json(
            {
                success: true,
                message:"Message deleted successfully"
            },{ status: 200 }
        )
    } catch (error) {
        return Response.json(
            {
                success: false,
                message:"Error occurred while deleting message"
            },{ status: 500 }
        )
    }
}