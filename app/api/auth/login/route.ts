import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { usuario, senha } = await request.json();

    // Lista de administradores oficiais
    const admins = [
      { usuario: "bianca.crpeople", senha: "biancamiranda" },
      { usuario: "andre.crpeople", senha: "andrefialho" }
    ];

    // Verifica se corresponde a um admin
    const adminEncontrado = admins.find(
      (a) => a.usuario === usuario && a.senha === senha
    );

    if (adminEncontrado) {
      return NextResponse.json({
        success: true,
        user: { usuario: adminEncontrado.usuario, role: "admin" }
      });
    }

    // Caso o usuário ou senha estejam incorretos
    return NextResponse.json(
      { success: false, message: "Usuário ou senha inválidos." },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Erro interno no servidor." },
      { status: 500 }
    );
  }
}