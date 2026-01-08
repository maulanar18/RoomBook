const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create Admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@kampus.ac.id" },
    update: {},
    create: {
      email: "admin@kampus.ac.id",
      password: adminPassword,
      name: "Administrator",
      role: "ADMIN",
      status: "ACTIVE",
      studentId: "ADM001",
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Create Rooms
  const rooms = await Promise.all([
    prisma.room.upsert({
      where: { id: 1 },
      update: {},
      create: {
        name: "Lab Komputer 1",
        capacity: 40,
        location: "Gedung A, Lantai 2",
        description:
          "Laboratorium komputer dengan 40 unit PC, proyektor, dan AC. Cocok untuk praktikum dan ujian.",
        isActive: true,
      },
    }),
    prisma.room.upsert({
      where: { id: 2 },
      update: {},
      create: {
        name: "Lab Komputer 2",
        capacity: 30,
        location: "Gedung A, Lantai 2",
        description:
          "Laboratorium komputer dengan 30 unit PC dan proyektor. Dilengkapi jaringan LAN.",
        isActive: true,
      },
    }),
    prisma.room.upsert({
      where: { id: 3 },
      update: {},
      create: {
        name: "Ruang Rapat Utama",
        capacity: 20,
        location: "Gedung B, Lantai 1",
        description:
          "Ruang rapat dengan meja bundar, proyektor, whiteboard, dan AC. Ideal untuk rapat pimpinan.",
        isActive: true,
      },
    }),
    prisma.room.upsert({
      where: { id: 4 },
      update: {},
      create: {
        name: "Ruang Seminar",
        capacity: 100,
        location: "Gedung C, Lantai 3",
        description:
          "Aula seminar dengan kapasitas 100 orang, sound system, dan 2 proyektor.",
        isActive: true,
      },
    }),
    prisma.room.upsert({
      where: { id: 5 },
      update: {},
      create: {
        name: "Ruang Diskusi A",
        capacity: 10,
        location: "Gedung B, Lantai 2",
        description:
          "Ruang diskusi kecil untuk kelompok belajar atau rapat tim.",
        isActive: true,
      },
    }),
    prisma.room.upsert({
      where: { id: 6 },
      update: {},
      create: {
        name: "Ruang Diskusi B",
        capacity: 8,
        location: "Gedung B, Lantai 2",
        description: "Ruang diskusi kecil dengan whiteboard dan meja bundar.",
        isActive: true,
      },
    }),
    prisma.room.upsert({
      where: { id: 7 },
      update: {},
      create: {
        name: "Aula Serbaguna",
        capacity: 200,
        location: "Gedung Utama, Lantai 1",
        description:
          "Aula besar untuk acara wisuda, seminar nasional, atau kegiatan besar lainnya.",
        isActive: true,
      },
    }),
    prisma.room.upsert({
      where: { id: 8 },
      update: {},
      create: {
        name: "Lab Multimedia",
        capacity: 25,
        location: "Gedung A, Lantai 3",
        description:
          "Lab multimedia dengan peralatan editing video, green screen, dan komputer Mac.",
        isActive: true,
      },
    }),
  ]);
  console.log(`✅ ${rooms.length} rooms created`);

  console.log("\n🎉 Database seeding completed!");
  console.log("\n📋 Login credentials:");
  console.log("   Admin: admin@kampus.ac.id / admin123");
  console.log("   Student: mahasiswa1@student.kampus.ac.id / student123");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
