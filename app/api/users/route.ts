import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const { usuario, senha } = await request.json();

    if (!usuario || !senha) {
      return NextResponse.json(
        { success: false, message: "Preencha todos os campos." },
        { status: 400 }
      );
    }

    const filePath = path.join(process.cwd(), "users.json");
    let users = [];

    if (fs.existsSync(filePath)) {
      const fileData = fs.readFileSync(filePath, "utf8");
      users = JSON.parse(fileData);
    }

    const exists = users.find((u: any) => u.usuario === usuario);
    if (exists) {
      return NextResponse.json(
        { success: false, message: "Este nome de usuário já está em uso." },
        { status: 400 }
      );
    }

    users.push({ usuario, senha, role: "recruiter" });

    fs.writeFileSync(filePath, JSON.stringify(users, null, 2), "utf8");

    return NextResponse.json({
      success: true,
      message: "Recrutador cadastrado com sucesso!"
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Erro ao cadastrar recrutador." },
      { status: 500 }
    );
  }
}