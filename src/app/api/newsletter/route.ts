import { NextRequest, NextResponse } from "next/server";
import { SubscriberRole } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface NewsletterPayload {
  email?: string;
  role?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as NewsletterPayload;
    const email = body.email?.trim().toLowerCase() ?? "";
    const rawRole = body.role?.trim().toUpperCase() ?? "BUYER";

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    if (
      rawRole !== "BUYER" &&
      rawRole !== "EXHIBITOR" &&
      rawRole !== "MEDIA"
    ) {
      return NextResponse.json(
        { error: "Role must be BUYER, EXHIBITOR, or MEDIA." },
        { status: 400 }
      );
    }

    const role = rawRole as SubscriberRole;

    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: { role },
      create: { email, role },
    });

    return NextResponse.json(
      {
        success: true,
        message: `Subscribed ${subscriber.email} under the ${subscriber.role} dispatch list.`,
        subscriber,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/newsletter failed:", error);
    return NextResponse.json(
      { error: "Unable to complete newsletter subscription." },
      { status: 500 }
    );
  }
}
