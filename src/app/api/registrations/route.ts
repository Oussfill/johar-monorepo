import { NextRequest, NextResponse } from "next/server";
import { Edition, RegistrationType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface RegistrationPayload {
  type?: string;
  edition?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  country?: string;
  sector?: string;
  boothSize?: string | null;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as RegistrationPayload;

    const rawType = body.type?.trim().toUpperCase();
    const rawEdition = body.edition?.trim().toUpperCase();
    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const phone = body.phone?.trim() ?? "";
    const companyName = body.companyName?.trim() ?? "";
    const country = body.country?.trim() ?? "";
    const sector = body.sector?.trim() ?? "";
    const boothSize = body.boothSize?.trim() || null;

    if (rawType !== "VISITOR" && rawType !== "EXHIBITOR") {
      return NextResponse.json(
        { error: "Invalid registration type. Must be VISITOR or EXHIBITOR." },
        { status: 400 }
      );
    }

    if (rawEdition !== "SPRING_2027" && rawEdition !== "AUTUMN_2027") {
      return NextResponse.json(
        { error: "Invalid edition. Must be SPRING_2027 or AUTUMN_2027." },
        { status: 400 }
      );
    }

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid business email address." },
        { status: 400 }
      );
    }

    if (!phone || !companyName || !country || !sector) {
      return NextResponse.json(
        {
          error:
            "Phone, company name, country, and industry sector are all required.",
        },
        { status: 400 }
      );
    }

    if (rawType === "EXHIBITOR" && !boothSize) {
      return NextResponse.json(
        { error: "Please select a preferred booth size for exhibitor booking." },
        { status: 400 }
      );
    }

    const type = rawType as RegistrationType;
    const edition = rawEdition as Edition;

    const existing = await prisma.registration.findUnique({
      where: {
        email_edition: {
          email,
          edition,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        {
          error:
            "This email address is already registered for the selected 2027 edition.",
        },
        { status: 400 }
      );
    }

    const registration = await prisma.registration.create({
      data: {
        type,
        edition,
        fullName,
        email,
        phone,
        companyName,
        country,
        sector,
        boothSize: type === RegistrationType.EXHIBITOR ? boothSize : null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        referenceId: registration.id,
        registration,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/registrations failed:", error);
    return NextResponse.json(
      { error: "Unable to process registration at this time." },
      { status: 500 }
    );
  }
}
