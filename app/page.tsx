"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useTransform, type HTMLMotionProps, type Variants } from "motion/react";
import { Cherry, Citrus, CupSoda, Flame, GlassWater, Minus, Plus, ShoppingBag, X, type LucideIcon } from "lucide-react";

// ⚠️ TROQUE AQUI: 55 + DDD + número. (53) 99999-9999 é só exemplo.
const WHATSAPP = "5553999999999";
const DELIVERY = 7;

type Category = "Artesanais" | "Combos" | "Acompanhamentos" | "Bebidas";
type Product = { cat: Category; name: string; desc: string; price: number; img: string; icon?: LucideIcon };
type Line = { id: number; p: Product; qty: number; note: string };

const item = (cat: Category, name: string, desc: string, price: number, img: string): Product => ({ cat, name, desc, price, img });
const drink = (name: string, price: number, icon: LucideIcon): Product => ({ cat: "Bebidas", name, desc: "bebida", price, img: "", icon });
const PRODUCTS: Product[] = [
  item("Artesanais", "Brava da Casa", "180 g de Angus, cheddar inglês, bacon, cebola tostada e maionese defumada no brioche.", 36, "/brava-da-casa.jpg"),
  item("Artesanais", "Ferro & Fumo", "180 g, provolone derretido no ferro, bacon grosso e barbecue de café.", 39, "/ferro-fumo.jpg"),
  item("Artesanais", "Roça Brava", "180 g, queijo colonial, cebola na cerveja preta, rúcula e mostarda com mel.", 38, "/roca-brava.jpg"),
  item("Artesanais", "Smash Casquinha", "Dois smashes de 100 g com borda crocante, cheddar, picles e molho da casa.", 32, "/smash-casquinha.jpg"),
  item("Combos", "Combo Solo Brabo", "Brava da Casa, batata rústica e refri lata.", 52, "/combo-solo-brabo.jpg"),
  item("Combos", "Combo Dupla de Ferro", "Dois Smash Casquinha, batata com cheddar e bacon e dois refris lata.", 89, "/combo-dupla-de-ferro.jpg"),
  item("Combos", "Combo Mesa Cheia", "Quatro Brava da Casa, duas batatas rústicas, anéis de cebola e refri 2 L.", 189, "/combo-mesa-cheia.jpg"),
  item("Acompanhamentos", "Batata Rústica", "Com casca, alecrim e sal grosso. Vai com maionese defumada.", 18, "/batata-rustica.jpg"),
  item("Acompanhamentos", "Batata Enterrada", "Batata sumida no cheddar cremoso e farofa de bacon.", 26, "/batata-enterrada.jpg"),
  item("Acompanhamentos", "Argolas Brabas", "Anéis de cebola empanados na cerveja, com barbecue de café.", 22, "/argolas-brabas.jpg"),
  item("Acompanhamentos", "Queijo na Brasa", "Cubos de coalho tostados com geleia de pimenta.", 24, "/queijo-na-brasa.jpg"),
  drink("Refrigerante Lata 350ml", 7, CupSoda),
  drink("Suco Natural 400ml", 14, Citrus),
  drink("Água Mineral 500ml", 5, GlassWater),
  drink("Soda Italiana Artesanal", 16, Cherry),
];

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const norm = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const rise: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } },
};
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };
const reveal = { variants: stagger, initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.3 } } as const;

const display = "font-[family-name:var(--font-anton)] font-normal";
const seal = "text-xs font-extrabold uppercase tracking-widest";
const field = "min-h-12 w-full rounded-full border border-[#71717b] bg-white px-5 text-base text-[#09090b]";
const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const h2 = `${display} text-4xl uppercase leading-[1.1] tracking-tight md:text-6xl`;

