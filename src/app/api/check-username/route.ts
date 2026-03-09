import connectDB from "@/lib/dbConnect";
import { useNameValidation } from "@/Schemas/signUpSchema";
import { z } from "zod";
import { UserModel } from "@/model/User";

const UserNameQuerySchema = z.object({
  username: useNameValidation,
});

export async function GET(request: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username");

    if (!username) {
      return Response.json(
        {
          success: false,
          message: "Username parameter is required",
        },
        { status: 400 },
      );
    }

    const result = UserNameQuerySchema.safeParse({
      username,
    });

    if (!result.success) {
      return Response.json(
        {
          success: false,
          message: result.error.issues[0].message,
        },
        { status: 400 },
      );
    }
    const existingUser = await UserModel.findOne({
      name: result.data.username,
    });

    if (existingUser && existingUser.isVerified) {
      return Response.json(
        {
          success: false,
          message: "Username already taken",
        },
        { status: 400 },
      );
    } else {
      return Response.json(
        {
          success: true,
          message: "Username available",
        },
        { status: 200 },
      );
    }
  } catch (error) {
    console.error("Error checking username:", error);
    return Response.json(
      {
        success: false,
        message: "An error occurred while checking the username",
      },
      { status: 500 },
    );
  }
}
