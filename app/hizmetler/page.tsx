"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Blocks,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  LayoutTemplate,
  Megaphone,
  Orbit,
  Plus,
  Rocket,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type ServiceCategory = "Sosyal Medya" | "Influencer" | "Performans" | "Prodüksiyon";
type ServiceStatus = "Aktif" | "Arşivlendi" | "Yeni";

type ServiceEntry = {
  id: string;
  title: string;
  category: ServiceCategory;
  basePrice: number;
  status: ServiceStatus;
  scope: string;
  duration: string;
  clientsUsing: number;
  linkedProjects: string[];
  icon: "code" | "design" | "growth" | "infra" | "platform" | "launch";
};

const fluidEase = [0.22, 1, 0.36, 1] as const;

const initialServices: ServiceEntry[] = [
  {
    id: "social-360",
    title: "360° Sosyal Medya Yönetimi",
    category: "Sosyal Medya",
    basePrice: 185000,
    status: "Aktif",
    scope: "Aylık içerik takvimi, kanal yönetimi, topluluk moderasyonu ve haftalık performans raporlaması.",
    duration: "Aylık retainer",
    clientsUsing: 16,
    linkedProjects: ["Northstar Beauty SS26", "Canvas AI Topluluk Akışı", "Lumen Sağlık Reels Planı"],
    icon: "platform",
  },
  {
    id: "influencer-ops",
    title: "Influencer Marketing Ops",
    category: "Influencer",
    basePrice: 124000,
    status: "Aktif",
    scope: "Creator eşleştirme, teklif ve sözleşme operasyonu, yayın onayı ve performans takip sistemi.",
    duration: "4-6 hafta",
    clientsUsing: 13,
    linkedProjects: ["Helio Creator Challenge", "Atlas #CityFlow Creator Pool", "Northstar PR Seed"],
    icon: "design",
  },
  {
    id: "performance-ads",
    title: "Performans Reklamcılığı",
    category: "Performans",
    basePrice: 98000,
    status: "Yeni",
    scope: "Meta, TikTok ve YouTube reklam yönetimi; ROAS odaklı kreatif test ve bütçe optimizasyonu.",
    duration: "4-6 hafta",
    clientsUsing: 10,
    linkedProjects: ["Atlas Mobility Lead Gen", "Canvas V1 Acquisition"],
    icon: "growth",
  },
  {
    id: "creative-production",
    title: "Kreatif Prodüksiyon",
    category: "Prodüksiyon",
    basePrice: 212000,
    status: "Aktif",
    scope: "Short-form video prodüksiyonu, storyboard, kurgu, motion ve platforma özel teslimat seti.",
    duration: "6-10 hafta",
    clientsUsing: 8,
    linkedProjects: ["Northstar SS26 Video Seti", "Helio Labs Launch Clips"],
    icon: "infra",
  },
  {
    id: "social-listening",
    title: "Sosyal Dinleme & Kriz Yönetimi",
    category: "Sosyal Medya",
    basePrice: 76000,
    status: "Arşivlendi",
    scope: "Marka mention takibi, duygu analizi ve kriz anı iletişim aksiyon planı.",
    duration: "3-5 hafta",
    clientsUsing: 4,
    linkedProjects: ["Legacy Reputation Programı"],
    icon: "platform",
  },
  {
    id: "ugc-studio",
    title: "UGC Creator Studio",
    category: "Influencer",
    basePrice: 112000,
    status: "Aktif",
    scope: "Mikro creator ağı ile haftalık UGC içerik üretimi, revizyon ve yayın hazır teslimat.",
    duration: "4-8 hafta",
    clientsUsing: 9,
    linkedProjects: ["Northstar UGC Burst", "Canvas Product Moments"],
    icon: "launch",
  },
];

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.68, ease: fluidEase },
  },
};

