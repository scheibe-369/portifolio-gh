import type { Project } from '../types/project';

import brasildtf from '@/assets/projects/brasildtf.png';
import hotel from '@/assets/projects/hotel.png';
import maternaforte from '@/assets/projects/maternaforte.png';
import newcar from '@/assets/projects/newcar.png';
import porceli from '@/assets/projects/porceli.png';
import previa from '@/assets/projects/previa.png';

/**
 * Fonte única dos projetos do portfólio.
 * A ordem aqui é a ordem exibida na grid da landing.
 */
export const projects: Project[] = [
  {
    slug: 'brasildtf',
    name: 'BrasilDTF',
    client: 'BrasilDTF',
    category: 'SaaS',
    year: 2025,
    tagline:
      'SaaS de edição de imagem para o mercado DTF: halftone, remoção de fundo e geração por IA, via assinatura.',
    summary:
      'Plataforma self-service onde o cliente trata imagens para impressão DTF: aplica halftone, remove fundo e gera novas artes por IA, pagando por assinatura recorrente.',
    problem:
      'A impressão DTF (Direct to Film) depende de imagens bem tratadas: halftone calibrado, fundos removidos com precisão e artes novas sob demanda. Fazer isso manualmente, arquivo por arquivo, travava a operação dos clientes e gerava retrabalho constante.',
    solution:
      'Construímos um SaaS web em que o próprio cliente faz upload, aplica halftone, remove o fundo e gera imagens por IA em segundos. O acesso é por assinatura via Stripe, com limites e controle de uso por plano.',
    features: [
      { label: 'Halftone configurável para impressão DTF', icon: 'solar:pallete-2-bold-duotone' },
      { label: 'Remoção de fundo automática', icon: 'solar:scissors-square-bold-duotone' },
      { label: 'Geração de imagens por IA', icon: 'solar:magic-stick-3-bold-duotone' },
      { label: 'Assinaturas recorrentes via Stripe', icon: 'solar:card-bold-duotone' },
      { label: 'Controle de uso e limites por plano', icon: 'solar:tuning-square-bold-duotone' },
      { label: 'Histórico e galeria de processamentos do usuário', icon: 'solar:gallery-bold-duotone' },
    ],
    stack: [
      'Stripe (assinaturas)',
      'Processamento de imagem',
      'IA generativa',
      'Autenticação de usuários',
      'Web app',
    ],
    accent: '#F2B705',
    cover: brasildtf,
    coverAlt: 'Logo da BrasilDTF',
    plate: 'light',
    plateBg: '#ffffff',
    metaDescription:
      'BrasilDTF: SaaS de edição de imagem para o mercado DTF com halftone, remoção de fundo e geração por IA, sob assinatura via Stripe. Case study da GH.',
  },
  {
    slug: 'porceli',
    name: 'Porceli Co.',
    client: 'Porceli Co.',
    category: 'CRM',
    year: 2025,
    tagline:
      'CRM multilogin para agência de marketing: prospecção, pipeline, agente de IA, financeiro e contratos.',
    summary:
      'Plataforma de gestão completa para agência: pipeline e kanban, agente de IA com métricas avançadas, prospecção ativa, financeiro, gestão de atividades e de contratos, integrada a Asaas e WhatsApp.',
    problem:
      'A agência operava com ferramentas desconectadas para prospecção, vendas, financeiro e contratos. Sem uma visão única, faltavam métricas confiáveis, cobranças escapavam e cada equipe trabalhava em silo.',
    solution:
      'Construímos um CRM multilogin sob medida que une prospecção, pipeline/kanban de vendas, gestão de atividades e de contratos, financeiro integrado ao Asaas e um agente de IA que apoia o atendimento e gera métricas avançadas, tudo conectado ao WhatsApp.',
    features: [
      { label: 'Multilogin com papéis e permissões', icon: 'solar:shield-user-bold-duotone' },
      { label: 'Pipeline e kanban de vendas', icon: 'solar:widget-5-bold-duotone' },
      { label: 'Sistema de prospecção ativa', icon: 'solar:users-group-two-rounded-bold-duotone' },
      { label: 'Agente de IA com métricas avançadas', icon: 'solar:cpu-bolt-bold-duotone' },
      { label: 'Financeiro integrado ao Asaas', icon: 'solar:wallet-money-bold-duotone' },
      { label: 'Gestão de atividades e de contratos', icon: 'solar:document-text-bold-duotone' },
      { label: 'Integração com WhatsApp', icon: 'solar:plug-circle-bold-duotone' },
    ],
    stack: [
      'CRM multi-tenant',
      'Asaas API',
      'WhatsApp API',
      'Agente de IA',
      'Dashboard de métricas',
      'Gestão de contratos',
    ],
    accent: '#8B73FF',
    cover: porceli,
    coverAlt: 'Logo da Porceli Co.',
    plate: 'transparent',
    metaDescription:
      'Porceli Co.: CRM multilogin para agência de marketing com prospecção, pipeline, agente de IA, financeiro (Asaas) e contratos. Case study da GH.',
  },
  {
    slug: 'manhattan-hotel',
    name: 'Manhattan Hotel',
    client: 'Manhattan Hotel',
    category: 'CRM',
    year: 2025,
    tagline:
      'CRM hoteleiro com pipeline, financeiro e um agente de IA que atende leads no Instagram e WhatsApp.',
    summary:
      'Sistema de gestão comercial para hotelaria: kanban de reservas, pipeline de vendas, financeiro e um agente de IA que conversa com hóspedes nas redes e consulta a disponibilidade de quartos em tempo real.',
    problem:
      'A operação comercial vivia espalhada: mensagens no Instagram e WhatsApp sem registro, reservas em planilhas e nenhuma visão de funil ou financeiro. Leads esfriavam pela demora na resposta e a equipe não sabia a real disponibilidade de quartos na hora de fechar.',
    solution:
      'Centralizamos tudo em um CRM com kanban e pipeline, módulo financeiro e um agente de IA integrado ao Instagram e ao WhatsApp, que atende e qualifica o lead e consulta, via API, o sistema de gestão de quartos e suítes para responder disponibilidade e fechar reservas.',
    features: [
      { label: 'Kanban de reservas e atendimento', icon: 'solar:widget-5-bold-duotone' },
      { label: 'Pipeline de vendas por etapas', icon: 'solar:checklist-minimalistic-bold-duotone' },
      { label: 'Módulo financeiro', icon: 'solar:wallet-money-bold-duotone' },
      { label: 'Agente de IA no Instagram e WhatsApp', icon: 'solar:chat-round-bold-duotone' },
      { label: 'Integração via API com a gestão de quartos/suítes', icon: 'solar:plug-circle-bold-duotone' },
      { label: 'Consulta de disponibilidade em tempo real', icon: 'solar:calendar-bold-duotone' },
    ],
    stack: [
      'Agente de IA',
      'WhatsApp API',
      'Instagram API',
      'Integração com PMS (gestão de quartos)',
      'CRM / Pipeline',
      'Módulo financeiro',
    ],
    accent: '#7E9CD8',
    cover: hotel,
    coverAlt: 'Logo do Manhattan Hotel',
    plate: 'dark',
    plateBg: '#020028',
    metaDescription:
      'Manhattan Hotel: CRM hoteleiro com kanban, pipeline, financeiro e agente de IA no Instagram e WhatsApp integrado à gestão de quartos. Case study da GH.',
  },
  {
    slug: 'newcar',
    name: 'NewCar',
    client: 'NewCar Automóveis',
    category: 'Agente de IA',
    year: 2025,
    tagline:
      'Agente de IA que atende, qualifica e distribui leads de uma revenda de carros, direto no WhatsApp.',
    summary:
      'Atendente virtual no WhatsApp que conversa com o interessado, consulta o estoque real de veículos, envia fotos, entende áudios e só repassa para o vendedor os leads realmente qualificados.',
    problem:
      'A revenda recebia um volume alto de contatos no WhatsApp, a maioria desqualificada. Vendedores gastavam tempo respondendo curiosos e procurando fotos no estoque, enquanto os bons leads esperavam.',
    solution:
      'Criamos um agente de IA que atende 24/7 no WhatsApp: entende texto e áudio, consulta o banco de dados de veículos para saber o que há em estoque, envia fotos do carro certo, qualifica o interesse e descarta quem não é lead, repassando ao vendedor humano apenas as oportunidades quentes.',
    features: [
      { label: 'Atendimento 24/7 no WhatsApp', icon: 'solar:chat-round-bold-duotone' },
      { label: 'Consulta ao banco de dados de veículos em estoque', icon: 'solar:database-bold-duotone' },
      { label: 'Envio automático de fotos dos carros', icon: 'solar:gallery-bold-duotone' },
      { label: 'Transcrição e entendimento de áudios', icon: 'solar:soundwave-bold-duotone' },
      { label: 'Qualificação e descarte automático de leads', icon: 'solar:filter-bold-duotone' },
      { label: 'Repasse de leads quentes para o vendedor', icon: 'solar:user-check-rounded-bold-duotone' },
    ],
    stack: [
      'Agente de IA (LLM)',
      'WhatsApp API',
      'Transcrição de áudio (STT)',
      'Banco de dados de estoque',
      'Qualificação de leads',
    ],
    accent: '#E5362F',
    cover: newcar,
    coverAlt: 'Logo da NewCar Automóveis',
    plate: 'dark',
    plateBg: '#00192a',
    metaDescription:
      'NewCar: agente de IA no WhatsApp que atende, qualifica e repassa leads de revenda de carros, consultando estoque, enviando fotos e entendendo áudios. Case study da GH.',
  },
  {
    slug: 'maternaforte',
    name: 'MaternaForte',
    client: 'MaternaForte',
    category: 'Plataforma Web',
    year: 2025,
    tagline:
      'Site e área de membros multiprofissional para o programa MaternaForte.',
    summary:
      'Plataforma de conteúdo e acompanhamento para o produto MaternaForte, com login segmentado por tipo de profissional, aulas em vídeo e pagamentos integrados.',
    problem:
      'O MaternaForte reúne médicos, personal trainers, psicólogos e alunas no mesmo programa, e cada perfil precisa ver coisas diferentes. Era preciso um ambiente único que vendesse o produto, liberasse acesso após o pagamento e organizasse o conteúdo por tipo de profissional.',
    solution:
      'Entregamos o site de venda e uma área de membros com multilogin por papel (médico, personal, psicólogo, aluna), aulas em vídeo organizadas por trilha e liberação de acesso integrada ao gateway de pagamento.',
    features: [
      { label: 'Site de apresentação e venda', icon: 'solar:monitor-bold-duotone' },
      { label: 'Área de membros com aulas em vídeo', icon: 'solar:play-circle-bold-duotone' },
      { label: 'Multilogin por papel (médico, personal, psicólogo, aluna)', icon: 'solar:users-group-rounded-bold-duotone' },
      { label: 'Controle de acesso e conteúdo por perfil', icon: 'solar:lock-keyhole-bold-duotone' },
      { label: 'Integração com gateway de pagamento', icon: 'solar:card-bold-duotone' },
      { label: 'Liberação automática de acesso após a compra', icon: 'solar:shield-check-bold-duotone' },
    ],
    stack: [
      'Autenticação multi-perfil',
      'Área de membros',
      'Streaming de aulas em vídeo',
      'Gateway de pagamento',
      'Web app',
    ],
    accent: '#C96A41',
    cover: maternaforte,
    coverAlt: 'Logo do MaternaForte',
    plate: 'light',
    plateBg: '#fdf4ef',
    metaDescription:
      'MaternaForte: site e área de membros com multilogin (médicos, personais, psicólogos, alunas), aulas em vídeo e pagamento integrado. Case study da GH.',
  },
  {
    slug: 'previa',
    name: 'Previa',
    client: 'Previa',
    category: 'Automação / Cobrança',
    year: 2025,
    tagline:
      'Cobrança automatizada: boletos + um agente de IA que cobra cada cliente antes do vencimento.',
    summary:
      'Sistema que gera boletos a partir da base de clientes e, dois dias antes do vencimento, dispara um agente de IA que cobra cada um pela API oficial, com painel, repasse humano e relatórios automáticos.',
    problem:
      'A régua de cobrança era manual e reativa: boletos gerados na mão, lembretes inconsistentes e inadimplência alta porque ninguém avisava o cliente antes do vencimento. Quando havia um problema, não existia um caminho claro para um atendente assumir.',
    solution:
      'Automatizamos toda a régua: o sistema gera os boletos a partir da base e, dois dias antes do vencimento, um agente de IA cobra cada cliente pela API oficial de mensagens. Casos com problema são repassados a atendentes humanos, e o painel emite relatórios automáticos do que foi cobrado e recebido.',
    features: [
      { label: 'Geração de boletos a partir da base de clientes', icon: 'solar:bill-list-bold-duotone' },
      { label: 'Régua de cobrança automática (2 dias antes do vencimento)', icon: 'solar:calendar-mark-bold-duotone' },
      { label: 'Agente de IA cobrando via API oficial', icon: 'solar:chat-round-money-bold-duotone' },
      { label: 'Painel de visualização das cobranças', icon: 'solar:chart-2-bold-duotone' },
      { label: 'Repasse para atendentes humanos em casos de problema', icon: 'solar:user-check-rounded-bold-duotone' },
      { label: 'Relatórios automáticos de cobrança', icon: 'solar:document-text-bold-duotone' },
    ],
    stack: [
      'Agente de IA',
      'API oficial de mensagens (WhatsApp)',
      'Geração de boletos',
      'Painel / dashboard',
      'Relatórios automáticos',
    ],
    accent: '#D11F36',
    cover: previa,
    coverAlt: 'Logo da Previa',
    plate: 'light',
    plateBg: '#ffffff',
    metaDescription:
      'Previa: sistema de cobrança que gera boletos e usa um agente de IA para cobrar clientes antes do vencimento via API oficial, com painel e relatórios. Case study da GH.',
  },
];
