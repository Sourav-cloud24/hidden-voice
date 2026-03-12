import connectDB from "@/lib/dbConnect";
import { UserModel } from "@/model/User";

export async function POST(request: Request) {
  try {
    await connectDB();

    const { username, code } = await request.json();

    const decodedUsername = decodeURIComponent(username);

    // Find user
    const user = await UserModel.findOne({
      username: decodedUsername,
    });

    // 1️⃣ Check user exists
    if (!user) {
      return Response.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 },
      );
    }

    // 2️⃣ Check code match
    const isCodeValid = user.verifyCode === code;

    if (!isCodeValid) {
      return Response.json(
        {
          success: false,
          message: "Invalid verification code",
        },
        { status: 400 },
      );
    }

    // 3️⃣ Check expiry
    const isCodeNotExpired = new Date(user.verifyCodeExpires) > new Date();

    if (!isCodeNotExpired) {
      return Response.json(
        {
          success: false,
          message: "Verification code expired. Please signup again.",
        },
        { status: 400 },
      );
    }

    // 4️⃣ Verify user
    user.isVerified = true;

    await user.save();

    return Response.json(
      {
        success: true,
        message: "User verified successfully",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error verifying code:", error);

    return Response.json(
      {
        success: false,
        message: "Something went wrong while verifying code",
      },
      { status: 500 },
    );
  }
}