function Btn({ className = "", ...props }: HTMLMotionProps<"button">) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold transition-[filter,box-shadow] hover:shadow-[0_0_28px_rgb(246_199_113/.55)] hover:brightness-115 ${className}`}
      {...props}
    />
  );
}

function Smoke() {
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
          g.addColorStop(0, `rgba(251,247,239,${0.11 * fade})`);
          g.addColorStop(1, "rgba(251,247,239,0)");
          ctx.fillStyle = g;
        } else ctx.fillStyle = `rgba(248,160,0,${fade})`;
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
function FallbackBurger() {
  const layers = ["h-20 rounded-t-full rounded-b-3xl bg-[#d98b2b]", "h-5 rounded-[45%] bg-[#4f8a2b]", "h-5 rounded-2xl bg-[#c8321f]", "h-6 rounded-b-[40%] bg-[#f8a000]", "h-10 rounded-full bg-[#4a2417]", "h-12 rounded-t-2xl rounded-b-[3rem] bg-[#d98b2b]"];
  return <div aria-hidden className="w-full space-y-2 px-6">{layers.map((c) => <div key={c} className={`shadow-[inset_0_-10px_12px_rgb(0_0_0/.3)] ${c}`} />)}</div>;
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.18]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-2, reduce ? -2 : 7]);
  const burgerY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140]);

  return (
    <section ref={ref} id="inicio" className="overflow-hidden bg-[#881e3b] text-center text-white">
      <motion.div variants={stagger} initial="hidden" animate="show" className={`${wrap} py-14 md:py-20`}>
        <motion.h1 variants={rise} className={`${display} relative z-10 text-5xl uppercase leading-[1.05] tracking-tight sm:text-7xl`}>Ferro quente,<br />carne brava.</motion.h1>
        <div className="relative my-4 grid h-[440px] place-items-center md:h-[580px]">
          <motion.div aria-hidden style={{ y: textY }} className={`${display} absolute inset-0 flex select-none flex-col justify-center text-[42vw] leading-[.9] tracking-tight text-[#fbf7ef] md:text-[min(30vw,310px)]`}>
            {[0, 1].map((i) => <span key={i}>BRAVA</span>)}
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle,rgb(248_160_0/.6),rgb(246_199_113/.2)_28%,transparent_56%)]" />
          <Smoke />
          <div aria-hidden className="absolute bottom-3 z-[1] h-11 w-3/5 max-w-sm rounded-full bg-black/55 blur-2xl" />
          <motion.div style={{ scale, rotate, y: burgerY }} className="relative z-[2] w-[min(88vw,540px)]">
            <motion.div animate={reduce ? undefined : { y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="drop-shadow-[0_32px_28px_rgb(9_9_11/.45)]">
              {!loaded && <FallbackBurger />}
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
        <motion.div variants={rise} className="flex flex-col items-center justify-between gap-4 border-t border-white/25 pt-6 text-sm font-extrabold md:flex-row">
          <span className={seal}>Angus moído todo dia</span>
          <motion.a whileTap={{ scale: 0.96 }} href="#cardapio" className="order-first flex min-h-14 w-full items-center justify-center rounded-full bg-[#09090b] px-8 text-base hover:shadow-[0_0_28px_rgb(246_199_113/.55)] md:order-none md:w-auto">Montar meu pedido</motion.a>
          <span className={seal}>Ter a dom, 18h30 às 23h30</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default function Page() {
  const [cat, setCat] = useState<"Todos" | Category>("Todos");
  const [query, setQuery] = useState("");
  const [bag, setBag] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ mode: "Entrega", name: "", address: "", pay: "Pix", change: "" });
  const [error, setError] = useState("");
  const nextId = useRef(1);
  const closeRef = useRef<HTMLButtonElement>(null);

  const count = bag.reduce((s, l) => s + l.qty, 0);
  const subtotal = bag.reduce((s, l) => s + l.qty * l.p.price, 0);
  const delivery = form.mode === "Entrega";
  const fee = delivery ? DELIVERY : 0;
  const total = subtotal + fee;
  const cash = form.pay === "Dinheiro" && form.change.trim() !== "";
  const change = Number(form.change.replace(/[^\d,.]/g, "").replace(",", "."));
  const shown = PRODUCTS.filter((p) => (cat === "Todos" || p.cat === cat) && norm(`${p.name} ${p.desc}`).includes(norm(query.trim())));

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; previous?.focus(); };
  }, [open]);

  const add = (p: Product) => setBag((b) =>
    b.some((l) => l.p === p && !l.note)
      ? b.map((l) => (l.p === p && !l.note ? { ...l, qty: l.qty + 1 } : l))
      : [...b, { id: nextId.current++, p, qty: 1, note: "" }]);
  const update = (id: number, patch: Partial<Line>) => setBag((b) => b.map((l) => (l.id === id ? { ...l, ...patch } : l)).filter((l) => l.qty > 0));
  const set = (key: keyof typeof form, value: string) => { setForm((f) => ({ ...f, [key]: value })); setError(""); };

  const message = [
    "*Pedido Brava Burger*",
    ...bag.map((l) => `${l.qty}x ${l.p.name} (${brl(l.qty * l.p.price)})${l.note ? `\n  Obs.: ${l.note}` : ""}`),
    "",
    delivery ? `Entrega: ${form.address}` : "Retirada no balcão",
    `Nome: ${form.name}`,
    `Pagamento: ${form.pay}${cash ? ` (troco para ${brl(change)})` : ""}`,
    `Subtotal: ${brl(subtotal)}`,
    `Taxa: ${brl(fee)}`,
    `*Total: ${brl(total)}*`,
  ].join("\n");

  const validate = () => {
    if (!bag.length) return "Adicione pelo menos um item.";
    if (!form.name.trim()) return "Informe seu nome.";
    if (delivery && !form.address.trim()) return "Informe o endereço de entrega.";
    if (cash && !(change >= total)) return `O troco precisa ser igual ou maior que ${brl(total)}.`;
    return "";
  };

  const nav: ReactNode = [["#cardapio", "Cardápio"], ["#historia", "A casa"], ["#onde", "Onde estamos"]].map(([href, label]) => (
    <a key={href} href={href} className="flex min-h-11 items-center hover:text-[#b63c50]">{label}</a>
  ));

  return (
    <MotionConfig reducedMotion="user">
      <style>{`html{scroll-behavior:smooth}section,footer{scroll-margin-top:76px}:focus-visible{outline:2px solid #f8a000;outline-offset:3px}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`}</style>
      <div inert={open} className="bg-[#fbf7ef] text-[#09090b]">
        <header className="sticky top-0 z-20 border-b border-black/5 bg-[#fbf7ef]/95 backdrop-blur">
          <div className={`${wrap} flex min-h-[76px] items-center justify-between`}>
            <a href="#inicio" className="flex min-h-11 items-center gap-2 text-lg font-black">
              <span className="grid size-10 place-items-center rounded-full bg-[#f6c771]"><Flame size={22} strokeWidth={2.5} /></span>Brava Burger
            </a>
            <nav className="hidden gap-9 text-sm font-semibold text-[#52525c] md:flex">{nav}</nav>
            <Btn onClick={() => setOpen(true)} className="bg-[#881e3b] text-white">Pedir agora</Btn>
          </div>
          <nav className="flex justify-center gap-7 text-sm font-semibold text-[#52525c] md:hidden">{nav}</nav>
        </header>

        <main>
          <Hero />

          <section id="cardapio" className="bg-white py-24 md:py-36">
            <div className={wrap}>
              <motion.div {...reveal}>
                <motion.h2 variants={rise} className={h2}>O que sai do ferro</motion.h2>
                <motion.p variants={rise} className="mt-4 max-w-[46ch] text-lg text-[#52525c]">Carne moída no dia, brioche na manteiga e molho feito aqui.</motion.p>
                <motion.div variants={rise} className="mb-8 mt-10 flex flex-wrap justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {(["Todos", "Artesanais", "Combos", "Acompanhamentos", "Bebidas"] as const).map((c) => (
                      <Btn key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`border ${cat === c ? "border-[#09090b] bg-[#09090b] text-white" : "border-[#71717b] bg-white"}`}>{c}</Btn>
                    ))}
                  </div>
                  <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar: bacon, batata…" aria-label="Buscar no cardápio" className={`${field} max-w-sm`} />
                </motion.div>
              </motion.div>

              <div className="grid gap-6 md:grid-cols-3">
                {shown.filter((p) => !p.icon).map((p, i) => {
                  const combo = p.cat === "Combos";
                  return (
                    <motion.article key={p.name} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ delay: (i % 3) * 0.12 }} className="h-full">
                      <div className={`group flex h-full flex-col overflow-hidden rounded-3xl border shadow-[0_12px_28px_-18px_rgb(136_30_59/.4)] transition duration-300 hover:-translate-y-1.5 hover:border-[#f6c771] hover:shadow-[0_28px_40px_-22px_rgb(136_30_59/.5)] ${combo ? "border-[#f6c771]/35 bg-[#09090b] text-white" : "border-[#881e3b]/10 bg-[#fbf7ef]"}`}>
                        <div className="relative h-56 overflow-hidden bg-[#09090b]">
                          <span className="absolute left-3 top-3 z-10 rounded-full bg-[#f6c771] px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#09090b]">{p.cat === "Artesanais" ? "Artesanal" : p.cat === "Combos" ? "Combo" : "Porção"}</span>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.img} alt={p.name} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                        </div>
                        <div className="flex flex-1 flex-col gap-2 p-5">
                          <h3 className={`${display} text-2xl uppercase leading-tight tracking-tight`}>{p.name}</h3>
                          <p className={`flex-1 text-sm leading-6 ${combo ? "text-[#9f9fa9]" : "text-[#52525c]"}`}>{p.desc}</p>
                          <div className="flex items-center justify-between gap-3">
                            <span className={`${display} whitespace-nowrap text-2xl ${combo ? "text-[#f6c771]" : "text-[#881e3b]"}`}>{brl(p.price)}</span>
                            <Btn onClick={() => add(p)} aria-label={`Adicionar ${p.name} à sacola`} className="bg-[#881e3b] text-white"><Plus size={16} />Adicionar à sacola</Btn>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
              {shown.some((p) => p.icon) && (
                <motion.div {...reveal} viewport={{ once: true }} className={cat === "Bebidas" ? "" : "mt-14"}>
                  <motion.h3 variants={rise} className={`${display} mb-5 text-3xl uppercase tracking-tight`}>Bebidas</motion.h3>
                  <ul className="grid gap-3 md:grid-cols-2">
                    {shown.map((p) => p.icon && (
                      <motion.li key={p.name} variants={rise} className="flex items-center gap-3 rounded-full border border-[#881e3b]/15 bg-[#fbf7ef] p-2 transition-colors hover:border-[#f6c771]">
                        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f6c771] text-[#881e3b]"><p.icon size={20} strokeWidth={1.75} aria-hidden /></span>
                        <span className="min-w-0 flex-1 text-sm font-bold leading-5">{p.name}</span>
                        <span className={`${display} whitespace-nowrap text-xl text-[#881e3b]`}>{brl(p.price)}</span>
                        <Btn onClick={() => add(p)} aria-label={`Adicionar ${p.name} à sacola`} className="size-11 shrink-0 bg-[#881e3b] !px-0 text-white"><Plus size={18} /></Btn>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
              {!shown.length && <p role="status">Nada com esse nome nesta categoria. Tente “bacon” ou toque em Todos.</p>}
            </div>
          </section>

          <section id="historia" className="bg-[#f6c771] py-24 md:py-36">
            <motion.div {...reveal} className={wrap}>
              <motion.h2 variants={rise} className={h2}>Começou numa frigideira de ferro</motion.h2>
              <motion.p variants={rise} className="mt-4 max-w-[62ch] leading-7">Era churrasco de domingo no pátio, até os vizinhos passarem a pedir pra levar. A regra daquela frigideira continua: Angus moído no dia, brioche selado na manteiga e maionese defumada feita na nossa cozinha. Acabou a carne do dia, acabou.</motion.p>
            </motion.div>
          </section>
        </main>

        <footer id="onde" className="bg-[#09090b] pb-28 pt-20 text-sm leading-7 text-[#9f9fa9]">
          <div className={`${wrap} grid gap-10 md:grid-cols-3`}>
            <p><strong className="block text-[#f6c771]">Brava Burger</strong>Ferro quente, carne brava.</p>
            <p><strong className="block text-[#f6c771]">Balcão e entrega</strong>Rua Exemplo, 123 (trocar)<br />Entrega local {brl(DELIVERY)} ou retirada</p>
            <p><strong className="block text-[#f6c771]">Horário</strong>Terça a domingo, 18h30 às 23h30<br />WhatsApp (53) 99999-9999</p>
          </div>
        </footer>

        <Btn onClick={() => setOpen(true)} aria-label={`Abrir sacola, ${count} itens`} className={`fixed bottom-5 right-5 z-30 size-16 bg-[#f6c771] !px-0 text-[#09090b] shadow-xl ${count ? "" : "max-md:hidden"}`}>
          <ShoppingBag />
          <AnimatePresence mode="popLayout">
            <motion.span key={count} initial={{ scale: 0, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-[#881e3b] px-1 text-xs text-white">{count}</motion.span>
          </AnimatePresence>
        </Btn>
      </div>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-40">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="absolute inset-0 bg-[#09090b]/60" />
            <motion.aside role="dialog" aria-modal="true" aria-label="Sua sacola" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 32, stiffness: 300 }} className="absolute inset-y-0 right-0 w-full max-w-md overflow-y-auto bg-[#fbf7ef] p-6 text-[#09090b] shadow-2xl">
              <div className="flex items-center justify-between">
                <h2 className={`${display} text-3xl uppercase tracking-tight`}>Sua sacola</h2>
                <button ref={closeRef} onClick={() => setOpen(false)} aria-label="Fechar sacola" className="grid size-11 cursor-pointer place-items-center rounded-full bg-[#09090b] text-white"><X size={18} /></button>
              </div>
              {!bag.length && <p className="py-6">Sacola vazia. Escolha um item no cardápio.</p>}
              {bag.map((l) => (
                <div key={l.id} className="space-y-2 border-b border-black/10 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <b>{l.p.name} · {brl(l.qty * l.p.price)}</b>
                    <div className="flex items-center gap-2">
                      <Btn aria-label={`Remover um ${l.p.name}`} onClick={() => update(l.id, { qty: l.qty - 1 })} className="size-11 bg-[#09090b] !px-0 text-white"><Minus size={16} /></Btn>
                      <b>{l.qty}</b>
                      <Btn aria-label={`Adicionar um ${l.p.name}`} onClick={() => update(l.id, { qty: l.qty + 1 })} className="size-11 bg-[#09090b] !px-0 text-white"><Plus size={16} /></Btn>
                    </div>
                  </div>
                  <input value={l.note} onChange={(e) => update(l.id, { note: e.target.value })} placeholder={l.p.icon ? "Obs.: qual sabor? com gás?" : "Obs.: sem cebola, ponto da carne…"} aria-label={`Observação para ${l.p.name}`} className={field} />
                </div>
              ))}
              <div className="grid gap-3 py-5 text-sm font-bold">
                <label>Como recebe?<select value={form.mode} onChange={(e) => set("mode", e.target.value)} className={field}><option>Entrega</option><option>Retirada</option></select></label>
                <label>Nome<input value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={field} /></label>
                {delivery && <label>Endereço com número e referência<input value={form.address} onChange={(e) => set("address", e.target.value)} autoComplete="street-address" className={field} /></label>}
                <label>Pagamento<select value={form.pay} onChange={(e) => set("pay", e.target.value)} className={field}><option>Pix</option><option>Cartão</option><option>Dinheiro</option></select></label>
                {form.pay === "Dinheiro" && <label>Troco para quanto? (vazio se não precisar)<input value={form.change} onChange={(e) => set("change", e.target.value)} inputMode="decimal" className={field} /></label>}
                <p className="font-normal">Itens {brl(subtotal)} + entrega {brl(fee)}</p>
                <p className={`${display} text-3xl text-[#881e3b]`}>Total {brl(total)}</p>
                {error && <p role="alert" className="text-[#b42318]">⚠ {error}</p>}
                <motion.a whileTap={{ scale: 0.96 }} href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" onClick={(e) => { const problem = validate(); setError(problem); if (problem) e.preventDefault(); }} className="flex min-h-14 items-center justify-center rounded-full bg-[#881e3b] text-base font-extrabold text-white hover:shadow-[0_0_28px_rgb(246_199_113/.7)]">Enviar pedido no WhatsApp</motion.a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
