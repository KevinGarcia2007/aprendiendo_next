// src/app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    // Guardar en la base de datos
    const contact = await prisma.contact.create({
      data: { name, email, message },
    });

    return NextResponse.json({ message: "Mensaje recibido ✅", contact });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Error al procesar ❌" }, { status: 500 });
  }
}
