import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, CheckCircle2, Crown, Gauge, Headphones, LineChart, Megaphone, MousePointerClick, Rocket, ShieldCheck, Target, TrendingUp, Users, Zap } from 'lucide-react';

const WHATSAPP_NUMBER = '5511978270929';
const LOGO_URL = 'https://i.ibb.co/LX3DkQ9b/logo-g2-convertix.png';
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, quero falar com a G2 Convertix e receber uma estratégia para escalar meus resultados.')}`;

function Badge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-lime-300 shadow-[0_0_30px_rgba(132,255,0,0.12)]">
      <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_16px_rgba(132,255,0,0.9)]" />
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <div className={`mx-auto max-w-3xl ${align === 'center' ? 'text-center' : ''}`}>
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-lime-400">{eyebrow}</p>
      <h2 className="text-3xl font-black uppercase leading-tight text-white md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-base leading-8 text-zinc-300 md:text-lg">{subtitle}</p>}
    </div>
  );
}

function GlowCard({ children, className = '' }) {
  return (
    <div className={`rounded-[2rem] border border-lime-400/20 bg-zinc-950/70 p-6 shadow-[0_0_50px_rgba(132,255,0,0.07)] backdrop-blur-xl ${className}`}>
      {children}
    </div>
  );
}

function Logo({ className = 'h-14 w-auto' }) {
  return (
    <img
      src={LOGO_URL}
      alt="Logo G2 Convertix"
      className={`${className} object-contain drop-shadow-[0_0_24px_rgba(132,255,0,0.35)]`}
    />
  );
}

const process = [
  ['01', 'Diagnóstico', 'Análise do negócio, mercado, público e concorrência para encontrar as melhores oportunidades.', Target],
  ['02', 'Estratégia', 'Plano personalizado com objetivos claros, metas alinhadas e posicionamento de alta conversão.', MousePointerClick],
  ['03', 'Execução', 'Campanhas de alta performance em Meta Ads, Instagram Ads e Google Ads.', Rocket],
  ['04', 'Otimização', 'Leitura de dados, testes constantes e melhoria contínua para reduzir custo e aumentar resultado.', Gauge],
  ['05', 'Escala', 'O que funciona é potencializado para gerar crescimento previsível e sustentável.', Crown],
];

const services = [
  ['Meta Ads e Instagram Ads', 'Campanhas estratégicas para atrair atenção qualificada e gerar conversões.', Megaphone],
  ['Google Ads', 'Captação de clientes prontos para comprar com anúncios de alta intenção.', Target],
  ['Funis de Conversão', 'Estruturas que guiam o lead até a decisão de compra.', BarChart3],
  ['Remarketing', 'Reconexão com quem já demonstrou interesse na sua marca.', Zap],
  ['Criação da Persona', 'Segmentação inteligente para atingir as pessoas certas.', Users],
  ['Relatórios Estratégicos', 'Análises claras para decisões inteligentes e precisas.', LineChart],
  ['Copy para Anúncios', 'Mensagens persuasivas que geram conexão e conversão.', MousePointerClick],
  ['Otimização Contínua', 'Testes, ajustes e melhorias semanais para maximizar performance.', TrendingUp],
];

const plans = [
  {
    name: 'Start',
    label: 'Impulso Digital',
    price: 'R$ 1.497',
    description: 'Ideal para quem está começando e quer gerar as primeiras oportunidades.',
    features: ['Estratégia inicial', 'Gestão Meta Ads', 'Até 3 campanhas ativas', 'Monitoramento semanal', 'Relatório mensal', 'Suporte via WhatsApp'],
  },
  {
    name: 'Performance',
    label: 'Escala Inteligente',
    price: 'R$ 2.997',
    popular: true,
    description: 'Para empresas que querem aumentar vendas e escalar resultados.',
    features: ['Tudo do Pacote Start', 'Funil de vendas estratégico', 'Remarketing avançado', 'Meta Ads + Google Ads', 'Otimizações semanais', 'Relatórios avançados', 'Reunião estratégica mensal'],
  },
  {
    name: 'Premium',
    label: 'Dominância Digital',
    price: 'R$ 4.997',
    description: 'Para negócios que desejam crescimento acelerado e máxima performance.',
    features: ['Tudo do Pacote Performance', 'Estratégia completa de aquisição', 'Copywriting para anúncios', 'Funis avançados', 'Otimização diária', 'Reuniões quinzenais', 'Dashboard em tempo real', 'Suporte prioritário', 'Consultoria estratégica'],
  },
];

