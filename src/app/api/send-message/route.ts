import connectDB from "@/lib/dbConnect";
import { getServerSession, User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { IMessage, UserModel } from "@/model/User";

export async function POST(request: Request) {
  await connectDB();
  const { username, content } = await request.json();
  const session = await getServerSession(authOptions);
  const user = session?.user as User;
  if (!session || !session.user) {
    return Response.json(
      {
        success: false,
        message: "Not Authenticated",
      },
      { status: 401 },
    );
  }

  try {
    const user = await UserModel.findOne({ username })
    if (!user) {
      return Response.json({
        message: "User not found",
        success: false,
      }, {status: 404})
    }
    if (!user.isAcceptingMessages) {
      return Response.json({
        success: false,
        message: "User is not accepting messages",
      }, {status: 403})
    }

    const newMessage = { content,
      createdAt: new Date(),
    }
    user.messages.push(newMessage as IMessage);
    await user.save();
    return Response.json({
      message: "Message sent successfully",
      success: true,
    }, {status: 200})
  } catch (error) {
    console.log("An unexpected error occurred:", error);
    return Response.json({
      success: false,
      message: "An error occurred while sending the message",
    }, {status: 500})
  }
}
