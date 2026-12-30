"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useTransform, type HTMLMotionProps, type Variants } from "motion/react";
import { Citrus, CupSoda, GlassWater, Minus, Plus, ShoppingBag, X, type LucideIcon } from "lucide-react";

// ⚠️ TROQUE AQUI: 55 + DDD + número. (53) 99999-9999 é só exemplo.
const WHATSAPP = "5553999999999";
const TAXA_ENTREGA = 7;
const ENDERECO = "Avenida Sete de Setembro, 1402";

type Categoria = "Artesanais" | "Combos" | "Acompanhamentos" | "Bebidas";
type Produto = { cat: Categoria; name: string; desc: string; price: number; img: string; icon?: LucideIcon };
type Linha = { id: number; p: Produto; qty: number; note: string };

const criarItem = (cat: Categoria, name: string, desc: string, price: number, img: string): Produto => ({ cat, name, desc, price, img });
const criarBebida = (name: string, price: number, icon: LucideIcon): Produto => ({ cat: "Bebidas", name, desc: "bebida", price, img: "", icon });
const PRODUTOS: Produto[] = [
  criarItem("Artesanais", "Brava da Casa", "180 g de Angus, cheddar inglês, bacon, cebola tostada e maionese defumada no brioche.", 36, "/brava-da-casa.jpg"),
  criarItem("Artesanais", "Ferro & Fumo", "180 g, provolone derretido no ferro, bacon grosso e barbecue de café.", 39, "/ferro-fumo.jpg"),
  criarItem("Artesanais", "Roça Brava", "180 g, queijo colonial, cebola na cerveja preta, rúcula e mostarda com mel.", 38, "/roca-brava.jpg"),
  criarItem("Artesanais", "Smash Casquinha", "Dois smashes de 100 g com borda crocante, cheddar, picles e molho da casa.", 32, "/smash-casquinha.jpg"),
  criarItem("Combos", "Combo Solo Brabo", "Brava da Casa, batata rústica e refri lata.", 52, "/combo-solo-brabo.jpg"),
  criarItem("Combos", "Combo Dupla de Ferro", "Dois Smash Casquinha, batata com cheddar e bacon e dois refris lata.", 89, "/combo-dupla-de-ferro.jpg"),
  criarItem("Combos", "Combo Mesa Cheia", "Quatro Brava da Casa, duas batatas rústicas, anéis de cebola e refri 2 L.", 189, "/combo-mesa-cheia.jpg"),
  criarItem("Acompanhamentos", "Batata Rústica", "Com casca, alecrim e sal grosso. Vai com maionese defumada.", 18, "/batata-rustica.jpg"),
  criarItem("Acompanhamentos", "Batata Enterrada", "Batata sumida no cheddar cremoso e farofa de bacon.", 26, "/batata-enterrada.jpg"),
  criarItem("Acompanhamentos", "Argolas Brabas", "Anéis de cebola empanados na cerveja, com barbecue de café.", 22, "/argolas-brabas.jpg"),
  criarItem("Acompanhamentos", "Queijo na Brasa", "Cubos de coalho tostados com geleia de pimenta.", 24, "/queijo-na-brasa.jpg"),
  criarBebida("Coca-Cola Lata 350ml", 7, CupSoda),
  criarBebida("Coca-Cola Zero Lata 350ml", 7, CupSoda),
  criarBebida("Guaraná Antarctica Lata 350ml", 6.5, CupSoda),
  criarBebida("Pepsi Lata 350ml", 6.5, CupSoda),
  criarBebida("Sprite Lata 350ml", 6.5, CupSoda),
  criarBebida("Suco Natural de Laranja 400ml", 12, Citrus),
  criarBebida("Água Mineral sem Gás 500ml", 5, GlassWater),
  criarBebida("Água Mineral com Gás 500ml", 5.5, GlassWater),
];

const moedaBRL = (valor: number) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const normalizar = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const surgir: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } },
};
const escalonar: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };
const revelar = { variants: escalonar, initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.3 } } as const;

