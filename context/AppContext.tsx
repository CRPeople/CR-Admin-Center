"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Vaga {
  id: string;
  codigo: string; // Adicionado o campo de código (ex: CR-001)
  cargo: string;
  departamento: string;
  cidade: string;
  estado: string;
  modalidade: "Remoto" | "Híbrido" | "Presencial";
  descricao: string;
  recrutadorResponsavel: string;
  status: "Aberta" | "Encerrada" | "Standby";
  dataAbertura?: string;
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: string;
}

interface AppContextData {
  vagas: Vaga[];
  usuarios: Usuario[];
  adicionarVaga: (vaga: Omit<Vaga, "id" | "codigo">) => void;
  editarVaga: (id: string, vagaAtualizada: Partial<Vaga>) => void;
  adicionarUsuario: (usuario: Omit<Usuario, "id">) => void;
}

const AppContext = createContext<AppContextData | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [vagas, setVagas] = useState<Vaga[]>([
    {
      id: "1",
      codigo: "CR-001",
      cargo: "Desenvolvedor Frontend",
      departamento: "Tecnologia",
      cidade: "São Paulo",
      estado: "SP",
      modalidade: "Remoto",
      descricao: "Desenvolvimento com React e Next.js",
      recrutadorResponsavel: "Carlos Recrutador",
      status: "Aberta",
      dataAbertura: "15/02/2026",
    },
    {
      id: "2",
      codigo: "CR-002",
      cargo: "Product Manager",
      departamento: "Produto",
      cidade: "Rio de Janeiro",
      estado: "RJ",
      modalidade: "Híbrido",
      descricao: "Gestão de roadmap de produtos.",
      recrutadorResponsavel: "Ana Recrutadora",
      status: "Standby",
      dataAbertura: "18/02/2026",
    },
  ]);

  const [usuarios, setUsuarios] = useState<Usuario[]>([
    { id: "1", nome: "Bianca Admin", email: "bianca@admin.com", perfil: "Administrador" },
  ]);

  const adicionarVaga = (novaVagaData: Omit<Vaga, "id" | "codigo">) => {
    // Gerar próximo código sequencial com base no total de vagas
    const proximoNumero = vagas.length + 1;
    const codigoFormatado = `CR-${String(proximoNumero).padStart(3, "0")}`;

    const novaVaga: Vaga = {
      ...novaVagaData,
      id: Date.now().toString(),
      codigo: codigoFormatado,
      dataAbertura: novaVagaData.dataAbertura || new Date().toLocaleDateString("pt-BR"),
    };
    setVagas((prev) => [novaVaga, ...prev]);
  };

  const editarVaga = (id: string, vagaAtualizada: Partial<Vaga>) => {
    setVagas((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...vagaAtualizada } : v))
    );
  };

  const adicionarUsuario = (novoUsuarioData: Omit<Usuario, "id">) => {
    const novoUsuario: Usuario = {
      ...novoUsuarioData,
      id: Date.now().toString(),
    };
    setUsuarios((prev) => [novoUsuario, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{ vagas, usuarios, adicionarVaga, editarVaga, adicionarUsuario }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp deve ser utilizado dentro de um AppProvider");
  }
  return context;
}