import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Clock3,
  Flame,
  MapPin,
  MessageCircle,
} from "lucide-react";

const whatsappLink =
  "https://wa.me/?text=Oi%21%20Quero%20fazer%20um%20pedido%20na%20Brasa.";

const products = [
  {
    name: "Brasa Clássico",
    description: "Brioche tostado, burger na brasa, queijo prato e molho defumado.",
    price: "R$ 29,90",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Hambúrguer com queijo, alface e tomate",
    badge: "O clássico",
  },
  {
    name: "Duplo Cheddar",
    description: "Dois burgers, cheddar derretido e cebola caramelizada no pão tostado.",
    price: "R$ 36,90",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Hambúrguer com queijo cheddar derretido",
    badge: "Cheddar em dobro",
  },
  {
    name: "Crocante BBQ",
    description: "Bacon crocante, barbecue e cebola crispy. Peça guardanapo extra.",
    price: "R$ 34,90",
    image:
      "https://img.freepik.com/fotos-premium/combo-de-hamburguer-e-batatas-fritas-uma-imagem-classica-com-um-delicioso-hamburguer-emparelhado-com-patatas-fritas-douradas-e-crocantes_1074281-4243.jpg",
    imageAlt: "Hambúrguer artesanal servido com batatas",
    badge: "Crocante + barbecue",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-cream text-zinc-950">
      <header className="sticky top-0 z-20 border-b border-zinc-900/5 bg-brand-cream/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#" aria-label="Brasa Burger - início" className="group flex items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-full bg-brand-gold text-zinc-950 transition-transform group-hover:rotate-12">
              <Flame size={22} strokeWidth={2.5} />
            </span>
            <span className="text-lg font-black leading-none tracking-tight">
              BRASA<span className="text-brand-coral">.</span>
              <span className="block pt-1 text-[9px] font-bold tracking-[0.28em] text-zinc-500">
                HAMBÚRGUER NA BRASA
              </span>
            </span>
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-9 md:flex">
            <a href="#cardapio" className="text-sm font-semibold text-zinc-600 transition hover:text-brand-coral">
              Cardápio
            </a>
            <a href="#combos" className="text-sm font-semibold text-zinc-600 transition hover:text-brand-coral">
              Combos
            </a>
            <a href="#onde-estamos" className="text-sm font-semibold text-zinc-600 transition hover:text-brand-coral">
              Onde estamos
            </a>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-wine px-5 text-sm font-extrabold text-white shadow-lg shadow-brand-wine/15 transition hover:-translate-y-0.5 hover:bg-brand-coral"
          >
            Pedir agora <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <section className="mx-auto grid min-h-[610px] max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1fr_1.05fr] md:py-20">
        <div className="relative z-10">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-wine/15 bg-brand-wine/5 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-wine">
            <Flame size={14} /> São Paulo · a partir das 18h
          </span>
          <h1 className="max-w-xl text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Burger na brasa.{" "}
            <span className="text-brand-coral">Sem firula.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-zinc-600 sm:text-lg">
            Pão tostado, carne no fogo e queijo derretendo. Escolha o burger certo. A gente faz o resto.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center gap-3 rounded-full bg-brand-wine px-7 text-base font-extrabold text-white shadow-xl shadow-brand-wine/20 transition hover:-translate-y-1 hover:bg-brand-coral"
            >
              <MessageCircle size={19} /> Pedir pelo WhatsApp
            </a>
            <a
              href="#cardapio"
              className="inline-flex h-12 items-center gap-2 px-2 text-sm font-bold text-zinc-700 transition hover:text-brand-coral"
            >
              Ver cardápio <ArrowDown size={16} />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3 text-sm text-zinc-600">
            <Flame size={17} className="text-brand-coral" />
            <span>
              <span className="font-extrabold text-zinc-900">Faça seu pedido.</span>
              <span className="block text-xs">escolher já dá trabalho suficiente</span>
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="absolute inset-[8%] rounded-full bg-brand-amber/35 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 shadow-2xl shadow-zinc-950/20">
            <Image
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=90"
              alt="Hambúrguer artesanal suculento com queijo e vegetais"
              width={1400}
              height={1100}
              priority
              unoptimized
              className="h-[360px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[460px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-zinc-950/5" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white sm:bottom-8 sm:left-8 sm:right-8">
              <div>
                <span className="mb-2 inline-flex rounded-full bg-brand-gold px-3 py-1 text-[10px] font-black uppercase tracking-widest text-zinc-950">
                  O clássico da casa
                </span>
                <p className="text-2xl font-black tracking-tight sm:text-3xl">Brasa Clássico</p>
              </div>
              <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-extrabold backdrop-blur">
                R$ 29,90
              </span>
            </div>
            <div className="absolute right-5 top-5 flex size-[76px] rotate-6 flex-col items-center justify-center rounded-full bg-brand-amber text-center text-[10px] font-black uppercase leading-tight text-zinc-950 shadow-lg">
              <span className="text-sm">NA</span>
              BRASA
            </div>
          </div>
        </div>
      </section>

      <section id="cardapio" className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.22em] text-brand-wine">
                Os mais pedidos
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                Três burgers. Qual vai ser?
              </h2>
            </div>
          
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.name}
                className="group overflow-hidden rounded-3xl bg-brand-cream shadow-sm ring-1 ring-zinc-900/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-900/10"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    width={900}
                    height={600}
                    unoptimized
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-gold px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-zinc-950">
                    {product.badge}
                  </span>
                </div>
                <div className="space-y-2 px-5 pb-5 pt-5">
                  <h3 className="text-xl font-black tracking-tight">{product.name}</h3>
                  <p className="text-sm leading-6 text-zinc-500">{product.description}</p>
                </div>
                <div className="flex items-center justify-between px-5 pb-5">
                  <span className="text-xl font-black text-brand-wine">{product.price}</span>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Pedir ${product.name} pelo WhatsApp`}
                    className="flex size-11 items-center justify-center rounded-full bg-zinc-950 text-white transition hover:bg-brand-wine"
                  >
                    <ArrowRight size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="combos" className="bg-brand-gold px-5 py-12 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-zinc-800/70">
              Pra acompanhar
            </span>
            <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
              Já que pediu burger, aproveita e leva batata.
            </h2>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-zinc-950 px-6 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-zinc-800"
          >
            Fechar o combo <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <footer id="onde-estamos" className="bg-zinc-950 px-5 py-14 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a href="#" className="inline-flex items-center gap-2 text-xl font-black tracking-tight">
              <Flame className="text-brand-gold" size={24} /> BRASA.
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-400">
              Brasa acesa todos os dias a partir das 18h. Escolhe o burger e manda o pedido.
            </p>
          </div>
          <div>
            <h2 className="font-extrabold">A gente abre</h2>
            <p className="mt-4 flex items-center gap-2 text-sm text-zinc-400">
              <Clock3 size={16} className="text-brand-gold" />
              Todos os dias, das 18h às 23h
            </p>
          </div>
          <div>
            <h2 className="font-extrabold">Endereço</h2>
            <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-zinc-400">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brand-gold" />
              Rua da Brasa, 123
              <br />
              São Paulo — SP
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-gold transition hover:text-white"
            >
              <MessageCircle size={16} /> Fale com a Brasa
            </a>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-5 text-xs text-zinc-500">
          © 2026 Brasa Burger.
        </div>
      </footer>
    </main>
  );
}