const fonteExibicao = "font-[family-name:var(--font-anton)] font-normal";
const selo = "text-xs font-extrabold uppercase tracking-widest";
const campo = "min-h-12 w-full rounded-full border border-[#3D0B14]/15 bg-[#FAF5EE] px-5 text-base text-[#23090E]";
const conteiner = "mx-auto max-w-7xl px-5 sm:px-8";
const tituloSecao = `${fonteExibicao} text-4xl uppercase leading-[1.1] tracking-tight md:text-6xl`;

function Botao({ className = "", ...props }: HTMLMotionProps<"button">) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold transition-[background-color,box-shadow] hover:shadow-[0_8px_20px_-8px_rgb(61_11_20/.1)] ${className}`}
      {...props}
    />
  );
}

function Fumaca() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reduce) return;
    let frame = 0, visible = true, w = 0, h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const parts = Array.from({ length: 52 }, (_, i) => ({ smoke: i < 16, t: Math.random(), x: Math.random(), s: Math.random() }));
    const draw = () => {
      frame = requestAnimationFrame(draw);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.t += p.smoke ? 0.0016 : 0.003 + p.s * 0.002;
        if (p.t > 1) { p.t = 0; p.x = Math.random(); }
        const fade = Math.sin(Math.PI * p.t);
        const x = w * (0.2 + p.x * 0.6) + Math.sin(p.t * 7 + p.s * 6) * 26;
        const y = h * (0.92 - p.t * 0.85);
        const r = p.smoke ? 30 + p.t * 80 + p.s * 30 : 1 + p.s * 2;
        if (p.smoke) {
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, `rgba(250,245,238,${0.11 * fade})`);
          g.addColorStop(1, "rgba(250,245,238,0)");
          ctx.fillStyle = g;
        } else ctx.fillStyle = `rgba(242,232,218,${fade})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    window.addEventListener("resize", resize);
    resize(); draw();
    return () => { cancelAnimationFrame(frame); io.disconnect(); window.removeEventListener("resize", resize); };
  }, [reduce]);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-[1] size-full" />;
}

// Aparece enquanto /hero-burger.png não existir
function HamburguerAlternativo() {
  const layers = ["h-20 rounded-t-full rounded-b-3xl bg-[#D49B2A]", "h-5 rounded-[45%] bg-[#B8821E]", "h-5 rounded-2xl bg-[#3D0B14]", "h-6 rounded-b-[40%] bg-[#F2E8DA]", "h-10 rounded-full bg-[#28060C]", "h-12 rounded-t-2xl rounded-b-[3rem] bg-[#D49B2A]"];
  return <div aria-hidden className="w-full space-y-2 px-6">{layers.map((c) => <div key={c} className={`shadow-[inset_0_-10px_12px_rgb(40_6_12/.15)] ${c}`} />)}</div>;
}

function CabecalhoHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.18]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-2, reduce ? -2 : 7]);
  const burgerY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140]);

  return (
    <section ref={ref} id="inicio" className="overflow-hidden bg-[#3D0B14] text-center text-[#FAF5EE]">
      <motion.div variants={escalonar} initial="hidden" animate="show" className={`${conteiner} py-14 md:py-20`}>
        <motion.h1 variants={surgir} className={`${fonteExibicao} relative z-10 text-5xl uppercase leading-[1.05] tracking-tight sm:text-7xl`}>Ferro quente,<br />carne brava.</motion.h1>
        <div className="relative my-4 grid h-[440px] place-items-center md:h-[580px]">
          <motion.div aria-hidden style={{ y: textY }} className={`${fonteExibicao} absolute inset-0 flex select-none flex-col justify-center text-[42vw] leading-[.9] tracking-tight text-[#F2E8DA] md:text-[min(30vw,310px)]`}>
            {[0, 1].map((i) => <span key={i}>BRAVA</span>)}
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle,rgb(242_232_218/.12),rgb(61_11_20/.2)_28%,transparent_56%)]" />
          <Fumaca />
          <div aria-hidden className="absolute bottom-3 z-[1] h-11 w-3/5 max-w-sm rounded-full bg-[#28060C]/55 blur-2xl" />
          <motion.div style={{ scale, rotate, y: burgerY }} className="relative z-[2] w-[min(88vw,540px)]">
            <motion.div animate={reduce ? undefined : { y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="drop-shadow-[0_32px_28px_rgb(40_6_12/.15)]">
              {!loaded && <HamburguerAlternativo />}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-burger.png"
                alt="Hambúrguer artesanal da Brava Burger, desmontado em camadas"
                ref={(el) => { if (el?.complete && el.naturalWidth) setLoaded(true); }}
                onLoad={() => setLoaded(true)}
                className={loaded ? "mx-auto max-h-[420px] w-full object-contain md:max-h-[540px]" : "sr-only opacity-0"}
              />
            </motion.div>
          </motion.div>
        </div>
        <motion.div variants={surgir} className="flex flex-col items-center justify-between gap-4 border-t border-[#D49B2A]/25 pt-6 text-sm font-extrabold md:flex-row">
          <span className={selo}>Angus moído todo dia</span>
          <motion.a whileTap={{ scale: 0.96 }} href="#cardapio" className="order-first flex min-h-14 w-full items-center justify-center rounded-full bg-[#D49B2A] px-8 text-base text-[#28060C] transition-colors hover:bg-[#B8821E] hover:shadow-[0_8px_20px_-8px_rgb(61_11_20/.1)] md:order-none md:w-auto">Montar meu pedido</motion.a>
          <span className={selo}>Ter a dom, 18h30 às 23h30</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default function Pagina() {
  const [cat, setCat] = useState<"Todos" | Categoria>("Todos");
  const [query, setQuery] = useState("");
  const [bag, setBag] = useState<Linha[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ mode: "Entrega", name: "", address: "", pay: "Pix", change: "" });
  const [error, setError] = useState("");
  const nextId = useRef(1);
  const closeRef = useRef<HTMLButtonElement>(null);

  const count = bag.reduce((s, l) => s + l.qty, 0);
  const subtotal = bag.reduce((s, l) => s + l.qty * l.p.price, 0);
  const delivery = form.mode === "Entrega";
  const fee = delivery ? TAXA_ENTREGA : 0;
  const total = subtotal + fee;
  const cash = form.pay === "Dinheiro" && form.change.trim() !== "";
  const change = Number(form.change.replace(/[^\d,.]/g, "").replace(",", "."));
  const shown = PRODUTOS.filter((p) => (cat === "Todos" || p.cat === cat) && normalizar(`${p.name} ${p.desc}`).includes(normalizar(query.trim())));

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; previous?.focus(); };
  }, [open]);

  const add = (p: Produto) => setBag((b) =>
    b.some((l) => l.p === p && !l.note)
      ? b.map((l) => (l.p === p && !l.note ? { ...l, qty: l.qty + 1 } : l))
      : [...b, { id: nextId.current++, p, qty: 1, note: "" }]);
  const update = (id: number, patch: Partial<Linha>) => setBag((b) => b.map((l) => (l.id === id ? { ...l, ...patch } : l)).filter((l) => l.qty > 0));
  const set = (key: keyof typeof form, value: string) => { setForm((f) => ({ ...f, [key]: value })); setError(""); };

  const message = [
    "*Pedido Brava Burger*",
    ...bag.map((l) => `${l.qty}x ${l.p.name} (${moedaBRL(l.qty * l.p.price)})${l.note ? `\n  Obs.: ${l.note}` : ""}`),
    "",
    delivery ? `Entrega: ${form.address}` : "Retirada no balcão",
    `Nome: ${form.name}`,
    `Pagamento: ${form.pay}${cash ? ` (troco para ${moedaBRL(change)})` : ""}`,
    `Subtotal: ${moedaBRL(subtotal)}`,
    `Taxa: ${moedaBRL(fee)}`,
    `*Total: ${moedaBRL(total)}*`,
  ].join("\n");

  const validate = () => {
    if (!bag.length) return "Adicione pelo menos um item.";
    if (!form.name.trim()) return "Informe seu nome.";
    if (delivery && !form.address.trim()) return "Informe o endereço de entrega.";
    if (cash && !(change >= total)) return `O troco precisa ser igual ou maior que ${moedaBRL(total)}.`;
    return "";
  };

  const nav: ReactNode = [["#cardapio", "Cardápio"], ["#onde", "Onde estamos"]].map(([href, label]) => (
    <a key={href} href={href} className="flex min-h-11 items-center text-[#F2E8DA] transition-colors hover:text-[#D49B2A]">{label}</a>
  ));

  return (
    <MotionConfig reducedMotion="user">
      <style>{`html{scroll-behavior:smooth}section,footer{scroll-margin-top:76px}:focus-visible{outline:2px solid #23090E;outline-offset:3px}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`}</style>
      <div inert={open} className="bg-[#FAF5EE] text-[#23090E]">
        <header className="sticky top-0 z-20 border-b border-[#D49B2A]/25 backdrop-blur-md bg-[#3D0B14]/95 text-[#FAF5EE]">
          <div className={`${conteiner} flex min-h-[76px] items-center justify-between`}>
            <a href="#inicio" className="flex min-h-11 items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-navbar.png" alt="Brava Burger" className="h-9 md:h-11 w-auto object-contain mix-blend-lighten" />
            </a>
            <nav className="hidden gap-9 text-sm font-semibold md:flex">{nav}</nav>
            <Botao onClick={() => setOpen(true)} className="bg-[#D49B2A] text-[#28060C] transition-colors hover:bg-[#B8821E]">Pedir agora</Botao>
          </div>
          <nav className="flex justify-center gap-7 text-sm font-semibold md:hidden">{nav}</nav>
        </header>

        <main>
          <CabecalhoHero />

          <section id="cardapio" className="bg-[#F2E8DA] py-24 md:py-36">
            <div className={conteiner}>
              <motion.div {...revelar}>
                <motion.h2 variants={surgir} className={tituloSecao}>O que sai do ferro</motion.h2>
                <motion.p variants={surgir} className="mt-4 max-w-[46ch] text-lg text-[#5C3A40]">Carne moída no dia, brioche na manteiga e molho feito aqui.</motion.p>
                <motion.div variants={surgir} className="mb-8 mt-10 flex flex-wrap justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {(["Todos", "Artesanais", "Combos", "Acompanhamentos", "Bebidas"] as const).map((c) => (
                      <Botao key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`border ${cat === c ? "border-[#3D0B14] bg-[#3D0B14] text-[#FAF5EE]" : "border-[#3D0B14]/15 bg-[#FAF5EE] text-[#23090E] hover:border-[#D49B2A]/25"}`}>{c}</Botao>
                    ))}
                  </div>
                  <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar: bacon, batata…" aria-label="Buscar no cardápio" className={`${campo} max-w-sm`} />
                </motion.div>
              </motion.div>

              <div className="grid gap-6 md:grid-cols-3">
                {shown.filter((p) => !p.icon).map((p, i) => {
                  const combo = p.cat === "Combos";
                  return (
                    <motion.article key={p.name} variants={surgir} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ delay: (i % 3) * 0.12 }} className="h-full">
                      <div className={`group flex h-full flex-col overflow-hidden rounded-3xl border shadow-[0_12px_28px_-18px_rgb(61_11_20/.1)] transition duration-300 hover:-translate-y-1.5 hover:border-[#D49B2A]/25 hover:shadow-[0_20px_32px_-20px_rgb(61_11_20/.1)] ${combo ? "border-[#D49B2A]/25 bg-[#28060C] text-[#FAF5EE]" : "border-[#3D0B14]/15 bg-[#FAF5EE]"}`}>
                        <div className="relative h-56 overflow-hidden bg-[#28060C]">
                          <span className="absolute left-3 top-3 z-10 rounded-full bg-[#D49B2A] px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#28060C]">{p.cat === "Artesanais" ? "Artesanal" : p.cat === "Combos" ? "Combo" : "Porção"}</span>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.img} alt={p.name} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                        </div>
                        <div className="flex flex-1 flex-col gap-2 p-5">
                          <h3 className={`${fonteExibicao} text-2xl uppercase leading-tight tracking-tight`}>{p.name}</h3>
                          <p className={`flex-1 text-sm leading-6 ${combo ? "text-[#F2E8DA]" : "text-[#5C3A40]"}`}>{p.desc}</p>
                          <div className="flex items-center justify-between gap-3">
                            <span className={`${fonteExibicao} whitespace-nowrap text-2xl text-[#D49B2A]`}>{moedaBRL(p.price)}</span>
                            <Botao onClick={() => add(p)} aria-label={`Adicionar ${p.name} à sacola`} className={combo ? "bg-[#D49B2A] text-[#28060C] transition-colors hover:bg-[#B8821E]" : "bg-[#3D0B14] text-[#FAF5EE] transition-colors hover:bg-[#28060C]"}><Plus size={16} />Adicionar à sacola</Botao>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
              {shown.some((p) => p.icon) && (
                <motion.div {...revelar} viewport={{ once: true }} className={cat === "Bebidas" ? "" : "mt-14"}>
                  <motion.h3 variants={surgir} className={`${fonteExibicao} mb-5 text-3xl uppercase tracking-tight`}>Bebidas</motion.h3>
                  <ul className="grid gap-3 md:grid-cols-2">
                    {shown.map((p) => p.icon && (
                      <motion.li key={p.name} variants={surgir} className="flex items-center gap-3 rounded-full border border-[#3D0B14]/15 bg-[#FAF5EE] p-2 transition-colors hover:border-[#D49B2A]/25">
                        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#D49B2A] text-[#28060C]"><p.icon size={20} strokeWidth={1.75} aria-hidden /></span>
                        <span className="min-w-0 flex-1 text-sm font-bold leading-5">{p.name}</span>
                        <span className={`${fonteExibicao} whitespace-nowrap text-xl text-[#D49B2A]`}>{moedaBRL(p.price)}</span>
                        <Botao onClick={() => add(p)} aria-label={`Adicionar ${p.name} à sacola`} className="size-11 shrink-0 bg-[#3D0B14] !px-0 text-[#D49B2A] transition-colors hover:bg-[#28060C]"><Plus size={18} /></Botao>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
              {!shown.length && <p role="status">Nada com esse nome nesta categoria. Tente “bacon” ou toque em Todos.</p>}
            </div>
          </section>

        </main>

        <footer id="onde" className="relative overflow-hidden bg-[#28060C] pb-16 pt-20 text-sm leading-7 text-[#F2E8DA]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-brava.png" alt="" aria-hidden="true" className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] md:w-[480px] opacity-[0.08] mix-blend-lighten object-contain" />
          <div className={`${conteiner} relative z-10 grid gap-10 md:grid-cols-3`}>
            <div className="space-y-3">
              <strong className={`${fonteExibicao} block text-xl font-bold tracking-wider text-[#D49B2A]`}>BRAVA BURGER</strong>
              <p>Ferro quente, carne brava.</p>
            </div>
            <p><strong className="block text-[#F2E8DA]">Balcão e entrega</strong>{ENDERECO} <br />Entrega local {moedaBRL(TAXA_ENTREGA)} ou retirada</p>
            <p><strong className="block text-[#F2E8DA]">Horário</strong>Terça a domingo, 18h30 às 23h30<br />WhatsApp (53) 99999-9999</p>
          </div>
          <div className={`${conteiner} relative z-10 mt-16 border-t border-[#D49B2A]/25 pt-10`}>
            <h2 className={`${fonteExibicao} max-w-4xl text-4xl uppercase leading-[1.05] tracking-tight text-[#D49B2A] md:text-6xl`}>O RESPEITO PELA BRASA EM CADA MORDIDA.</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#F2E8DA]">Blend 100% Angus moído diariamente e selado na brasa sob pedido.</p>
            <p className="mt-10 border-t border-[#D49B2A]/25 pt-6 text-xs text-[#F2E8DA]">© Brava Burger. Todos os direitos reservados.</p>
          </div>
        </footer>

        <Botao onClick={() => setOpen(true)} aria-label={`Abrir sacola, ${count} itens`} className={`fixed bottom-5 right-5 z-30 size-16 bg-[#3D0B14] !px-0 text-[#D49B2A] shadow-[0_8px_20px_-8px_rgb(61_11_20/.1)] ${count ? "" : "max-md:hidden"}`}>
          <ShoppingBag />
          <AnimatePresence mode="popLayout">
            <motion.span key={count} initial={{ scale: 0, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-[#D49B2A] px-1 text-xs text-[#28060C]">{count}</motion.span>
          </AnimatePresence>
        </Botao>
      </div>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-40">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="absolute inset-0 bg-[#28060C]/70" />
            <motion.aside role="dialog" aria-modal="true" aria-label="Sua sacola" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 32, stiffness: 300 }} className="absolute inset-y-0 right-0 w-full max-w-md overflow-y-auto bg-[#FAF5EE] p-6 text-[#23090E] shadow-[0_12px_28px_-18px_rgb(61_11_20/.1)]">
              <div className="flex items-center justify-between">
                <h2 className={`${fonteExibicao} text-3xl uppercase tracking-tight`}>Sua sacola</h2>
                <button ref={closeRef} onClick={() => setOpen(false)} aria-label="Fechar sacola" className="grid size-11 cursor-pointer place-items-center rounded-full bg-[#3D0B14] text-[#D49B2A]"><X size={18} /></button>
              </div>
              {!bag.length && <p className="py-6">Sacola vazia. Escolha um item no cardápio.</p>}
              {bag.map((l) => (
                <div key={l.id} className="space-y-2 border-b border-[#3D0B14]/15 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <b>{l.p.name} · {moedaBRL(l.qty * l.p.price)}</b>
                    <div className="flex items-center gap-2">
                      <Botao aria-label={`Remover um ${l.p.name}`} onClick={() => update(l.id, { qty: l.qty - 1 })} className="size-11 bg-[#3D0B14] !px-0 text-[#D49B2A]"><Minus size={16} /></Botao>
                      <b>{l.qty}</b>
                      <Botao aria-label={`Adicionar um ${l.p.name}`} onClick={() => update(l.id, { qty: l.qty + 1 })} className="size-11 bg-[#3D0B14] !px-0 text-[#D49B2A]"><Plus size={16} /></Botao>
                    </div>
                  </div>
                  <input value={l.note} onChange={(e) => update(l.id, { note: e.target.value })} placeholder={l.p.icon ? "Obs.: qual sabor? com gás?" : "Obs.: sem cebola, ponto da carne…"} aria-label={`Observação para ${l.p.name}`} className={campo} />
                </div>
              ))}
              <div className="grid gap-3 py-5 text-sm font-bold">
                <label>Como recebe?<select value={form.mode} onChange={(e) => set("mode", e.target.value)} className={campo}><option>Entrega</option><option>Retirada</option></select></label>
                <label>Nome<input value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={campo} /></label>
                {delivery && <label>Endereço com número e referência<input value={form.address} onChange={(e) => set("address", e.target.value)} autoComplete="street-address" className={campo} /></label>}
                <label>Pagamento<select value={form.pay} onChange={(e) => set("pay", e.target.value)} className={campo}><option>Pix</option><option>Cartão</option><option>Dinheiro</option></select></label>
                {form.pay === "Dinheiro" && <label>Troco para quanto? (vazio se não precisar)<input value={form.change} onChange={(e) => set("change", e.target.value)} inputMode="decimal" className={campo} /></label>}
                <p className="font-normal">Itens {moedaBRL(subtotal)} + entrega {moedaBRL(fee)}</p>
                <p className={`${fonteExibicao} text-3xl text-[#D49B2A]`}>Total {moedaBRL(total)}</p>
                {error && <p role="alert" className="text-[#3D0B14]">⚠ {error}</p>}
                <motion.a whileTap={{ scale: 0.96 }} href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" onClick={(e) => { const problem = validate(); setError(problem); if (problem) e.preventDefault(); }} className="flex min-h-14 items-center justify-center rounded-full bg-[#3D0B14] text-base font-extrabold text-[#FAF5EE] transition-colors hover:bg-[#28060C] hover:shadow-[0_8px_20px_-8px_rgb(61_11_20/.1)]">Enviar pedido no WhatsApp</motion.a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
