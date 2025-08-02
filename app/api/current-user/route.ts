import { cookies } from "next/headers";
import db from "@/service/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const userCookies = cookies();
  const email = userCookies.get("email")?.value;

  if (!email) {
    return NextResponse.json({
      success: false,
      message: "The user is not authenticated",
    }, { status: 401 });
  }

  const user = await db.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  if (!user) {
    return NextResponse.json({
      success: false,
      message: "User not found",
    }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    user,
  });
}
