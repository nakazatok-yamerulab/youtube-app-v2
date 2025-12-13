import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { detoxSettings: true },
    });

    return NextResponse.json(user?.detoxSettings || {});
}

export async function POST(request: Request) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { enabled, startTime, endTime } = body;

    // Upsert user first
    const user = await prisma.user.upsert({
        where: { email: session.user.email },
        update: {},
        create: {
            email: session.user.email,
            name: session.user.name,
            image: session.user.image,
        },
    });

    // Upsert settings
    const settings = await prisma.detoxSettings.upsert({
        where: { userId: user.id },
        update: { enabled, startTime, endTime },
        create: {
            userId: user.id,
            enabled,
            startTime,
            endTime,
        },
    });

    return NextResponse.json(settings);
}
