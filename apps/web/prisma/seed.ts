import {
  PrismaClient,
  RegistrationType,
  Edition,
  RegistrationStatus,
  SubscriberRole,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const sampleRegistrations = [
    {
      type: RegistrationType.VISITOR,
      edition: Edition.AUTUMN_2027,
      fullName: "Elena Vance",
      email: "e.vance@nordicprecision.example",
      phone: "+46 8 555 0142",
      companyName: "Nordic Precision Components AB",
      country: "Sweden",
      sector: "Precision Components",
      boothSize: null,
      status: RegistrationStatus.CONFIRMED,
    },
    {
      type: RegistrationType.EXHIBITOR,
      edition: Edition.AUTUMN_2027,
      fullName: "Marcus Thorne",
      email: "m.thorne@kinetixautomation.example",
      phone: "+49 30 555 0198",
      companyName: "Kinetix Robotics GmbH",
      country: "Germany",
      sector: "Industrial Automation",
      boothSize: "36 m² Corner Island",
      status: RegistrationStatus.CONFIRMED,
    },
    {
      type: RegistrationType.VISITOR,
      edition: Edition.SPRING_2027,
      fullName: "Kenji Takahashi",
      email: "k.takahashi@pacificfreight.example",
      phone: "+81 3 5550 1833",
      companyName: "Pacific Freight Systems",
      country: "Japan",
      sector: "Supply Chain & Logistics",
      boothSize: null,
      status: RegistrationStatus.PENDING,
    },
    {
      type: RegistrationType.EXHIBITOR,
      edition: Edition.SPRING_2027,
      fullName: "Clara Moreau",
      email: "c.moreau@veridianenergy.example",
      phone: "+33 1 55 50 42 10",
      companyName: "Veridian Microgrids SAS",
      country: "France",
      sector: "Clean Energy Systems",
      boothSize: "18 m² Turnkey Shell",
      status: RegistrationStatus.CONFIRMED,
    },
    {
      type: RegistrationType.VISITOR,
      edition: Edition.AUTUMN_2027,
      fullName: "David Al-Mansoor",
      email: "d.almansoor@meridianholdings.example",
      phone: "+971 4 555 0175",
      companyName: "Meridian Industrial Procurement",
      country: "United Arab Emirates",
      sector: "Smart Manufacturing",
      boothSize: null,
      status: RegistrationStatus.PENDING,
    },
  ];

  for (const reg of sampleRegistrations) {
    await prisma.registration.upsert({
      where: {
        email_edition: {
          email: reg.email,
          edition: reg.edition,
        },
      },
      update: reg,
      create: reg,
    });
  }

  const sampleSubscribers = [
    { email: "procurement@nordicprecision.example", role: SubscriberRole.BUYER },
    { email: "events@kinetixautomation.example", role: SubscriberRole.EXHIBITOR },
    { email: "editorial@industrychronicle.example", role: SubscriberRole.MEDIA },
  ];

  for (const sub of sampleSubscribers) {
    await prisma.newsletterSubscriber.upsert({
      where: { email: sub.email },
      update: { role: sub.role },
      create: sub,
    });
  }

  console.log("Seeded 5 sample registrations and 3 newsletter subscribers.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