function cardClassName(extra?: string) {
  return [
    "rounded-[2rem] border border-zinc-200/60 bg-white/88 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md transition-colors duration-500",
    "dark:border-zinc-800 dark:bg-zinc-900/88 dark:shadow-[0_10px_34px_rgba(0,0,0,0.28)]",
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

function statusClassName(status: ServiceStatus) {
  if (status === "Aktif") {
    return "border-emerald-200/70 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200";
  }
  if (status === "Yeni") {
    return "border-zinc-200/70 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200";
  }
  return "border-amber-200/70 bg-amber-50 text-amber-700 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200";
}

function formatTRY(value: number) {
  return `${new Intl.NumberFormat("tr-TR").format(value)} ₺`;
}

function IconByType({ type }: { type: ServiceEntry["icon"] }) {
  if (type === "code") return <Code2 strokeWidth={1.2} className="size-5" />;
  if (type === "design") return <LayoutTemplate strokeWidth={1.2} className="size-5" />;
  if (type === "growth") return <Megaphone strokeWidth={1.2} className="size-5" />;
  if (type === "infra") return <Database strokeWidth={1.2} className="size-5" />;
  if (type === "launch") return <Rocket strokeWidth={1.2} className="size-5" />;
  return <Braces strokeWidth={1.2} className="size-5" />;
}

function mapCategoryToIcon(category: ServiceCategory): ServiceEntry["icon"] {
  if (category === "Sosyal Medya") return "platform";
  if (category === "Influencer") return "launch";
  if (category === "Performans") return "growth";
  return "design";
}

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceEntry[]>(initialServices);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [hoveredServiceId, setHoveredServiceId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<ServiceCategory>("Sosyal Medya");
  const [basePrice, setBasePrice] = useState("");
  const [scope, setScope] = useState("");
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState<ServiceStatus>("Yeni");
  const [statusPopoverOpen, setStatusPopoverOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [serviceDraft, setServiceDraft] = useState<ServiceEntry | null>(null);

  const selectedService = useMemo(
    () => services.find((service) => service.id === selectedServiceId) ?? null,
    [services, selectedServiceId],
  );

  useEffect(() => {
    setIsEditing(false);
    setServiceDraft(selectedService);
  }, [selectedService]);

  const topStats = useMemo(() => {
    const totalCount = services.length;
    const favorite = services.reduce((max, current) =>
      current.clientsUsing > max.clientsUsing ? current : max,
    );
    const averagePrice = Math.round(
      services.reduce((sum, service) => sum + service.basePrice, 0) / Math.max(services.length, 1),
    );
    return { totalCount, favorite, averagePrice };
  }, [services]);

  const handleCreateService = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !basePrice.trim() || !scope.trim() || !duration.trim()) return;

    const numericPrice = Number(basePrice.replace(/[^\d]/g, ""));
    if (!numericPrice || Number.isNaN(numericPrice)) return;

    const newService: ServiceEntry = {
      id: `${name.toLocaleLowerCase("tr-TR").replace(/\s+/g, "-")}-${Date.now()}`,
      title: name.trim(),
      category,
      basePrice: numericPrice,
      status,
      scope: scope.trim(),
      duration: duration.trim(),
      clientsUsing: 1,
      linkedProjects: [`${name.trim()} Pilot Akışı`],
      icon: mapCategoryToIcon(category),
    };

    setServices((current) => [newService, ...current]);
    setName("");
    setCategory("Sosyal Medya");
    setBasePrice("");
    setScope("");
    setDuration("");
    setStatus("Yeni");
    setStatusPopoverOpen(false);
    setIsCreateOpen(false);
  };

  const handleSaveService = () => {
    if (!selectedServiceId || !serviceDraft) return;
    setServices((current) =>
      current.map((service) =>
        service.id === selectedServiceId ? { ...serviceDraft, id: service.id } : service,
      ),
    );
    setIsEditing(false);
  };

  const handleCancelServiceEdit = () => {
    setServiceDraft(selectedService);
    setIsEditing(false);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="overflow-hidden text-zinc-950 transition-colors duration-500 dark:text-zinc-50"
    >
      <motion.header
        variants={fadeUp}
        className="flex flex-col gap-5 rounded-[2rem] border border-zinc-200/60 bg-white/86 p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/86 sm:p-6 xl:p-8"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
              MF Digital / Katalog
            </p>
            <h1 className="mt-3 text-3xl font-normal tracking-normal md:text-5xl xl:text-6xl">
              Hizmetler & Ürünler
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500 dark:text-zinc-400 sm:text-base">
              MF Digital çözüm ekosistemi ve ürünleştirilmiş servis paketleri.
            </p>
          </div>

          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[1.2rem] border border-zinc-950 bg-zinc-950 px-4 text-sm font-medium text-zinc-50 transition-colors duration-300 hover:bg-zinc-800 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Plus strokeWidth={1.2} className="size-4" />
                Yeni Hizmet/Ürün
              </button>
            </DialogTrigger>

            <DialogContent className="w-[min(94vw,760px)] p-0">
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease: fluidEase }}
                className="p-6 sm:p-8"
              >
                <DialogHeader>
                  <DialogTitle>Hizmet Ekle</DialogTitle>
                  <DialogDescription>
                    Yeni servis veya ürün paketini kataloga ekleyerek satış akışına dahil et.
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleCreateService} className="mt-7 space-y-4">
                  <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Ad</span>
                    <input
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                      placeholder="Örn. Headless Commerce Kiti"
                    />
                  </label>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                      <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Kategori</span>
                      <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value as ServiceCategory)}
                        className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                      >
                        <option value="Sosyal Medya">Sosyal Medya</option>
                        <option value="Influencer">Influencer</option>
                        <option value="Performans">Performans</option>
                        <option value="Prodüksiyon">Prodüksiyon</option>
                      </select>
                    </label>

                    <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                      <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Temel Fiyat</span>
                      <div className="mt-3 flex items-center gap-2 text-sm text-zinc-950 dark:text-zinc-50">
                        <span className="text-zinc-500 dark:text-zinc-400">₺</span>
                        <input
                          required
                          inputMode="numeric"
                          value={basePrice}
                          onChange={(event) => setBasePrice(event.target.value)}
                          className="w-full bg-transparent text-sm outline-none"
                          placeholder="0"
                        />
                      </div>
                    </label>
                  </div>

                  <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Kapsam</span>
                    <textarea
                      required
                      value={scope}
                      onChange={(event) => setScope(event.target.value)}
                      className="mt-3 min-h-[100px] w-full resize-none bg-transparent text-sm leading-7 text-zinc-700 outline-none dark:text-zinc-300"
                      placeholder="Teslimat kapsamını ve içerikleri açıklayın..."
                    />
                  </label>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                      <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Süre</span>
                      <input
                        required
                        value={duration}
                        onChange={(event) => setDuration(event.target.value)}
                        className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                        placeholder="Örn. 6-8 hafta"
                      />
                    </label>

                    <div className="rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                      <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Durum</span>
                      <Popover open={statusPopoverOpen} onOpenChange={setStatusPopoverOpen}>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            className="mt-3 flex h-11 w-full items-center justify-between rounded-[1rem] border border-zinc-200/70 bg-white px-3 text-sm text-zinc-600 transition-colors duration-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                          >
                            <span>{status}</span>
                            <ArrowUpRight strokeWidth={1.2} className="size-4 text-zinc-400" />
                          </button>
                        </PopoverTrigger>
                        <PopoverContent align="start" className="w-[240px] p-2">
                          <div className="space-y-1">
                            {(["Aktif", "Yeni", "Arşivlendi"] as ServiceStatus[]).map((item) => (
                              <button
                                key={item}
                                type="button"
                                onClick={() => {
                                  setStatus(item);
                                  setStatusPopoverOpen(false);
                                }}
                                className={`flex w-full items-center justify-between rounded-[0.9rem] px-3 py-2 text-sm transition-colors duration-200 ${
                                  status === item
                                    ? "bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                }`}
                              >
                                <span>{item}</span>
                                <span className="text-xs uppercase tracking-[0.2em]">
                                  {status === item ? "SEÇİLİ" : ""}
                                </span>
                              </button>
                            ))}
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <DialogFooter className="pt-2">
                    <button
                      type="button"
                      onClick={() => setIsCreateOpen(false)}
                      className="h-11 rounded-[1.1rem] border border-zinc-200/70 px-4 text-sm font-medium text-zinc-600 transition-colors duration-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-zinc-50"
                    >
                      Vazgeç
                    </button>
                    <button
                      type="submit"
                      className="h-11 rounded-[1.1rem] border border-zinc-950 bg-zinc-950 px-4 text-sm font-medium text-zinc-50 transition-colors duration-300 hover:bg-zinc-800 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                    >
                      Kataloğa Ekle
                    </button>
                  </DialogFooter>
                </form>
              </motion.div>
            </DialogContent>
          </Dialog>
        </div>
      </motion.header>

      <motion.section variants={fadeUp} className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <article className={cardClassName("p-4 sm:p-5")}>
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Toplam Hizmet Sayısı</p>
            <Blocks strokeWidth={1.2} className="size-5 text-zinc-950 dark:text-zinc-50" />
          </div>
          <p className="mt-4 text-3xl font-medium">{topStats.totalCount}</p>
        </article>
        <article className={cardClassName("p-4 sm:p-5")}>
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">En Çok Tercih Edilen</p>
            <CheckCircle2 strokeWidth={1.2} className="size-5 text-zinc-950 dark:text-zinc-50" />
          </div>
          <p className="mt-4 truncate text-2xl font-medium">{topStats.favorite.title}</p>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            {topStats.favorite.clientsUsing} müşteri kullanıyor
          </p>
        </article>
        <article className={cardClassName("p-4 sm:p-5")}>
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Ortalama Paket Değeri</p>
            <Orbit strokeWidth={1.2} className="size-5 text-zinc-950 dark:text-zinc-50" />
          </div>
          <p className="mt-4 text-3xl font-medium">{formatTRY(topStats.averagePrice)}</p>
        </article>
      </motion.section>

      <motion.section
        variants={staggerContainer}
        className="mt-5 grid auto-rows-[minmax(240px,auto)] grid-cols-1 gap-4 md:grid-cols-6 xl:grid-cols-12"
      >
        <AnimatePresence mode="popLayout">
          {services.map((service, index) => (
            <motion.button
              key={service.id}
              layout
              type="button"
              onClick={() => setSelectedServiceId(service.id)}
              onHoverStart={() => setHoveredServiceId(service.id)}
              onHoverEnd={() => setHoveredServiceId((current) => (current === service.id ? null : current))}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: 12, filter: "blur(8px)", transition: { duration: 0.2 } }}
              whileHover={{ y: -3, scale: 1.004 }}
              transition={{ duration: 0.35, ease: fluidEase }}
              className={cardClassName(
                `group relative overflow-hidden p-4 text-left sm:p-5 md:col-span-3 ${
                  index % 3 === 0 ? "xl:col-span-7" : "xl:col-span-5"
                }`,
              )}
            >
              <div className="flex h-full flex-col gap-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex size-11 items-center justify-center rounded-[1rem] border border-zinc-200/70 bg-zinc-50 text-zinc-700 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                    <IconByType type={service.icon} />
                  </div>
                  <div className="flex items-center gap-2">
                    <AnimatePresence mode="wait" initial={false}>
                      {hoveredServiceId === service.id ? (
                        <motion.span
                          key={`${service.id}-edit`}
                          role="button"
                          tabIndex={0}
                          onClick={(event) => {
                            event.stopPropagation();
                            setSelectedServiceId(service.id);
                          }}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              event.stopPropagation();
                              setSelectedServiceId(service.id);
                            }
                          }}
                          initial={{ opacity: 0, y: -4, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -4, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: fluidEase }}
                          className="inline-flex items-center gap-2 rounded-full border border-zinc-200/70 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors duration-300 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
                        >
                          Düzenle
                          <ArrowUpRight strokeWidth={1.2} className="size-3.5" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key={`${service.id}-status`}
                          initial={{ opacity: 0, y: 4, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.96 }}
                          transition={{ duration: 0.2, ease: fluidEase }}
                          className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-medium ${statusClassName(
                            service.status,
                          )}`}
                        >
                          {service.status}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{service.category}</p>
                  <h2 className="mt-2 text-2xl font-medium tracking-normal text-zinc-950 dark:text-zinc-50">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-zinc-500 dark:text-zinc-400 line-clamp-2">
                    {service.scope}
                  </p>
                </div>

                <div className="mt-auto flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Başlangıç</p>
                    <p className="mt-1 text-xl font-medium text-zinc-950 dark:text-zinc-50">
                      {formatTRY(service.basePrice)}
                    </p>
                  </div>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{service.duration}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>

        <motion.article
          variants={fadeUp}
          className={cardClassName(
            "col-span-full w-full border-zinc-900 bg-zinc-950 p-8 text-zinc-50 dark:border-zinc-900 md:p-12 lg:p-16",
          )}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Katalog Ritmi</p>
            <Sparkles strokeWidth={1.2} className="size-5 text-zinc-300" />
          </div>
          <div className="mt-10 max-w-5xl">
            <p className="break-words hyphens-auto text-4xl font-medium leading-tight tracking-tighter md:text-5xl lg:text-6xl">
              Hizmet paketleri üretim ve satış akışında eş zamanlı güncelleniyor.
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              Ekipler kapsam, fiyat ve performans verisini tek katalog yüzeyinde yöneterek karar
              hızını artırıyor.
            </p>
          </div>
        </motion.article>
      </motion.section>

      <Dialog
        open={selectedService !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedServiceId(null);
            setIsEditing(false);
            setServiceDraft(null);
          }
        }}
      >
        <DialogContent className="w-[min(94vw,920px)] p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>
              {selectedService ? `${selectedService.title} Hizmet Detayı` : "Hizmet Detayı"}
            </DialogTitle>
            <DialogDescription>Hizmet analitiği, kapsam ve bağlı projeler özeti.</DialogDescription>
          </DialogHeader>

          {selectedService && serviceDraft ? (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, ease: fluidEase }}
              className="max-h-[86vh] overflow-y-auto"
            >
              <div className="border-b border-zinc-200/70 px-6 py-6 transition-colors duration-300 dark:border-zinc-800 sm:px-8">
                {isEditing ? (
                  <div className="grid gap-2 sm:grid-cols-2">
                    <select
                      value={serviceDraft.category}
                      onChange={(event) =>
                        setServiceDraft((current) =>
                          current ? { ...current, category: event.target.value as ServiceCategory } : current,
                        )
                      }
                      className="rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                    >
                      <option value="Sosyal Medya">Sosyal Medya</option>
                      <option value="Influencer">Influencer</option>
                      <option value="Performans">Performans</option>
                      <option value="Prodüksiyon">Prodüksiyon</option>
                    </select>
                    <select
                      value={serviceDraft.status}
                      onChange={(event) =>
                        setServiceDraft((current) =>
                          current ? { ...current, status: event.target.value as ServiceStatus } : current,
                        )
                      }
                      className="rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                    >
                      <option value="Aktif">Aktif</option>
                      <option value="Yeni">Yeni</option>
                      <option value="Arşivlendi">Arşivlendi</option>
                    </select>
                  </div>
                ) : (
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">{serviceDraft.category}</p>
                )}
                <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  {isEditing ? (
                    <input
                      value={serviceDraft.title}
                      onChange={(event) =>
                        setServiceDraft((current) => (current ? { ...current, title: event.target.value } : current))
                      }
                      className="w-full border-b border-zinc-300 bg-transparent pb-2 text-3xl font-medium tracking-normal text-zinc-950 outline-none dark:border-zinc-700 dark:text-zinc-50 sm:text-4xl"
                    />
                  ) : (
                    <h2 className="text-3xl font-medium tracking-normal text-zinc-950 dark:text-zinc-50 sm:text-4xl">
                      {serviceDraft.title}
                    </h2>
                  )}
                  <div className="flex items-center gap-2">
                    {isEditing ? (
                      <>
                        <button
                          type="button"
                          onClick={handleSaveService}
                          className="rounded-full border border-zinc-950 bg-zinc-950 px-4 py-2 text-xs font-medium text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                        >
                          Kaydet
                        </button>
                        <button
                          type="button"
                          onClick={handleCancelServiceEdit}
                          className="rounded-full border border-zinc-200/80 bg-white/90 px-4 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          İptal
                        </button>
                      </>
                    ) : (
                      <>
                        <span
                          className={`inline-flex rounded-full border px-4 py-2 text-sm font-medium ${statusClassName(
                            serviceDraft.status,
                          )}`}
                        >
                          {serviceDraft.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsEditing(true)}
                          className="rounded-full border border-zinc-200/80 bg-white/90 px-4 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          Düzenle
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4 bg-zinc-50/50 px-6 py-6 transition-colors duration-300 dark:bg-zinc-950/45 sm:px-8">
                <section className="grid gap-4 lg:grid-cols-2">
                  <article className="rounded-[1.6rem] border border-zinc-900 bg-zinc-950 p-5 text-zinc-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Performans Analitiği</p>
                    {isEditing ? (
                      <input
                        value={String(serviceDraft.clientsUsing)}
                        onChange={(event) =>
                          setServiceDraft((current) =>
                            current
                              ? { ...current, clientsUsing: Number(event.target.value.replace(/[^\d]/g, "")) || 0 }
                              : current,
                          )
                        }
                        className="mt-4 w-full bg-transparent text-4xl font-medium outline-none"
                      />
                    ) : (
                      <p className="mt-4 text-4xl font-medium">{serviceDraft.clientsUsing}</p>
                    )}
                    <p className="mt-1 text-sm text-zinc-400">Aktif müşteri kullanımı</p>
                    <div className="mt-5 border-t border-white/10 pt-4">
                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <span>₺</span>
                          <input
                            value={String(serviceDraft.basePrice)}
                            onChange={(event) =>
                              setServiceDraft((current) =>
                                current
                                  ? { ...current, basePrice: Number(event.target.value.replace(/[^\d]/g, "")) || 0 }
                                  : current,
                              )
                            }
                            className="w-full bg-transparent text-xl font-medium outline-none"
                          />
                        </div>
                      ) : (
                        <p className="text-xl font-medium">{formatTRY(serviceDraft.basePrice)}</p>
                      )}
                      <p className="mt-1 text-sm text-zinc-400">Başlangıç paket değeri</p>
                    </div>
                  </article>

                  <article className="rounded-[1.6rem] border border-zinc-200/70 bg-white/85 p-5 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-900/85">
                    <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Kapsam</p>
                    {isEditing ? (
                      <textarea
                        value={serviceDraft.scope}
                        onChange={(event) =>
                          setServiceDraft((current) => (current ? { ...current, scope: event.target.value } : current))
                        }
                        className="mt-4 min-h-24 w-full rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm leading-7 outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                      />
                    ) : (
                      <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300">{serviceDraft.scope}</p>
                    )}
                    <p className="mt-5 text-xs uppercase tracking-[0.24em] text-zinc-400">Süre</p>
                    {isEditing ? (
                      <input
                        value={serviceDraft.duration}
                        onChange={(event) =>
                          setServiceDraft((current) =>
                            current ? { ...current, duration: event.target.value } : current,
                          )
                        }
                        className="mt-2 w-full rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm font-medium outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                      />
                    ) : (
                      <p className="mt-2 text-sm font-medium text-zinc-950 dark:text-zinc-50">{serviceDraft.duration}</p>
                    )}
                  </article>
                </section>

                <section className="rounded-[1.6rem] border border-zinc-200/70 bg-white/85 p-5 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-900/85">
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Bağlı Projeler</p>
                  <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                    {serviceDraft.linkedProjects.map((project) => (
                      <article
                        key={`${serviceDraft.id}-${project}`}
                        className="min-w-[220px] shrink-0 rounded-[1.2rem] border border-zinc-200/70 bg-zinc-50/80 p-3 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80"
                      >
                        <p className="text-sm font-medium text-zinc-950 dark:text-zinc-50">{project}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-400">Aktif Bağlantı</p>
                      </article>
                    ))}
                  </div>
                </section>
                {isEditing ? (
                  <textarea
                    value={serviceDraft.linkedProjects.join(", ")}
                    onChange={(event) =>
                      setServiceDraft((current) =>
                        current
                          ? {
                              ...current,
                              linkedProjects: event.target.value
                                .split(",")
                                .map((item) => item.trim())
                                .filter(Boolean),
                            }
                          : current,
                      )
                    }
                    className="w-full rounded-[1.2rem] border border-zinc-200/70 bg-white/85 px-4 py-3 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-900/85"
                    placeholder="Bağlı projeler (virgülle ayır)"
                  />
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
