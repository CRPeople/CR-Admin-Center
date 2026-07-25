"use client";

import React, { useState } from 'react';

// Tipos e Interfaces
interface CandidatoVaga {
  id: string;
  nome: string;
  situacao: 'Em processo' | 'Aprovada' | 'Reprovada';
}

interface Vaga {
  id: string;
  codigo: string;
  cargo: string;
  cidade: string;
  estado: string;
  modalidade: 'Remoto' | 'Híbrido' | 'Presencial';
  statusVaga: 'Aberta' | 'Stand-by' | 'Encerrada';
  recrutadorResponsavel: string;
  descricao: string;
  arquivoDescricao: string;
  candidatosParticipando: CandidatoVaga[];
}

interface Candidato {
  id: string;
  codigo: string;
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  senioridade: string;
  skills: string;
  idioma: string;
  nivelIdioma: string;
  situacao: 'Banco de Talentos' | 'Em Processo';
  curriculo: string;
}

interface Empresa {
  id: string;
  codigo: string;
  nome: string;
  cnpj: string;
  contato: string;
  cidade: string;
  estado: string;
  servicosContratados: string[];
  dataVigencia: string;
  situacaoContrato: 'Ativo' | 'Pendente' | 'Encerrado';
  contratoAnexado: string;
  observacao: string;
}

interface LancamentoFinanceiro {
  id: string;
  empresaId: string;
  empresaNome: string;
  descricao: string;
  valor: number;
  dataVencimento: string;
  status: 'Pago' | 'Pendente' | 'Vencido';
  comprovante: string;
  observacao: string;
}

interface UsuarioSistema {
  id: string;
  nome: string;
  usuarioLogin: string;
  email: string;
  senha?: string;
  role: 'admin' | 'recrutador';
}

const ANALISTAS_DISPONIVEIS = ["Bianca", "André", "Ana Souza", "Carlos Silva"];
const IDIOMAS_DISPONIVEIS = ["Inglês", "Espanhol", "Francês", "Alemão", "Nenhum"];
const NIVEIS_IDIOMA = ["Básico", "Intermediário", "Avançado", "Fluente / Nativo"];
const SERVICOS_DISPONIVEIS = [
  "Recrutamento e Seleção", 
  "Estruturação de Cargos e Salários", 
  "Diagnóstico Organizacional"
];