export default function G2ConvertixLandingPage() {
  const [mouse, setMouse] = useState({ x: 50, y: 20 });

  useEffect(() => {
    const onMove = (e) => {
      setMouse({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white selection:bg-lime-400 selection:text-black">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-80" style={{ background: `radial-gradient(circle at ${mouse.x}% ${mouse.y}%, rgba(132,255,0,0.16), transparent 26%), radial-gradient(circle at 70% 10%, rgba(132,255,0,0.10), transparent 28%), #020302` }} />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(132,255,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(132,255,0,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-4">
          <Logo className="h-16 w-auto" />
          <div>
            <p className="text-lg font-black uppercase tracking-widest">G2 Convertix</p>
            <p className="text-xs uppercase tracking-[0.28em] text-lime-400">Estratégia • Conversão • Resultados</p>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-zinc-300 md:flex">
          <a href="#processo" className="hover:text-lime-300">Processo</a>
          <a href="#servicos" className="hover:text-lime-300">Gestão</a>
          <a href="#planos" className="hover:text-lime-300">Planos</a>
          <a href={whatsappUrl} className="rounded-full bg-lime-400 px-5 py-3 font-black uppercase text-black shadow-[0_0_28px_rgba(132,255,0,0.35)]">Fale conosco</a>
        </nav>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-12 md:grid-cols-[1.05fr_0.95fr] md:pt-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Badge>Gestão de tráfego premium</Badge>
          <h1 className="mt-8 text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
            Tráfego que <span className="text-lime-400 drop-shadow-[0_0_22px_rgba(132,255,0,0.45)]">conecta.</span><br />
            Estratégia que <span className="text-lime-400">converte.</span><br />
            Resultados que <span className="text-lime-400">escalam.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
            Transformamos investimento em marketing em crescimento previsível, mais clientes e lucro para o seu negócio com campanhas orientadas por dados.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href={whatsappUrl} className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-lime-400 px-7 py-5 text-base font-black uppercase text-black shadow-[0_0_40px_rgba(132,255,0,0.35)] transition hover:scale-[1.02]">
              Fale conosco <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <a href="#planos" className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-7 py-5 text-base font-bold uppercase text-white hover:border-lime-400/50 hover:bg-lime-400/10">Ver planos</a>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {['Meta Ads', 'Google Ads', 'Funis de Venda'].map((item) => (
              <div key={item} className="rounded-2xl border border-lime-400/20 bg-white/[0.03] p-4 text-sm font-bold text-zinc-200">✓ {item}</div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
          <div className="absolute inset-0 rounded-full bg-lime-400/20 blur-3xl" />
          <GlowCard className="relative overflow-hidden p-8">
            <div className="absolute right-[-90px] top-[-90px] h-72 w-72 rounded-full border border-lime-400/20" />
            <div className="absolute right-[-35px] top-[-35px] h-44 w-44 rounded-full border border-lime-400/40" />
            <div className="relative grid min-h-[520px] place-items-center rounded-[1.6rem] border border-lime-400/20 bg-[radial-gradient(circle_at_center,rgba(132,255,0,0.12),transparent_55%)]">
              <Rocket className="h-36 w-36 rotate-45 text-lime-400 drop-shadow-[0_0_40px_rgba(132,255,0,0.7)]" />
              <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-lime-400/25 bg-black/70 p-6 backdrop-blur-xl">
                <p className="text-sm font-black uppercase tracking-[0.24em] text-lime-400">Dashboard de performance</p>
                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div><p className="text-2xl font-black"></p><p className="text-xs text-zinc-400"></p></div>
                  <div><p className="text-2xl font-black">2.356</p><p className="text-xs text-zinc-400">Conversões</p></div>
                  <div><p className="text-2xl font-black"></p><p className="text-xs text-zinc-400">.</p></div>
                </div>
              </div>
            </div>
          </GlowCard>
        </motion.div>
      </section>

      <section className="relative z-10 border-y border-lime-400/10 bg-white/[0.02] px-6 py-8">
        <div className="mx-auto grid max-w-7xl gap-5 text-center md:grid-cols-4">
          {['Estratégias personalizadas', 'Foco em resultados', 'Transparência total', 'Time especializado'].map((item) => (
            <p key={item} className="text-sm font-black uppercase tracking-[0.2em] text-zinc-300"><span className="text-lime-400">●</span> {item}</p>
          ))}
        </div>
      </section>

      <section id="processo" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="Método testado" title="Nosso processo para transformar dados em vendas" subtitle="Cada etapa foi criada para gerar clareza, execução de alta performance e crescimento contínuo." align="center" />
        <div className="mt-14 grid gap-5 md:grid-cols-5">
          {process.map(([num, title, text, Icon]) => (
            <GlowCard key={title} className="relative overflow-hidden">
              <p className="text-4xl font-black text-lime-400">{num}</p>
              <Icon className="mt-6 h-10 w-10 text-lime-400" />
              <h3 className="mt-6 text-xl font-black uppercase">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-zinc-400">{text}</p>
            </GlowCard>
          ))}
        </div>
      </section>

      <section id="servicos" className="relative z-10 bg-zinc-950/60 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <SectionTitle eyebrow="Gestão completa" title="Tudo que sua empresa precisa para vender mais no digital" subtitle="Cuidamos de todas as etapas: tráfego, estratégia, funis, anúncios, relatórios e otimização contínua." />
            <GlowCard>
              <div className="flex items-start gap-4">
                <ShieldCheck className="h-12 w-12 flex-none text-lime-400" />
                <div>
                  <h3 className="text-2xl font-black uppercase">Gestão inteligente, foco em resultados.</h3>
                  <p className="mt-3 text-zinc-300">Cada ação é pensada para gerar o máximo retorno sobre o investimento.</p>
                </div>
              </div>
            </GlowCard>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([title, text, Icon]) => (
              <GlowCard key={title}>
                <Icon className="h-9 w-9 text-lime-400" />
                <h3 className="mt-5 text-lg font-black uppercase">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{text}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="Nossos pacotes" title="Escolha o plano ideal para escalar seu negócio" subtitle="Todos os planos incluem planejamento estratégico, gestão de campanhas, otimizações contínuas, relatórios de desempenho e suporte humanizado." align="center" />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <GlowCard key={plan.name} className={`relative ${plan.popular ? 'border-lime-400/70 shadow-[0_0_80px_rgba(132,255,0,0.18)] lg:-translate-y-5' : ''}`}>
              {plan.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-lime-400 px-5 py-2 text-xs font-black uppercase tracking-widest text-black">Mais escolhido</div>}
              <p className="text-sm font-black uppercase tracking-[0.24em] text-zinc-400">Pacote</p>
              <h3 className="mt-2 text-3xl font-black uppercase text-lime-400">{plan.name}</h3>
              <p className="mt-1 text-lg font-bold uppercase text-white">{plan.label}</p>
              <p className="mt-5 min-h-[56px] text-zinc-400">{plan.description}</p>
              <div className="my-8 h-px bg-lime-400/20" />
              <p className="text-sm font-bold uppercase tracking-widest text-zinc-400">Investimento mensal</p>
              <p className="mt-2 text-5xl font-black text-white"><span className="text-2xl text-lime-400">R$</span> {plan.price.replace('R$ ', '')}</p>
              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-zinc-300"><CheckCircle2 className="h-5 w-5 flex-none text-lime-400" /> {feature}</li>
                ))}
              </ul>
              <a href={whatsappUrl} className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-lime-400 px-6 py-4 font-black uppercase text-black shadow-[0_0_32px_rgba(132,255,0,0.25)]">Quero este plano</a>
            </GlowCard>
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <GlowCard><p className="font-black uppercase text-lime-400">Verba de anúncios não inclusa</p><p className="mt-2 text-zinc-400">O investimento em mídia é separado para garantir controle total do orçamento.</p></GlowCard>
          <GlowCard><p className="font-black uppercase text-lime-400">Contrato mínimo recomendado: 3 meses</p><p className="mt-2 text-zinc-400">Período ideal para coleta de dados, otimização e escala de resultados.</p></GlowCard>
        </div>
      </section>

      <section className="relative z-10 bg-[radial-gradient(circle_at_center,rgba(132,255,0,0.12),transparent_60%)] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_0.8fr] md:items-center">
          <div>
            <SectionTitle eyebrow="Nosso compromisso" title="Não vendemos anúncios. Construímos sistemas de crescimento." subtitle="Entregamos entendimento profundo, plano estratégico, execução com excelência, acompanhamento contínuo e resultados que escalam." />
            <div className="mt-8 rounded-[2rem] border border-lime-400/30 bg-black/70 p-8">
              <p className="text-2xl font-black uppercase leading-snug">“Nosso sucesso é medido pelo <span className="text-lime-400">seu crescimento</span>. Esse é o nosso compromisso.”</p>
            </div>
          </div>
          <GlowCard className="p-8">
            <div className="space-y-6">
              {['Alcance qualificado', 'Mais conversões', 'Escalabilidade', 'Vantagem competitiva', 'Retorno sobre investimento', 'Suporte estratégico'].map((item) => (
                <div key={item} className="flex items-center gap-4 border-b border-lime-400/10 pb-5 last:border-0 last:pb-0">
                  <CheckCircle2 className="h-6 w-6 text-lime-400" />
                  <p className="font-black uppercase text-zinc-100">{item}</p>
                </div>
              ))}
            </div>
          </GlowCard>
        </div>
      </section>

      <footer className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-lime-400/30 bg-zinc-950 p-8 shadow-[0_0_100px_rgba(132,255,0,0.12)] md:p-14">
          <div className="grid gap-10 md:grid-cols-[1fr_0.7fr] md:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-lime-400">Pronto para escalar?</p>
              <h2 className="mt-5 text-4xl font-black uppercase leading-tight md:text-6xl">Vamos criar a estratégia ideal para o seu negócio.</h2>
              <p className="mt-5 text-lg text-zinc-300">Agende uma conversa estratégica gratuita e descubra como transformar atenção em faturamento.</p>
            </div>
            <div className="space-y-4">
              <a href={whatsappUrl} className="flex items-center justify-center gap-3 rounded-3xl bg-lime-400 px-8 py-6 text-center text-lg font-black uppercase text-black shadow-[0_0_45px_rgba(132,255,0,0.4)]"><Headphones className="h-6 w-6" /> Fale conosco</a>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-zinc-300">
                <p>WhatsApp: (11) 978270929</p>
                <p>Instagram: @g2convertix</p>
                <p>E-mail: contato@g2convertix.com</p>
                <p>Site: www.g2convertix.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          <Logo className="h-14 w-auto opacity-90" />
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">G2 Convertix • Estratégia • Conversão • Resultados</p>
        </div>
      </footer>
    </main>
  );
}