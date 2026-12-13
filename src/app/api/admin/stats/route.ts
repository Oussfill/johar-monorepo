import { NextRequest, NextResponse } from "next/server";
import { RegistrationType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const configuredSecret = process.env.ADMIN_SECRET;
  const providedSecret = req.headers.get("x-admin-secret");

  if (!configuredSecret || providedSecret !== configuredSecret) {
    return NextResponse.json(
      { error: "Invalid or missing admin credentials." },
      { status: 401 }
    );
  }

  try {
    const limitParam = req.nextUrl.searchParams.get("limit");
    const takeCount =
      limitParam && !Number.isNaN(Number(limitParam))
        ? Math.min(Math.max(Number(limitParam), 1), 200)
        : 20;

    const [
      totalVisitors,
      totalExhibitors,
      totalSubscribers,
      latestRegistrations,
    ] = await Promise.all([
      prisma.registration.count({
        where: { type: RegistrationType.VISITOR },
      }),
      prisma.registration.count({
        where: { type: RegistrationType.EXHIBITOR },
      }),
      prisma.newsletterSubscriber.count(),
      prisma.registration.findMany({
        orderBy: { createdAt: "desc" },
        take: takeCount,
      }),
    ]);

    return NextResponse.json(
      {
        counts: {
          totalVisitors,
          totalExhibitors,
          totalSubscribers,
          totalRegistrations: totalVisitors + totalExhibitors,
        },
        registrations: latestRegistrations,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/admin/stats failed:", error);
    return NextResponse.json(
      { error: "Failed to load admin statistics." },
      { status: 500 }
    );
  }
}