export default function PainelCompleto() {
  // Estado de Autenticação (Inicia nulo para forçar login real por credenciais)
  const [usuarioLogado, setUsuarioLogado] = useState<UsuarioSistema | null>(null);
  
  // Campos do formulário de login
  const [emailLogin, setEmailLogin] = useState("");
  const [senhaLogin, setSenhaLogin] = useState("");

  const [abaAtiva, setAbaAtiva] = useState<"dashboard" | "vagas" | "candidatos" | "empresas" | "financeiro" | "usuarios">("dashboard");

  const [usuarios, setUsuarios] = useState<UsuarioSistema[]>([
    { id: "u-1", nome: "Bianca", usuarioLogin: "bianca.admin", email: "bianca@crpeople.com", senha: "123", role: "admin" },
    { id: "u-2", nome: "André", usuarioLogin: "andre.admin", email: "andre@crpeople.com", senha: "123", role: "admin" },
    { id: "u-3", nome: "Ana Souza", usuarioLogin: "ana.recrutador", email: "ana@crpeople.com", senha: "123", role: "recrutador" }
  ]);

  const [vagas, setVagas] = useState<Vaga[]>([
    {
      id: "1",
      codigo: "VAG-001",
      cargo: "Desenvolvedor Front-end",
      cidade: "São Paulo",
      estado: "SP",
      modalidade: "Remoto",
      statusVaga: "Aberta",
      recrutadorResponsavel: "Ana Souza",
      descricao: "Experiência sólida com React, Tailwind e TypeScript.",
      arquivoDescricao: "descricao_vaga_frontend.pdf",
      candidatosParticipando: [
        { id: "cv-1", nome: "Maria", situacao: "Em processo" },
        { id: "cv-2", nome: "João", situacao: "Aprovada" }
      ]
    },
    {
      id: "2",
      codigo: "VAG-002",
      cargo: "Product Manager",
      cidade: "Rio de Janeiro",
      estado: "RJ",
      modalidade: "Híbrido",
      statusVaga: "Stand-by",
      recrutadorResponsavel: "André",
      descricao: "Gestão de roadmap e metodologias ágeis.",
      arquivoDescricao: "descricao_vaga_pm.pdf",
      candidatosParticipando: [
        { id: "cv-3", nome: "Ana Paula", situacao: "Em processo" }
      ]
    }
  ]);

  const [candidatos, setCandidatos] = useState<Candidato[]>([
    {
      id: "1",
      codigo: "CAN-001",
      nome: "Maria",
      email: "maria@email.com",
      telefone: "(11) 98888-1111",
      cidade: "São Paulo",
      estado: "SP",
      senioridade: "Pleno",
      skills: "React, TypeScript, Tailwind",
      idioma: "Inglês",
      nivelIdioma: "Avançado",
      situacao: "Em Processo",
      curriculo: "curriculo_maria.pdf"
    },
    {
      id: "2",
      codigo: "CAN-002",
      nome: "João",
      email: "joao@email.com",
      telefone: "(11) 97777-2222",
      cidade: "São Paulo",
      estado: "SP",
      senioridade: "Sênior",
      skills: "Node.js, React, AWS",
      idioma: "Inglês",
      nivelIdioma: "Fluente / Nativo",
      situacao: "Em Processo",
      curriculo: "curriculo_joao.pdf"
    }
  ]);

  const [empresas, setEmpresas] = useState<Empresa[]>([
    {
      id: "1",
      codigo: "EMP-001",
      nome: "Tech Solutions Ltda",
      cnpj: "00.000.000/0001-00",
      contato: "Carlos (RH)",
      cidade: "São Paulo",
      estado: "SP",
      servicosContratados: ["Recrutamento e Seleção"],
      dataVigencia: "2026-12-31",
      situacaoContrato: "Ativo",
      contratoAnexado: "contrato_tech.pdf",
      observacao: "Cliente principal faturado mensalmente."
    }
  ]);

  const [lancamentos, setLancamentos] = useState<LancamentoFinanceiro[]>([
    {
      id: "1",
      empresaId: "1",
      empresaNome: "Tech Solutions Ltda",
      descricao: "R&S - Vaga Desenvolvedor",
      valor: 4500.00,
      dataVencimento: "2026-03-15",
      status: "Pendente",
      comprovante: "nf_4500.pdf",
      observacao: "Referente ao preenchimento da primeira vaga do trimestre."
    }
  ]);

  // Estados de Filtros e Buscas
  const [termoBuscaVaga, setTermoBuscaVaga] = useState("");
  const [filtroStatusVaga, setFiltroStatusVaga] = useState("todos");
  const [filtroAnalistaVaga, setFiltroAnalistaVaga] = useState("todos");

  const [termoBuscaCandidato, setTermoBuscaCandidato] = useState("");
  const [filtroSituacaoCandidato, setFiltroSituacaoCandidato] = useState("todos");

  const [termoBuscaEmpresa, setTermoBuscaEmpresa] = useState("");
  const [filtroSituacaoEmpresa, setFiltroSituacaoEmpresa] = useState("todos");
  const [filtroServicoEmpresa, setFiltroServicoEmpresa] = useState("todos");

  const [termoBuscaFinanceiro, setTermoBuscaFinanceiro] = useState("");
  const [filtroStatusFinanceiro, setFiltroStatusFinanceiro] = useState("todos");
  const [filtroEmpresaFinanceiro, setFiltroEmpresaFinanceiro] = useState("todas");

  // Estados dos Modais
  const [modalAberto, setModalAberto] = useState(false);
  const [modoEdicao, setModoEdicao] = useState(false);
  const [idVagaEditando, setIdVagaEditando] = useState<string | null>(null);

  const [cargo, setCargo] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [modalidade, setModalidade] = useState<"Remoto" | "Híbrido" | "Presencial">("Remoto");
  const [statusVaga, setStatusVaga] = useState<"Aberta" | "Stand-by" | "Encerrada">("Aberta");
  const [recrutadorResponsavel, setRecrutadorResponsavel] = useState(ANALISTAS_DISPONIVEIS[0]);
  const [descricaoVaga, setDescricaoVaga] = useState("");
  const [arquivoDescricao, setArquivoDescricao] = useState("");
  const [candidatosParticipando, setCandidatosParticipando] = useState<CandidatoVaga[]>([]);
  
  const [novoCandidatoNome, setNovoCandidatoNome] = useState("");
  const [novoCandidatoSituacao, setNovoCandidatoSituacao] = useState<'Em processo' | 'Aprovada' | 'Reprovada'>('Em processo');

  const [modalCandidatoAberto, setModalCandidatoAberto] = useState(false);
  const [modoEdicaoCandidato, setModoEdicaoCandidato] = useState(false);
  const [idCandidatoEditando, setIdCandidatoEditando] = useState<string | null>(null);
  const [nomeCandidato, setNomeCandidato] = useState("");
  const [emailCandidato, setEmailCandidato] = useState("");
  const [telefoneCandidato, setTelefoneCandidato] = useState("");
  const [cidadeCandidato, setCidadeCandidato] = useState("");
  const [estadoCandidato, setEstadoCandidato] = useState("");
  const [senioridadeCandidato, setSenioridadeCandidato] = useState("Pleno");
  const [skillsCandidato, setSkillsCandidato] = useState("");
  const [idiomaCandidato, setIdiomaCandidato] = useState(IDIOMAS_DISPONIVEIS[0]);
  const [nivelIdiomaCandidato, setNivelIdiomaCandidato] = useState(NIVEIS_IDIOMA[0]);
  const [situacaoCandidato, setSituacaoCandidato] = useState<"Banco de Talentos" | "Em Processo">("Banco de Talentos");
  const [arquivoCurriculo, setArquivoCurriculo] = useState("");

  const [modalEmpresaAberto, setModalEmpresaAberto] = useState(false);
  const [modoEdicaoEmpresa, setModoEdicaoEmpresa] = useState(false);
  const [idEmpresaEditando, setIdEmpresaEditando] = useState<string | null>(null);
  const [nomeEmpresa, setNomeEmpresa] = useState("");
  const [cnpjEmpresa, setCnpjEmpresa] = useState("");
  const [contatoEmpresa, setContatoEmpresa] = useState("");
  const [cidadeEmpresa, setCidadeEmpresa] = useState("");
  const [estadoEmpresa, setEstadoEmpresa] = useState("");
  const [servicosSelecionados, setServicosSelecionados] = useState<string[]>([]);
  const [dataVigenciaContrato, setDataVigenciaContrato] = useState("");
  const [situacaoContrato, setSituacaoContrato] = useState<"Ativo" | "Pendente" | "Encerrado">("Ativo");
  const [arquivoContrato, setArquivoContrato] = useState("");
  const [observacaoEmpresa, setObservacaoEmpresa] = useState("");

  const [modalFinanceiroAberto, setModalFinanceiroAberto] = useState(false);
  const [modoEdicaoFinanceiro, setModoEdicaoFinanceiro] = useState(false);
  const [idFinanceiroEditando, setIdFinanceiroEditando] = useState<string | null>(null);
  const [finEmpresaId, setFinEmpresaId] = useState("");
  const [finDescricao, setFinDescricao] = useState("");
  const [finValor, setFinValor] = useState<number | "">("");
  const [finDataVencimento, setFinDataVencimento] = useState("");
  const [finStatus, setFinStatus] = useState<"Pago" | "Pendente" | "Vencido">("Pendente");
  const [finComprovante, setFinComprovante] = useState("");
  const [finObservacao, setFinObservacao] = useState("");

  const [modalUsuarioAberto, setModalUsuarioAberto] = useState(false);
  const [modoEdicaoUsuario, setModoEdicaoUsuario] = useState(false);
  const [idUsuarioEditando, setIdUsuarioEditando] = useState<string | null>(null);
  const [novoUsuarioNome, setNovoUsuarioNome] = useState("");
  const [novoUsuarioLogin, setNovoUsuarioLogin] = useState("");
  const [novoUsuarioEmail, setNovoUsuarioEmail] = useState("");
  const [novoUsuarioSenha, setNovoUsuarioSenha] = useState("");
  const [novoUsuarioRole, setNovoUsuarioRole] = useState<'admin' | 'recrutador'>('recrutador');

  // Função de Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const usuarioEncontrado = usuarios.find(
      u => (u.email.toLowerCase() === emailLogin.toLowerCase() || u.usuarioLogin.toLowerCase() === emailLogin.toLowerCase()) && (u.senha === senhaLogin || !u.senha)
    );

    if (usuarioEncontrado) {
      setUsuarioLogado(usuarioEncontrado);
      setEmailLogin("");
      setSenhaLogin("");
    } else {
      alert("Usuário/E-mail ou senha inválidos. Verifique os dados informados.");
    }
  };

  const handleLogout = () => {
    setUsuarioLogado(null);
    setAbaAtiva("dashboard");
  };

  const formatarDataBR = (dataStr: string) => {
    if (!dataStr) return "-";
    const partes = dataStr.split("-");
    if (partes.length === 3) {
      return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }
    return dataStr;
  };

  const baixarArquivo = (nomeArquivo: string) => {
    alert(`Baixando/Visualizando arquivo: ${nomeArquivo || "Nenhum arquivo anexado"}`);
  };

  // Vagas Handlers
  const abrirModalCriacaoVaga = () => {
    if (usuarioLogado?.role === 'recrutador') {
      alert("Acesso negado: Recrutadores não podem adicionar novas vagas.");
      return;
    }
    setModoEdicao(false);
    setIdVagaEditando(null);
    setCargo("");
    setCidade("");
    setEstado("");
    setModalidade("Remoto");
    setStatusVaga("Aberta");
    setRecrutadorResponsavel(ANALISTAS_DISPONIVEIS[0]);
    setDescricaoVaga("");
    setArquivoDescricao("");
    setCandidatosParticipando([]);
    setModalAberto(true);
  };

  const abrirModalEdicaoVaga = (vaga: Vaga) => {
    setModoEdicao(true);
    setIdVagaEditando(vaga.id);
    setCargo(vaga.cargo);
    setCidade(vaga.cidade);
    setEstado(vaga.estado);
    setModalidade(vaga.modalidade);
    setStatusVaga(vaga.statusVaga);
    setRecrutadorResponsavel(vaga.recrutadorResponsavel);
    setDescricaoVaga(vaga.descricao);
    setArquivoDescricao(vaga.arquivoDescricao || "");
    setCandidatosParticipando(vaga.candidatosParticipando ? [...vaga.candidatosParticipando] : []);
    setModalAberto(true);
  };

  const handleArquivoDescricaoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setArquivoDescricao(e.target.files[0].name);
    }
  };

  const adicionarCandidatoLista = () => {
    if (!novoCandidatoNome.trim()) return;
    const novoItem: CandidatoVaga = {
      id: Date.now().toString(),
      nome: novoCandidatoNome.trim(),
      situacao: novoCandidatoSituacao
    };
    setCandidatosParticipando([...candidatosParticipando, novoItem]);
    setNovoCandidatoNome("");
    setNovoCandidatoSituacao("Em processo");
  };

  const removerCandidatoLista = (idCandidato: string) => {
    setCandidatosParticipando(candidatosParticipando.filter(c => c.id !== idCandidato));
  };

  const handleSalvarVaga = (e: React.FormEvent) => {
    e.preventDefault();
    if (modoEdicao && idVagaEditando) {
      setVagas(vagas.map(v => v.id === idVagaEditando ? {
        ...v,
        cargo,
        cidade,
        estado,
        modalidade,
        statusVaga,
        recrutadorResponsavel,
        descricao: descricaoVaga,
        arquivoDescricao: arquivoDescricao || v.arquivoDescricao,
        candidatosParticipando
      } : v));
    } else {
      if (usuarioLogado?.role === 'recrutador') {
        alert("Acesso negado.");
        return;
      }
      const novaVaga: Vaga = {
        id: Date.now().toString(),
        codigo: `VAG-00${vagas.length + 1}`,
        cargo,
        cidade,
        estado,
        modalidade,
        statusVaga,
        recrutadorResponsavel,
        descricao: descricaoVaga,
        arquivoDescricao: arquivoDescricao || "descricao_vaga.pdf",
        candidatosParticipando
      };
      setVagas([...vagas, novaVaga]);
    }
    setModalAberto(false);
  };

  const handleExcluirVaga = (id: string) => {
    if (usuarioLogado?.role === 'recrutador') {
      alert("Acesso negado: Recrutadores não possuem permissão para excluir vagas.");
      return;
    }
    if (confirm("Deseja realmente excluir esta vaga?")) {
      setVagas(vagas.filter(v => v.id !== id));
    }
  };

  // Candidatos Handlers
  const abrirModalCriacaoCandidato = () => {
    setModoEdicaoCandidato(false);
    setIdCandidatoEditando(null);
    setNomeCandidato("");
    setEmailCandidato("");
    setTelefoneCandidato("");
    setCidadeCandidato("");
    setEstadoCandidato("");
    setSenioridadeCandidato("Pleno");
    setSkillsCandidato("");
    setIdiomaCandidato(IDIOMAS_DISPONIVEIS[0]);
    setNivelIdiomaCandidato(NIVEIS_IDIOMA[0]);
    setSituacaoCandidato("Banco de Talentos");
    setArquivoCurriculo("");
    setModalCandidatoAberto(true);
  };

  const abrirModalEdicaoCandidato = (c: Candidato) => {
    setModoEdicaoCandidato(true);
    setIdCandidatoEditando(c.id);
    setNomeCandidato(c.nome);
    setEmailCandidato(c.email);
    setTelefoneCandidato(c.telefone);
    setCidadeCandidato(c.cidade);
    setEstadoCandidato(c.estado);
    setSenioridadeCandidato(c.senioridade);
    setSkillsCandidato(c.skills);
    setIdiomaCandidato(c.idioma);
    setNivelIdiomaCandidato(c.nivelIdioma);
    setSituacaoCandidato(c.situacao);
    setArquivoCurriculo(c.curriculo);
    setModalCandidatoAberto(true);
  };

  const handleArquivoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setArquivoCurriculo(e.target.files[0].name);
    }
  };

  const handleSalvarCandidato = (e: React.FormEvent) => {
    e.preventDefault();
    if (modoEdicaoCandidato && idCandidatoEditando) {
      setCandidatos(candidatos.map(c => c.id === idCandidatoEditando ? {
        ...c,
        nome: nomeCandidato,
        email: emailCandidato,
        telefone: telefoneCandidato,
        cidade: cidadeCandidato,
        estado: estadoCandidato,
        senioridade: senioridadeCandidato,
        skills: skillsCandidato,
        idioma: idiomaCandidato,
        nivelIdioma: nivelIdiomaCandidato,
        situacao: situacaoCandidato,
        curriculo: arquivoCurriculo || c.curriculo
      } : c));
    } else {
      const novoC: Candidato = {
        id: Date.now().toString(),
        codigo: `CAN-00${candidatos.length + 1}`,
        nome: nomeCandidato,
        email: emailCandidato,
        telefone: telefoneCandidato,
        cidade: cidadeCandidato,
        estado: estadoCandidato,
        senioridade: senioridadeCandidato,
        skills: skillsCandidato,
        idioma: idiomaCandidato,
        nivelIdioma: nivelIdiomaCandidato,
        situacao: situacaoCandidato,
        curriculo: arquivoCurriculo || "curriculo_padrao.pdf"
      };
      setCandidatos([...candidatos, novoC]);
    }
    setModalCandidatoAberto(false);
  };

  const handleExcluirCandidato = (id: string) => {
    if (usuarioLogado?.role === 'recrutador') {
      alert("Acesso negado: Recrutadores não possuem permissão para excluir candidatos.");
      return;
    }
    if (confirm("Deseja excluir este candidato?")) {
      setCandidatos(candidatos.filter(c => c.id !== id));
    }
  };

  // Empresas Handlers
  const abrirModalCriacaoEmpresa = () => {
    setModoEdicaoEmpresa(false);
    setIdEmpresaEditando(null);
    setNomeEmpresa("");
    setCnpjEmpresa("");
    setContatoEmpresa("");
    setCidadeEmpresa("");
    setEstadoEmpresa("");
    setServicosSelecionados([]);
    setDataVigenciaContrato("");
    setSituacaoContrato("Ativo");
    setArquivoContrato("");
    setObservacaoEmpresa("");
    setModalEmpresaAberto(true);
  };

  const abrirModalEdicaoEmpresa = (emp: Empresa) => {
    setModoEdicaoEmpresa(true);
    setIdEmpresaEditando(emp.id);
    setNomeEmpresa(emp.nome);
    setCnpjEmpresa(emp.cnpj);
    setContatoEmpresa(emp.contato);
    setCidadeEmpresa(emp.cidade);
    setEstadoEmpresa(emp.estado);
    setServicosSelecionados(emp.servicosContratados ? [...emp.servicosContratados] : []);
    setDataVigenciaContrato(emp.dataVigencia);
    setSituacaoContrato(emp.situacaoContrato);
    setArquivoContrato(emp.contratoAnexado);
    setObservacaoEmpresa(emp.observacao);
    setModalEmpresaAberto(true);
  };

  const handleArquivoContratoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setArquivoContrato(e.target.files[0].name);
    }
  };

  const handleSalvarEmpresa = (e: React.FormEvent) => {
    e.preventDefault();
    if (modoEdicaoEmpresa && idEmpresaEditando) {
      setEmpresas(empresas.map(emp => emp.id === idEmpresaEditando ? {
        ...emp,
        nome: nomeEmpresa,
        cnpj: cnpjEmpresa,
        contato: contatoEmpresa,
        cidade: cidadeEmpresa,
        estado: estadoEmpresa,
        servicosContratados: servicosSelecionados,
        dataVigencia: dataVigenciaContrato,
        situacaoContrato,
        contratoAnexado: arquivoContrato || emp.contratoAnexado,
        observacao: observacaoEmpresa
      } : emp));
    } else {
      const novaEmp: Empresa = {
        id: Date.now().toString(),
        codigo: `EMP-00${empresas.length + 1}`,
        nome: nomeEmpresa,
        cnpj: cnpjEmpresa,
        contato: contatoEmpresa,
        cidade: cidadeEmpresa,
        estado: estadoEmpresa,
        servicosContratados: servicosSelecionados,
        dataVigencia: dataVigenciaContrato,
        situacaoContrato,
        contratoAnexado: arquivoContrato || "contrato_padrao.pdf",
        observacao: observacaoEmpresa
      };
      setEmpresas([...empresas, novaEmp]);
    }
    setModalEmpresaAberto(false);
  };

  const handleExcluirEmpresa = (id: string) => {
    if (confirm("Deseja realmente excluir esta empresa?")) {
      setEmpresas(empresas.filter(e => e.id !== id));
    }
  };

  // Financeiro Handlers
  const abrirModalCriacaoFinanceiro = () => {
    setModoEdicaoFinanceiro(false);
    setIdFinanceiroEditando(null);
    setFinEmpresaId(empresas[0]?.id || "");
    setFinDescricao("");
    setFinValor("");
    setFinDataVencimento("");
    setFinStatus("Pendente");
    setFinComprovante("");
    setFinObservacao("");
    setModalFinanceiroAberto(true);
  };

  const abrirModalEdicaoFinanceiro = (lanc: LancamentoFinanceiro) => {
    setModoEdicaoFinanceiro(true);
    setIdFinanceiroEditando(lanc.id);
    setFinEmpresaId(lanc.empresaId);
    setFinDescricao(lanc.descricao);
    setFinValor(lanc.valor);
    setFinDataVencimento(lanc.dataVencimento);
    setFinStatus(lanc.status);
    setFinComprovante(lanc.comprovante);
    setFinObservacao(lanc.observacao);
    setModalFinanceiroAberto(true);
  };

  const handleArquivoComprovanteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFinComprovante(e.target.files[0].name);
    }
  };

  const handleSalvarFinanceiro = (e: React.FormEvent) => {
    e.preventDefault();
    const empresaSelecionada = empresas.find(e => e.id === finEmpresaId);
    const nomeEmpresaRel = empresaSelecionada ? empresaSelecionada.nome : "Empresa Externa";

    if (modoEdicaoFinanceiro && idFinanceiroEditando) {
      setLancamentos(lancamentos.map(l => l.id === idFinanceiroEditando ? {
        ...l,
        empresaId: finEmpresaId,
        empresaNome: nomeEmpresaRel,
        descricao: finDescricao,
        valor: Number(finValor) || 0,
        dataVencimento: finDataVencimento,
        status: finStatus,
        comprovante: finComprovante || l.comprovante,
        observacao: finObservacao
      } : l));
    } else {
      const novoLanc: LancamentoFinanceiro = {
        id: Date.now().toString(),
        empresaId: finEmpresaId,
        empresaNome: nomeEmpresaRel,
        descricao: finDescricao,
        valor: Number(finValor) || 0,
        dataVencimento: finDataVencimento,
        status: finStatus,
        comprovante: finComprovante || "comprovante.pdf",
        observacao: finObservacao
      };
      setLancamentos([...lancamentos, novoLanc]);
    }
    setModalFinanceiroAberto(false);
  };

  const handleExcluirFinanceiro = (id: string) => {
    if (confirm("Deseja realmente excluir este lançamento financeiro?")) {
      setLancamentos(lancamentos.filter(l => l.id !== id));
    }
  };

  // Gestão de Usuários Handlers
  const abrirModalCriacaoUsuario = () => {
    setModoEdicaoUsuario(false);
    setIdUsuarioEditando(null);
    setNovoUsuarioNome("");
    setNovoUsuarioLogin("");
    setNovoUsuarioEmail("");
    setNovoUsuarioSenha("");
    setNovoUsuarioRole("recrutador");
    setModalUsuarioAberto(true);
  };

  const abrirModalEdicaoUsuario = (u: UsuarioSistema) => {
    setModoEdicaoUsuario(true);
    setIdUsuarioEditando(u.id);
    setNovoUsuarioNome(u.nome);
    setNovoUsuarioLogin(u.usuarioLogin || "");
    setNovoUsuarioEmail(u.email);
    setNovoUsuarioSenha(u.senha || "");
    setNovoUsuarioRole(u.role);
    setModalUsuarioAberto(true);
  };

  const handleSalvarUsuario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoUsuarioNome.trim() || !novoUsuarioLogin.trim() || !novoUsuarioEmail.trim()) return;

    if (modoEdicaoUsuario && idUsuarioEditando) {
      setUsuarios(usuarios.map(u => u.id === idUsuarioEditando ? {
        ...u,
        nome: novoUsuarioNome.trim(),
        usuarioLogin: novoUsuarioLogin.trim(),
        email: novoUsuarioEmail.trim(),
        senha: novoUsuarioSenha.trim() || u.senha,
        role: novoUsuarioRole
      } : u));
    } else {
      const novoUser: UsuarioSistema = {
        id: Date.now().toString(),
        nome: novoUsuarioNome.trim(),
        usuarioLogin: novoUsuarioLogin.trim(),
        email: novoUsuarioEmail.trim(),
        senha: novoUsuarioSenha.trim(),
        role: novoUsuarioRole
      };
      setUsuarios([...usuarios, novoUser]);
    }
    setModalUsuarioAberto(false);
  };

  const handleExcluirUsuario = (id: string) => {
    if (usuarioLogado && id === usuarioLogado.id) {
      alert("Você não pode excluir o usuário com o qual está logado no momento.");
      return;
    }
    if (confirm("Deseja realmente excluir este usuário do sistema?")) {
      setUsuarios(usuarios.filter(u => u.id !== id));
    }
  };

  // Filtros Globais Calculados
  const vagasFiltradas = vagas.filter(v => {
    const matchTermo = v.cargo.toLowerCase().includes(termoBuscaVaga.toLowerCase()) || v.codigo.toLowerCase().includes(termoBuscaVaga.toLowerCase());
    const matchStatus = filtroStatusVaga === "todos" || v.statusVaga === filtroStatusVaga;
    const matchAnalista = filtroAnalistaVaga === "todos" || v.recrutadorResponsavel === filtroAnalistaVaga;
    return matchTermo && matchStatus && matchAnalista;
  });

  const candidatosFiltrados = candidatos.filter(c => {
    const matchTermo = c.nome.toLowerCase().includes(termoBuscaCandidato.toLowerCase()) || c.skills.toLowerCase().includes(termoBuscaCandidato.toLowerCase());
    const matchSit = filtroSituacaoCandidato === "todos" || c.situacao === filtroSituacaoCandidato;
    return matchTermo && matchSit;
  });

  const empresasFiltradas = empresas.filter(e => {
    const matchTermo = e.nome.toLowerCase().includes(termoBuscaEmpresa.toLowerCase()) || e.cnpj.includes(termoBuscaEmpresa);
    const matchSit = filtroSituacaoEmpresa === "todos" || e.situacaoContrato === filtroSituacaoEmpresa;
    const matchServico = filtroServicoEmpresa === "todos" || (e.servicosContratados && e.servicosContratados.includes(filtroServicoEmpresa));
    return matchTermo && matchSit && matchServico;
  });

  const lancamentosFiltrados = lancamentos.filter(l => {
    const matchTermo = l.descricao.toLowerCase().includes(termoBuscaFinanceiro.toLowerCase()) || l.empresaNome.toLowerCase().includes(termoBuscaFinanceiro.toLowerCase()) || (l.observacao && l.observacao.toLowerCase().includes(termoBuscaFinanceiro.toLowerCase()));
    const matchStatus = filtroStatusFinanceiro === "todos" || l.status === filtroStatusFinanceiro;
    const matchEmpresa = filtroEmpresaFinanceiro === "todas" || l.empresaId === filtroEmpresaFinanceiro;
    return matchTermo && matchStatus && matchEmpresa;
  });

  const totalRecebido = lancamentos.filter(l => l.status === "Pago").reduce((acc, l) => acc + l.valor, 0);
  const totalPendente = lancamentos.filter(l => l.status === "Pendente").reduce((acc, l) => acc + l.valor, 0);
  const totalVencido = lancamentos.filter(l => l.status === "Vencido").reduce((acc, l) => acc + l.valor, 0);

  const getStatusVagaBadge = (status: string) => {
    switch (status) {
      case "Aberta": return "bg-green-950 text-green-400 border border-green-800";
      case "Stand-by": return "bg-amber-950 text-amber-400 border border-amber-800";
      default: return "bg-slate-800 text-slate-300 border border-slate-700";
    }
  };

  const getSituacaoContratoBadge = (sit: string) => {
    switch (sit) {
      case "Ativo": return "bg-green-950 text-green-400 border border-green-800";
      case "Pendente": return "bg-amber-950 text-amber-400 border border-amber-800";
      default: return "bg-red-950 text-red-400 border border-red-800";
    }
  };

  const getStatusFinanceiroBadge = (status: string) => {
    switch (status) {
      case "Pago": return "bg-green-950 text-green-400 border border-green-800";
      case "Pendente": return "bg-amber-950 text-amber-400 border border-amber-800";
      default: return "bg-red-950 text-red-400 border border-red-800";
    }
  };

  // Se não estiver autenticado, exibe a tela de login individual
  if (!usuarioLogado) {
    return (
      <div className="min-h-screen bg-[#09090b] text-slate-100 flex items-center justify-center p-4">
        <div className="bg-[#0b0b0e] border border-[#1a1a22] p-8 rounded-2xl w-full max-w-md shadow-2xl">
          <h1 className="text-2xl font-bold text-white mb-1 tracking-tight">CR People Solutions</h1>
          <p className="text-slate-400 text-xs mb-6">Acesse com seu usuário ou e-mail individual</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Usuário ou E-mail de Acesso</label>
              <input 
                type="text" 
                value={emailLogin} 
                onChange={(e) => setEmailLogin(e.target.value)} 
                required 
                placeholder="ex: bianca.admin ou bianca@crpeople.com"
                className="w-full px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-200 text-sm focus:outline-none focus:border-slate-500" 
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Senha</label>
              <input 
                type="password" 
                value={senhaLogin} 
                onChange={(e) => setSenhaLogin(e.target.value)} 
                required 
                placeholder="••••••••"
                className="w-full px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-200 text-sm focus:outline-none focus:border-slate-500" 
              />
            </div>
            <button 
              type="submit" 
              className="w-full py-2.5 bg-white text-black font-medium rounded-lg text-sm hover:bg-slate-200 transition mt-2"
            >
              Entrar no Sistema
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#1a1a22] text-xs text-slate-500 space-y-1">
            <p className="font-semibold text-slate-400">Contas de teste padrão (senha: 123):</p>
            <p>• Adm 1: bianca.admin (bianca@crpeople.com)</p>
            <p>• Adm 2: andre.admin (andre@crpeople.com)</p>
            <p>• Recrutador: ana.recrutador (ana@crpeople.com)</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-slate-100 flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#09090b] border-r border-[#1a1a22] flex flex-col p-6 select-none shrink-0">
        <h1 className="text-xl font-bold text-slate-100 tracking-tight mb-2">CR People Solutions</h1>
        
        <div className="mb-6 p-3 bg-[#121217] border border-[#1f1f28] rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Conectado como:</span>
            <span className="text-xs font-medium text-white block mt-0.5">{usuarioLogado.nome} ({usuarioLogado.usuarioLogin})</span>
            <span className="text-[10px] text-green-400 font-mono block mt-0.5">● {usuarioLogado.role === 'admin' ? 'Administrador' : 'Recrutador'}</span>
          </div>
          <button 
            onClick={handleLogout} 
            title="Sair / Trocar conta"
            className="px-2 py-1 bg-[#1a1a24] hover:bg-red-950 hover:text-red-400 text-slate-400 rounded text-xs transition"
          >
            Sair
          </button>
        </div>
        
        <nav className="flex flex-col space-y-1 text-sm font-medium">
          <button 
            onClick={() => setAbaAtiva("dashboard")} 
            className={`w-full text-left px-4 py-2.5 rounded-xl transition ${abaAtiva === "dashboard" ? "bg-[#181822] text-white shadow-inner border border-[#272736]" : "text-slate-400 hover:text-slate-200 hover:bg-[#121218]"}`}
          >
            Dashboard
          </button>
          
          <button 
            onClick={() => setAbaAtiva("vagas")} 
            className={`w-full text-left px-4 py-2.5 rounded-xl transition ${abaAtiva === "vagas" ? "bg-[#181822] text-white shadow-inner border border-[#272736]" : "text-slate-400 hover:text-slate-200 hover:bg-[#121218]"}`}
          >
            Vagas
          </button>
          
          <button 
            onClick={() => setAbaAtiva("candidatos")} 
            className={`w-full text-left px-4 py-2.5 rounded-xl transition ${abaAtiva === "candidatos" ? "bg-[#181822] text-white shadow-inner border border-[#272736]" : "text-slate-400 hover:text-slate-200 hover:bg-[#121218]"}`}
          >
            Candidatos
          </button>

          {usuarioLogado.role === "admin" && (
            <>
              <div className="pt-6 pb-2">
                <div className="border-t border-[#1a1a22] my-2"></div>
                <span className="text-[11px] font-semibold text-slate-500 tracking-wider px-4 uppercase">ADMINISTRAÇÃO</span>
              </div>

              <button 
                onClick={() => setAbaAtiva("empresas")} 
                className={`w-full text-left px-4 py-2.5 rounded-xl transition ${abaAtiva === "empresas" ? "bg-[#181822] text-white shadow-inner border border-[#272736]" : "text-slate-400 hover:text-slate-200 hover:bg-[#121218]"}`}
              >
                Empresas
              </button>
              
              <button 
                onClick={() => setAbaAtiva("financeiro")} 
                className={`w-full text-left px-4 py-2.5 rounded-xl transition ${abaAtiva === "financeiro" ? "bg-[#181822] text-white shadow-inner border border-[#272736]" : "text-slate-400 hover:text-slate-200 hover:bg-[#121218]"}`}
              >
                Financeiro
              </button>

              <button 
                onClick={() => setAbaAtiva("usuarios")} 
                className={`w-full text-left px-4 py-2.5 rounded-xl transition ${abaAtiva === "usuarios" ? "bg-[#181822] text-white shadow-inner border border-[#272736]" : "text-slate-400 hover:text-slate-200 hover:bg-[#121218]"}`}
              >
                Gestão de Usuários
              </button>
            </>
          )}
        </nav>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* ABA DASHBOARD */}
        {abaAtiva === "dashboard" && (
          <div className="space-y-6">
            <div className="bg-[#0b0b0e] border border-[#1a1a22] rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-2">Visão Geral / Dashboard</h3>
              <p className="text-slate-400 text-sm">Resumo consolidado em tempo real de vagas e candidatos para todos os usuários da equipe.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-[#0b0b0e] border border-[#1a1a22] p-5 rounded-xl">
                <p className="text-slate-400 text-xs">Total de Vagas</p>
                <h4 className="text-2xl font-bold text-white mt-1">{vagas.length}</h4>
              </div>
              <div className="bg-[#0b0b0e] border border-[#1a1a22] p-5 rounded-xl">
                <p className="text-slate-400 text-xs">Vagas Abertas</p>
                <h4 className="text-2xl font-bold text-green-400 mt-1">{vagas.filter(v => v.statusVaga === 'Aberta').length}</h4>
              </div>
              <div className="bg-[#0b0b0e] border border-[#1a1a22] p-5 rounded-xl">
                <p className="text-slate-400 text-xs">Total de Candidatos</p>
                <h4 className="text-2xl font-bold text-white mt-1">{candidatos.length}</h4>
              </div>
              <div className="bg-[#0b0b0e] border border-[#1a1a22] p-5 rounded-xl">
                <p className="text-slate-400 text-xs">Candidatos em Processo</p>
                <h4 className="text-2xl font-bold text-amber-400 mt-1">{candidatos.filter(c => c.situacao === 'Em Processo').length}</h4>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#0b0b0e] border border-[#1a1a22] rounded-xl p-6 shadow-xl">
                <h4 className="text-base font-bold text-white mb-4">Vagas Recentes Cadastradas</h4>
                <div className="space-y-3">
                  {vagas.slice(0, 5).map(v => (
                    <div key={v.id} className="flex items-center justify-between bg-[#121217] border border-[#1f1f28] p-3.5 rounded-xl">
                      <div>
                        <span className="font-mono text-xs text-slate-400 block">{v.codigo} - {v.cidade}/{v.estado}</span>
                        <span className="text-sm font-medium text-white">{v.cargo}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] ${getStatusVagaBadge(v.statusVaga)}`}>{v.statusVaga}</span>
                        <button onClick={() => baixarArquivo(v.arquivoDescricao)} className="px-2.5 py-1 bg-[#1a1a24] hover:bg-[#252533] text-slate-200 rounded text-xs transition">Arquivo</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0b0b0e] border border-[#1a1a22] rounded-xl p-6 shadow-xl">
                <h4 className="text-base font-bold text-white mb-4">Últimos Candidatos do Banco</h4>
                <div className="space-y-3">
                  {candidatos.slice(0, 5).map(c => (
                    <div key={c.id} className="flex items-center justify-between bg-[#121217] border border-[#1f1f28] p-3.5 rounded-xl">
                      <div>
                        <span className="font-mono text-xs text-slate-400 block">{c.codigo} • {c.senioridade}</span>
                        <span className="text-sm font-medium text-white">{c.nome}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-300">{c.skills}</span>
                        <button onClick={() => baixarArquivo(c.curriculo)} className="px-2.5 py-1 bg-[#1a1a24] hover:bg-[#252533] text-slate-200 rounded text-xs transition">CV</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABA VAGAS */}
        {abaAtiva === "vagas" && (
          <div className="bg-[#0b0b0e] border border-[#1a1a22] rounded-xl p-6 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">Gestão de Vagas</h3>
                <p className="text-slate-400 text-sm mt-1">Acompanhe vagas abertas, analistas responsáveis e candidatos vinculados.</p>
              </div>
              {usuarioLogado.role === "admin" && (
                <button onClick={abrirModalCriacaoVaga} className="px-4 py-2 bg-[#282832] hover:bg-[#343442] text-white rounded-lg text-sm border border-[#40404f] transition">+ Nova Vaga</button>
              )}
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              <input
                type="text"
                value={termoBuscaVaga}
                onChange={(e) => setTermoBuscaVaga(e.target.value)}
                placeholder="Buscar por cargo ou código..."
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs w-72"
              />
              <select
                value={filtroStatusVaga}
                onChange={(e) => setFiltroStatusVaga(e.target.value)}
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs"
              >
                <option value="todos">Todos os Status</option>
                <option value="Aberta">Aberta</option>
                <option value="Stand-by">Stand-by</option>
                <option value="Encerrada">Encerrada</option>
              </select>
              <select
                value={filtroAnalistaVaga}
                onChange={(e) => setFiltroAnalistaVaga(e.target.value)}
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs"
              >
                <option value="todos">Todos os Analistas</option>
                {ANALISTAS_DISPONIVEIS.map(analista => (
                  <option key={analista} value={analista}>{analista}</option>
                ))}
              </select>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1c1c24] text-slate-400 text-sm">
                  <th className="py-3 px-4">Código</th>
                  <th className="py-3 px-4">Cargo / Modalidade</th>
                  <th className="py-3 px-4">Local</th>
                  <th className="py-3 px-4">Analista</th>
                  <th className="py-3 px-4">Candidatos</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Ações / Arquivo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#131317] text-sm">
                {vagasFiltradas.map((v) => (
                  <tr key={v.id} className="hover:bg-[#0f0f13]/60">
                    <td className="py-3 px-4 font-mono text-slate-300">{v.codigo}</td>
                    <td className="py-3 px-4 text-white font-medium">{v.cargo} <span className="block text-xs text-slate-400">{v.modalidade}</span></td>
                    <td className="py-3 px-4 text-slate-300">{v.cidade} - {v.estado}</td>
                    <td className="py-3 px-4 text-slate-300">{v.recrutadorResponsavel}</td>
                    <td className="py-3 px-4 text-slate-300 text-xs">
                      {v.candidatosParticipando?.length > 0 ? (
                        <div className="space-y-1">
                          {v.candidatosParticipando.map(cand => (
                            <div key={cand.id} className="flex items-center gap-2">
                              <span className="font-medium text-slate-200">{cand.nome}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1c1c23] text-slate-300">{cand.situacao}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-slate-500">Nenhum candidato</span>
                      )}
                    </td>
                    <td className="py-3 px-4"><span className={`px-2.5 py-1 rounded-full text-xs ${getStatusVagaBadge(v.statusVaga)}`}>{v.statusVaga}</span></td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={() => baixarArquivo(v.arquivoDescricao)} className="px-3 py-1 bg-[#16161c] hover:bg-[#20202a] text-slate-200 rounded text-xs transition">Baixar Arquivo</button>
                      <button onClick={() => abrirModalEdicaoVaga(v)} className="px-3 py-1 bg-[#1c1c23] hover:bg-[#282835] text-slate-200 rounded text-xs transition">Editar</button>
                      {usuarioLogado.role === "admin" && (
                        <button onClick={() => handleExcluirVaga(v.id)} className="px-3 py-1 bg-red-950/40 hover:bg-red-900/60 text-red-400 rounded text-xs transition">Excluir</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ABA CANDIDATOS */}
        {abaAtiva === "candidatos" && (
          <div className="bg-[#0b0b0e] border border-[#1a1a22] rounded-xl p-6 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">Banco de Talentos & Candidatos</h3>
                <p className="text-slate-400 text-sm mt-1">Gerencie currículos e processos seletivos.</p>
              </div>
              <button onClick={abrirModalCriacaoCandidato} className="px-4 py-2 bg-[#282832] hover:bg-[#343442] text-white rounded-lg text-sm border border-[#40404f] transition">+ Novo Candidato</button>
            </div>

            <div className="flex gap-4 mb-6">
              <input
                type="text"
                value={termoBuscaCandidato}
                onChange={(e) => setTermoBuscaCandidato(e.target.value)}
                placeholder="Buscar por nome ou skills..."
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs w-80"
              />
              <select
                value={filtroSituacaoCandidato}
                onChange={(e) => setFiltroSituacaoCandidato(e.target.value)}
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs"
              >
                <option value="todos">Todas as Situações</option>
                <option value="Banco de Talentos">Banco de Talentos</option>
                <option value="Em Processo">Em Processo</option>
              </select>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1c1c24] text-slate-400 text-sm">
                  <th className="py-3 px-4">Código</th>
                  <th className="py-3 px-4">Nome / Contato</th>
                  <th className="py-3 px-4">Local</th>
                  <th className="py-3 px-4">Senioridade / Skills</th>
                  <th className="py-3 px-4">Idioma</th>
                  <th className="py-3 px-4">Situação</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#131317] text-sm">
                {candidatosFiltrados.map((c) => (
                  <tr key={c.id} className="hover:bg-[#0f0f13]/60">
                    <td className="py-3 px-4 font-mono text-slate-300">{c.codigo}</td>
                    <td className="py-3 px-4 text-white font-medium">{c.nome} <span className="block text-xs text-slate-400">{c.email}</span></td>
                    <td className="py-3 px-4 text-slate-300">{c.cidade} - {c.estado}</td>
                    <td className="py-3 px-4 text-slate-300">{c.senioridade} <span className="block text-xs text-slate-400">{c.skills}</span></td>
                    <td className="py-3 px-4 text-slate-300">{c.idioma} <span className="block text-xs text-slate-400">{c.nivelIdioma}</span></td>
                    <td className="py-3 px-4"><span className="px-2.5 py-1 rounded-full text-xs bg-slate-800 text-slate-300 border border-slate-700">{c.situacao}</span></td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={() => baixarArquivo(c.curriculo)} className="px-3 py-1 bg-[#16161c] hover:bg-[#20202a] text-slate-300 rounded text-xs transition">CV</button>
                      <button onClick={() => abrirModalEdicaoCandidato(c)} className="px-3 py-1 bg-[#1c1c23] hover:bg-[#282835] text-slate-200 rounded text-xs transition">Editar</button>
                      {usuarioLogado.role === "admin" && (
                        <button onClick={() => handleExcluirCandidato(c.id)} className="px-3 py-1 bg-red-950/40 hover:bg-red-900/60 text-red-400 rounded text-xs transition">Excluir</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ABA EMPRESAS (Apenas Admin) */}
        {abaAtiva === "empresas" && usuarioLogado.role === "admin" && (
          <div className="bg-[#0b0b0e] border border-[#1a1a22] rounded-xl p-6 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">Gestão de Empresas & Clientes</h3>
                <p className="text-slate-400 text-sm mt-1">Gerencie contratos, serviços contratados e vigência corporativa.</p>
              </div>
              <button onClick={abrirModalCriacaoEmpresa} className="px-4 py-2 bg-[#282832] hover:bg-[#343442] text-white rounded-lg text-sm border border-[#40404f] transition">+ Nova Empresa</button>
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              <input
                type="text"
                value={termoBuscaEmpresa}
                onChange={(e) => setTermoBuscaEmpresa(e.target.value)}
                placeholder="Buscar por nome da empresa, CNPJ ou código..."
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs w-80"
              />
              <select
                value={filtroSituacaoEmpresa}
                onChange={(e) => setFiltroSituacaoEmpresa(e.target.value)}
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs"
              >
                <option value="todos">Todas as Situações</option>
                <option value="Ativo">Ativo</option>
                <option value="Pendente">Pendente</option>
                <option value="Encerrado">Encerrado</option>
              </select>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1c1c24] text-slate-400 text-sm">
                  <th className="py-3 px-4">Código</th>
                  <th className="py-3 px-4">Empresa / CNPJ</th>
                  <th className="py-3 px-4">Serviços Contratados</th>
                  <th className="py-3 px-4">Vigência</th>
                  <th className="py-3 px-4">Situação</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#131317] text-sm">
                {empresasFiltradas.map((emp) => (
                  <tr key={emp.id} className="hover:bg-[#0f0f13]/60">
                    <td className="py-3 px-4 font-mono text-slate-300">{emp.codigo}</td>
                    <td className="py-3 px-4 text-white font-medium">{emp.nome} <span className="block text-xs text-slate-400">{emp.cnpj}</span></td>
                    <td className="py-3 px-4 text-slate-300 text-xs">{emp.servicosContratados?.join(", ") || "Nenhum"}</td>
                    <td className="py-3 px-4 text-slate-300 text-xs">{formatarDataBR(emp.dataVigencia)}</td>
                    <td className="py-3 px-4"><span className={`px-2.5 py-1 rounded-full text-xs ${getSituacaoContratoBadge(emp.situacaoContrato)}`}>{emp.situacaoContrato}</span></td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={() => baixarArquivo(emp.contratoAnexado)} className="px-3 py-1 bg-[#16161c] hover:bg-[#20202a] text-slate-300 rounded text-xs transition">Contrato</button>
                      <button onClick={() => abrirModalEdicaoEmpresa(emp)} className="px-3 py-1 bg-[#1c1c23] hover:bg-[#282835] text-slate-200 rounded text-xs transition">Editar</button>
                      <button onClick={() => handleExcluirEmpresa(emp.id)} className="px-3 py-1 bg-red-950/40 hover:bg-red-900/60 text-red-400 rounded text-xs transition">Excluir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ABA FINANCEIRO (Apenas Admin) */}
        {abaAtiva === "financeiro" && usuarioLogado.role === "admin" && (
          <div className="bg-[#0b0b0e] border border-[#1a1a22] rounded-xl p-6 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">Controle Financeiro</h3>
                <p className="text-slate-400 text-sm mt-1">Acompanhe recebimentos, faturas, fluxo de caixa e observações dos serviços prestados.</p>
              </div>
              <button onClick={abrirModalCriacaoFinanceiro} className="px-4 py-2 bg-[#282832] hover:bg-[#343442] text-white rounded-lg text-sm border border-[#40404f] transition">+ Novo Lançamento</button>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-[#121217] border border-[#1f1f28] p-5 rounded-xl">
                <p className="text-slate-400 text-xs">Total Recebido</p>
                <h4 className="text-2xl font-bold text-green-400 mt-1">R$ {totalRecebido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h4>
              </div>
              <div className="bg-[#121217] border border-[#1f1f28] p-5 rounded-xl">
                <p className="text-slate-400 text-xs">Total Pendente</p>
                <h4 className="text-2xl font-bold text-amber-400 mt-1">R$ {totalPendente.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h4>
              </div>
              <div className="bg-[#121217] border border-[#1f1f28] p-5 rounded-xl">
                <p className="text-slate-400 text-xs">Total Vencido</p>
                <h4 className="text-2xl font-bold text-red-400 mt-1">R$ {totalVencido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h4>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              <input
                type="text"
                value={termoBuscaFinanceiro}
                onChange={(e) => setTermoBuscaFinanceiro(e.target.value)}
                placeholder="Buscar por descrição ou observação..."
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs w-72"
              />
              <select
                value={filtroStatusFinanceiro}
                onChange={(e) => setFiltroStatusFinanceiro(e.target.value)}
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs"
              >
                <option value="todos">Todos os Status</option>
                <option value="Pago">Pago</option>
                <option value="Pendente">Pendente</option>
                <option value="Vencido">Vencido</option>
              </select>
              <select
                value={filtroEmpresaFinanceiro}
                onChange={(e) => setFiltroEmpresaFinanceiro(e.target.value)}
                className="px-3 py-2 bg-[#121217] border border-[#262633] rounded-lg text-slate-300 text-xs"
              >
                <option value="todas">Todas as Empresas</option>
                {empresas.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.nome}</option>
                ))}
              </select>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1c1c24] text-slate-400 text-sm">
                  <th className="py-3 px-4">Empresa</th>
                  <th className="py-3 px-4">Descrição</th>
                  <th className="py-3 px-4">Valor</th>
                  <th className="py-3 px-4">Vencimento</th>
                  <th className="py-3 px-4">Observação</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#131317] text-sm">
                {lancamentosFiltrados.map((l) => (
                  <tr key={l.id} className="hover:bg-[#0f0f13]/60">
                    <td className="py-3 px-4 text-white font-medium">{l.empresaNome}</td>
                    <td className="py-3 px-4 text-slate-300">{l.descricao}</td>
                    <td className="py-3 px-4 font-mono text-slate-200">R$ {l.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                    <td className="py-3 px-4 text-slate-300">{formatarDataBR(l.dataVencimento)}</td>
                    <td className="py-3 px-4 text-slate-400 text-xs">{l.observacao || "-"}</td>
                    <td className="py-3 px-4"><span className={`px-2.5 py-1 rounded-full text-xs ${getStatusFinanceiroBadge(l.status)}`}>{l.status}</span></td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={() => baixarArquivo(l.comprovante)} className="px-3 py-1 bg-[#16161c] hover:bg-[#20202a] text-slate-300 rounded text-xs transition">Comprovante</button>
                      <button onClick={() => abrirModalEdicaoFinanceiro(l)} className="px-3 py-1 bg-[#1c1c23] hover:bg-[#282835] text-slate-200 rounded text-xs transition">Editar</button>
                      <button onClick={() => handleExcluirFinanceiro(l.id)} className="px-3 py-1 bg-red-950/40 hover:bg-red-900/60 text-red-400 rounded text-xs transition">Excluir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ABA GESTÃO DE USUÁRIOS (Apenas Admin) */}
        {abaAtiva === "usuarios" && usuarioLogado.role === "admin" && (
          <div className="bg-[#0b0b0e] border border-[#1a1a22] rounded-xl p-6 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">Gestão de Usuários e Equipe</h3>
                <p className="text-slate-400 text-sm mt-1">Cadastre, edite ou remova usuários do sistema.</p>
              </div>
              <button onClick={abrirModalCriacaoUsuario} className="px-4 py-2 bg-[#282832] hover:bg-[#343442] text-white rounded-lg text-sm border border-[#40404f] transition">+ Novo Usuário</button>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1c1c24] text-slate-400 text-sm">
                  <th className="py-3 px-4">Nome</th>
                  <th className="py-3 px-4">Usuário</th>
                  <th className="py-3 px-4">E-mail</th>
                  <th className="py-3 px-4">Perfil / Permissão</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#131317] text-sm">
                {usuarios.map((u) => (
                  <tr key={u.id} className="hover:bg-[#0f0f13]/60">
                    <td className="py-3 px-4 text-white font-medium">{u.nome}</td>
                    <td className="py-3 px-4 font-mono text-slate-300 text-xs">{u.usuarioLogin}</td>
                    <td className="py-3 px-4 text-slate-300">{u.email}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs ${u.role === 'admin' ? 'bg-indigo-950 text-indigo-400 border border-indigo-800' : 'bg-slate-800 text-slate-300 border border-slate-700'}`}>
                        {u.role === 'admin' ? 'Administrador' : 'Recrutador'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={() => abrirModalEdicaoUsuario(u)} className="px-3 py-1 bg-[#1c1c23] hover:bg-[#282835] text-slate-200 rounded text-xs transition">Editar</button>
                      <button onClick={() => handleExcluirUsuario(u.id)} className="px-3 py-1 bg-red-950/40 hover:bg-red-900/60 text-red-400 rounded text-xs transition">Excluir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* MODAL DE VAGAS */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0e0e12] border border-[#22222d] w-full max-w-xl rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-white mb-4">{modoEdicao ? "Editar Vaga e Candidatos" : "Cadastrar Nova Vaga"}</h3>
            <form onSubmit={handleSalvarVaga} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Cargo</label>
                <input type="text" value={cargo} onChange={(e) => setCargo(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Ex: Desenvolvedor Front-end" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Cidade</label>
                  <input type="text" value={cidade} onChange={(e) => setCidade(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Ex: São Paulo" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Estado (UF)</label>
                  <input type="text" value={estado} onChange={(e) => setEstado(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm uppercase" maxLength={2} placeholder="Ex: SP" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Modalidade</label>
                  <select value={modalidade} onChange={(e) => setModalidade(e.target.value as any)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                    <option value="Remoto">Remoto</option>
                    <option value="Híbrido">Híbrido</option>
                    <option value="Presencial">Presencial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Status</label>
                  <select value={statusVaga} onChange={(e) => setStatusVaga(e.target.value as any)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                    <option value="Aberta">Aberta</option>
                    <option value="Stand-by">Stand-by</option>
                    <option value="Encerrada">Encerrada</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Analista Responsável</label>
                <select value={recrutadorResponsavel} onChange={(e) => setRecrutadorResponsavel(e.target.value)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                  {ANALISTAS_DISPONIVEIS.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Descrição da Vaga</label>
                <textarea value={descricaoVaga} onChange={(e) => setDescricaoVaga(e.target.value)} rows={2} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Requisitos, responsabilidades..." />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Anexar Arquivo da Vaga (PDF/DOC)</label>
                <input type="file" onChange={handleArquivoDescricaoChange} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-300 text-xs file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#282835] file:text-white hover:file:bg-[#343442] cursor-pointer" />
                {arquivoDescricao && <p className="text-[11px] text-green-400 mt-1">Arquivo: {arquivoDescricao}</p>}
              </div>

              <div className="border-t border-[#1c1c24] pt-4 space-y-3">
                <label className="block text-xs font-bold text-slate-300 uppercase">Candidatos Participando da Vaga</label>
                
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {candidatosParticipando.length === 0 ? (
                    <p className="text-xs text-slate-500">Nenhum candidato inserido nesta vaga ainda.</p>
                  ) : (
                    candidatosParticipando.map(cand => (
                      <div key={cand.id} className="flex items-center justify-between bg-[#121217] border border-[#262633] p-2.5 rounded-lg text-sm">
                        <div>
                          <span className="font-medium text-slate-200">{cand.nome}</span>
                          <span className="ml-2 text-xs px-2 py-0.5 rounded bg-[#1c1c23] text-slate-300">{cand.situacao}</span>
                        </div>
                        <button type="button" onClick={() => removerCandidatoLista(cand.id)} className="text-xs text-red-400 hover:text-red-300">Remover</button>
                      </div>
                    ))
                  )}
                </div>

                <div className="bg-[#121217] p-3 rounded-lg border border-[#262633] space-y-2">
                  <p className="text-xs text-slate-400 font-medium">Adicionar Candidato</p>
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="text" 
                      placeholder="Ex: Maria" 
                      value={novoCandidatoNome} 
                      onChange={(e) => setNovoCandidatoNome(e.target.value)}
                      className="px-3 py-1.5 bg-[#0e0e12] border border-[#262633] rounded-lg text-slate-200 text-xs"
                    />
                    <select 
                      value={novoCandidatoSituacao} 
                      onChange={(e) => setNovoCandidatoSituacao(e.target.value as any)}
                      className="px-3 py-1.5 bg-[#0e0e12] border border-[#262633] rounded-lg text-slate-200 text-xs"
                    >
                      <option value="Em processo">Em processo</option>
                      <option value="Aprovada">Aprovada</option>
                      <option value="Reprovada">Reprovada</option>
                    </select>
                  </div>
                  <button type="button" onClick={adicionarCandidatoLista} className="w-full py-1.5 bg-[#22222d] text-slate-200 rounded-lg text-xs hover:bg-[#2a2a38] transition">+ Incluir na Vaga</button>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalAberto(false)} className="px-4 py-2 bg-[#1a1a22] text-slate-300 rounded-lg text-sm hover:bg-[#242430]">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-white text-black font-medium rounded-lg text-sm hover:bg-slate-200">Salvar Vaga</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE CANDIDATOS */}
      {modalCandidatoAberto && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0e0e12] border border-[#22222d] w-full max-w-xl rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-white mb-4">{modoEdicaoCandidato ? "Editar Candidato" : "Cadastrar Novo Candidato"}</h3>
            <form onSubmit={handleSalvarCandidato} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nome Completo</label>
                <input type="text" value={nomeCandidato} onChange={(e) => setNomeCandidato(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">E-mail</label>
                  <input type="email" value={emailCandidato} onChange={(e) => setEmailCandidato(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Telefone</label>
                  <input type="text" value={telefoneCandidato} onChange={(e) => setTelefoneCandidato(e.target.value)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Cidade</label>
                  <input type="text" value={cidadeCandidato} onChange={(e) => setCidadeCandidato(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Estado (UF)</label>
                  <input type="text" value={estadoCandidato} onChange={(e) => setEstadoCandidato(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm uppercase" maxLength={2} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Senioridade</label>
                  <select value={senioridadeCandidato} onChange={(e) => setSenioridadeCandidato(e.target.value)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                    <option value="Júnior">Júnior</option>
                    <option value="Pleno">Pleno</option>
                    <option value="Sênior">Sênior</option>
                    <option value="Especialista">Especialista</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Situação</label>
                  <select value={situacaoCandidato} onChange={(e) => setSituacaoCandidato(e.target.value as any)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                    <option value="Banco de Talentos">Banco de Talentos</option>
                    <option value="Em Processo">Em Processo</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Idioma</label>
                  <select value={idiomaCandidato} onChange={(e) => setIdiomaCandidato(e.target.value)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                    {IDIOMAS_DISPONIVEIS.map(idioma => <option key={idioma} value={idioma}>{idioma}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Nível do Idioma</label>
                  <select value={nivelIdiomaCandidato} onChange={(e) => setNivelIdiomaCandidato(e.target.value)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                    {NIVEIS_IDIOMA.map(nivel => <option key={nivel} value={nivel}>{nivel}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Skills Principais</label>
                <input type="text" value={skillsCandidato} onChange={(e) => setSkillsCandidato(e.target.value)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Ex: React, Node, Python" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Anexar Currículo / Documento</label>
                <div className="flex items-center gap-2">
                  <input type="file" onChange={handleArquivoChange} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-300 text-xs file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#282835] file:text-white hover:file:bg-[#343442] cursor-pointer" />
                </div>
                {arquivoCurriculo && <p className="text-[11px] text-green-400 mt-1">Arquivo selecionado: {arquivoCurriculo}</p>}
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalCandidatoAberto(false)} className="px-4 py-2 bg-[#1a1a22] text-slate-300 rounded-lg text-sm hover:bg-[#242430]">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-white text-black font-medium rounded-lg text-sm hover:bg-slate-200">Salvar Candidato</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE EMPRESAS */}
      {modalEmpresaAberto && usuarioLogado.role === "admin" && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0e0e12] border border-[#22222d] w-full max-w-xl rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-white mb-4">{modoEdicaoEmpresa ? "Editar Empresa" : "Cadastrar Nova Empresa"}</h3>
            <form onSubmit={handleSalvarEmpresa} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nome da Empresa</label>
                <input type="text" value={nomeEmpresa} onChange={(e) => setNomeEmpresa(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Ex: Tech Solutions Ltda" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">CNPJ</label>
                  <input type="text" value={cnpjEmpresa} onChange={(e) => setCnpjEmpresa(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="00.000.000/0001-00" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Contato (Responsável RH)</label>
                  <input type="text" value={contatoEmpresa} onChange={(e) => setContatoEmpresa(e.target.value)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Ex: Carlos (RH)" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Cidade</label>
                  <input type="text" value={cidadeEmpresa} onChange={(e) => setCidadeEmpresa(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="São Paulo" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Estado (UF)</label>
                  <input type="text" value={estadoEmpresa} onChange={(e) => setEstadoEmpresa(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm uppercase" maxLength={2} placeholder="SP" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Serviços Contratados</label>
                <div className="grid grid-cols-1 gap-2 bg-[#14141a] border border-[#262633] p-3 rounded-lg">
                  {SERVICOS_DISPONIVEIS.map(servico => (
                    <label key={servico} className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={servicosSelecionados.includes(servico)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setServicosSelecionados([...servicosSelecionados, servico]);
                          } else {
                            setServicosSelecionados(servicosSelecionados.filter(s => s !== servico));
                          }
                        }}
                        className="rounded bg-[#0e0e12] border-[#262633]"
                      />
                      {servico}
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Data de Vigência do Contrato</label>
                  <input type="date" value={dataVigenciaContrato} onChange={(e) => setDataVigenciaContrato(e.target.value)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Situação do Contrato</label>
                  <select value={situacaoContrato} onChange={(e) => setSituacaoContrato(e.target.value as any)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                    <option value="Ativo">Ativo</option>
                    <option value="Pendente">Pendente</option>
                    <option value="Encerrado">Encerrado</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Anexar Contrato (PDF/DOC)</label>
                <input type="file" onChange={handleArquivoContratoChange} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-300 text-xs file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#282835] file:text-white hover:file:bg-[#343442] cursor-pointer" />
                {arquivoContrato && <p className="text-[11px] text-green-400 mt-1">Arquivo: {arquivoContrato}</p>}
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Observações</label>
                <textarea value={observacaoEmpresa} onChange={(e) => setObservacaoEmpresa(e.target.value)} rows={2} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Detalhes adicionais..." />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalEmpresaAberto(false)} className="px-4 py-2 bg-[#1a1a22] text-slate-300 rounded-lg text-sm hover:bg-[#242430]">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-white text-black font-medium rounded-lg text-sm hover:bg-slate-200">Salvar Empresa</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE LANÇAMENTO FINANCEIRO */}
      {modalFinanceiroAberto && usuarioLogado.role === "admin" && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0e0e12] border border-[#22222d] w-full max-w-lg rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-white mb-4">{modoEdicaoFinanceiro ? "Editar Lançamento Financeiro" : "Novo Lançamento Financeiro"}</h3>
            <form onSubmit={handleSalvarFinanceiro} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Empresa Cliente</label>
                <select value={finEmpresaId} onChange={(e) => setFinEmpresaId(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                  {empresas.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.nome}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Descrição do Serviço / Fatura</label>
                <input type="text" value={finDescricao} onChange={(e) => setFinDescricao(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Ex: R&S - Vaga Desenvolvedor Sênior" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Valor (R$)</label>
                  <input type="number" step="0.01" value={finValor} onChange={(e) => setFinValor(e.target.value === "" ? "" : Number(e.target.value))} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="0.00" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Data de Vencimento</label>
                  <input type="date" value={finDataVencimento} onChange={(e) => setFinDataVencimento(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Status de Pagamento</label>
                  <select value={finStatus} onChange={(e) => setFinStatus(e.target.value as any)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                    <option value="Pendente">Pendente</option>
                    <option value="Pago">Pago</option>
                    <option value="Vencido">Vencido</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Comprovante / NF (PDF/DOC)</label>
                  <input type="file" onChange={handleArquivoComprovanteChange} className="w-full px-3 py-1.5 bg-[#14141a] border border-[#262633] rounded-lg text-slate-300 text-xs file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:font-semibold file:bg-[#282835] file:text-white cursor-pointer" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Observação do Lançamento</label>
                <textarea value={finObservacao} onChange={(e) => setFinObservacao(e.target.value)} rows={2} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Ex: Faturado em duas parcelas via boleto..." />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalFinanceiroAberto(false)} className="px-4 py-2 bg-[#1a1a22] text-slate-300 rounded-lg text-sm hover:bg-[#242430]">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-white text-black font-medium rounded-lg text-sm hover:bg-slate-200">Salvar Lançamento</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE GESTÃO DE USUÁRIOS */}
      {modalUsuarioAberto && usuarioLogado.role === "admin" && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0e0e12] border border-[#22222d] w-full max-w-md rounded-2xl p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">{modoEdicaoUsuario ? "Editar Usuário" : "Cadastrar Novo Usuário"}</h3>
            <p className="text-xs text-slate-400 mb-4">Insira as informações de cadastro e acesso do colaborador.</p>
            <form onSubmit={handleSalvarUsuario} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nome</label>
                <input type="text" value={novoUsuarioNome} onChange={(e) => setNovoUsuarioNome(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Ex: Ana Maria" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Usuário</label>
                <input type="text" value={novoUsuarioLogin} onChange={(e) => setNovoUsuarioLogin(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="Ex: ana.maria" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">E-mail</label>
                <input type="email" value={novoUsuarioEmail} onChange={(e) => setNovoUsuarioEmail(e.target.value)} required className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" placeholder="exemplo@crpeople.com" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Senha</label>
                <input type="password" value={novoUsuarioSenha} onChange={(e) => setNovoUsuarioSenha(e.target.value)} placeholder="••••••••" className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Função / Perfil de Acesso</label>
                <select value={novoUsuarioRole} onChange={(e) => setNovoUsuarioRole(e.target.value as any)} className="w-full px-3 py-2 bg-[#14141a] border border-[#262633] rounded-lg text-slate-200 text-sm">
                  <option value="recrutador">Recrutador (Acesso restrito a Dashboard, Vagas e Candidatos)</option>
                  <option value="admin">Administrador (Acesso total)</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalUsuarioAberto(false)} className="px-4 py-2 bg-[#1a1a22] text-slate-300 rounded-lg text-sm hover:bg-[#242430]">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-white text-black font-medium rounded-lg text-sm hover:bg-slate-200">Salvar Usuário</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}