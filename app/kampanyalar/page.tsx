"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronsUpDown,
  CircleDot,
  Eye,
  LayoutGrid,
  Music2,
  Play,
  Plus,
  RadioTower,
  Sparkles,
  Users,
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

type CampaignCategory = "Hepsi" | "Marka Lansmanı" | "Influencer İş Birliği" | "Performans";
type CampaignStatus = "Hazırlık" | "Yayında" | "Optimizasyon";
type Platform = "Instagram" | "TikTok" | "YouTube";

type CampaignEntry = {
  id: string;
  name: string;
  category: Exclude<CampaignCategory, "Hepsi">;
  status: CampaignStatus;
  summary: string;
  launchDate: string;
  targetAudience: string;
  platforms: Platform[];
  budget: number;
  reach: string;
  socialLink: string;
  linkedTalents: string[];
  accent: string;
};

const fluidEase = [0.22, 1, 0.36, 1] as const;
const categories: CampaignCategory[] = ["Hepsi", "Marka Lansmanı", "Influencer İş Birliği", "Performans"];
const platformPool: Platform[] = ["Instagram", "TikTok", "YouTube"];

const initialCampaigns: CampaignEntry[] = [
  {
    id: "northstar-ss26",
    name: "Northstar Beauty SS26",
    category: "Marka Lansmanı",
    status: "Yayında",
    summary: "Yeni sezon lansmanı için creator yayınları, PR dağıtımı ve performans akışı paralel ilerliyor.",
    launchDate: "12 Mayıs 2026",
    targetAudience: "18-27 / Moda & Beauty",
    platforms: ["Instagram", "TikTok", "YouTube"],
    budget: 840000,
    reach: "34.2M erişim",
    socialLink: "https://instagram.com/northstarbeauty",
    linkedTalents: ["Selin Aras", "Mina Kurt", "Fatih Kaya"],
    accent: "from-zinc-200 via-white to-zinc-100 dark:from-zinc-800 dark:via-zinc-950 dark:to-zinc-900",
  },
  {
    id: "atlas-cityflow",
    name: "Atlas Mobility #CityFlow",
    category: "Performans",
    status: "Optimizasyon",
    summary: "Kısa video kreatifleri ve lead toplama akışları haftalık ROAS hedeflerine göre optimize ediliyor.",
    launchDate: "17 Mayıs 2026",
    targetAudience: "24-38 / Kentli Profesyonel",
    platforms: ["Instagram", "YouTube"],
    budget: 520000,
    reach: "19.8M erişim",
    socialLink: "https://youtube.com/@atlasmobility",
    linkedTalents: ["Demir Soydan", "Duru Eren"],
    accent: "from-zinc-300 via-zinc-100 to-white dark:from-zinc-700 dark:via-zinc-900 dark:to-zinc-950",
  },
  {
    id: "helio-challenge",
    name: "Helio Creator Challenge",
    category: "Influencer İş Birliği",
    status: "Hazırlık",
    summary: "Teknoloji odaklı challenge kurgusu için creator shortlist, içerik scriptleri ve yayın planı hazırlanıyor.",
    launchDate: "24 Mayıs 2026",
    targetAudience: "19-30 / Teknoloji Meraklısı",
    platforms: ["TikTok", "YouTube"],
    budget: 410000,
    reach: "12.4M hedef erişim",
    socialLink: "https://tiktok.com/@heliolabs",
    linkedTalents: ["Selin Aras", "Emre Çetin"],
    accent: "from-zinc-100 via-white to-zinc-300 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-700",
  },
  {
    id: "canvas-v1",
    name: "Canvas AI V1 Duyuru",
    category: "Marka Lansmanı",
    status: "Yayında",
    summary: "Ürün konumlandırması, short video dağıtımı ve topluluk yönetimi tek kampanya çatısında çalışıyor.",
    launchDate: "3 Mayıs 2026",
    targetAudience: "22-34 / Dijital Üreticiler",
    platforms: ["Instagram", "TikTok"],
    budget: 360000,
    reach: "9.6M erişim",
    socialLink: "https://instagram.com/canvasai",
    linkedTalents: ["Mina Kurt", "Ali Tümer"],
    accent: "from-white via-zinc-100 to-zinc-200 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-800",
  },
];

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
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

function statusClassName(status: CampaignStatus) {
  if (status === "Yayında") {
    return "border-emerald-200/70 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/45 dark:text-emerald-200";
  }
  if (status === "Hazırlık") {
    return "border-amber-200/70 bg-amber-50 text-zinc-700 dark:border-amber-900/70 dark:bg-amber-950/45 dark:text-amber-100";
  }
  return "border-zinc-200/70 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300";
}

function StatusIcon({ status }: { status: CampaignStatus }) {
  if (status === "Yayında") return <RadioTower strokeWidth={1.2} className="size-4" />;
  if (status === "Hazırlık") return <CircleDot strokeWidth={1.2} className="size-4" />;
  return <Eye strokeWidth={1.2} className="size-4" />;
}

function formatTRY(value: number) {
  return `${new Intl.NumberFormat("tr-TR").format(value)} ₺`;
}

function PlatformTag({ platform }: { platform: Platform }) {
  if (platform === "Instagram") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/70 bg-white px-2.5 py-1 text-xs text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
        <Camera strokeWidth={1.2} className="size-3.5" />
        Instagram
      </span>
    );
  }
  if (platform === "YouTube") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/70 bg-white px-2.5 py-1 text-xs text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
        <Play strokeWidth={1.2} className="size-3.5" />
        YouTube
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/70 bg-white px-2.5 py-1 text-xs text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
      <Music2 strokeWidth={1.2} className="size-3.5" />
      TikTok
    </span>
  );
}

export default function CampaignsPage() {
  const [activeCategory, setActiveCategory] = useState<CampaignCategory>("Hepsi");
  const [rows, setRows] = useState<CampaignEntry[]>(initialCampaigns);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<Exclude<CampaignCategory, "Hepsi">>("Marka Lansmanı");
  const [status, setStatus] = useState<CampaignStatus>("Hazırlık");
  const [launchDate, setLaunchDate] = useState(new Date().toISOString().slice(0, 10));
  const [targetAudience, setTargetAudience] = useState("");
  const [budget, setBudget] = useState("");
  const [socialLink, setSocialLink] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(["Instagram"]);
  const [isPlatformPopoverOpen, setIsPlatformPopoverOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editDraft, setEditDraft] = useState<CampaignEntry | null>(null);

  const visibleCampaigns = useMemo(
    () => (activeCategory === "Hepsi" ? rows : rows.filter((campaign) => campaign.category === activeCategory)),
    [activeCategory, rows],
  );

  const selectedCampaign = useMemo(
    () => rows.find((campaign) => campaign.id === selectedCampaignId) ?? null,
    [rows, selectedCampaignId],
  );

  useEffect(() => {
    setIsEditing(false);
    setEditDraft(selectedCampaign ? { ...selectedCampaign } : null);
  }, [selectedCampaignId, selectedCampaign]);

  const handlePlatformToggle = (platform: Platform) => {
    setSelectedPlatforms((current) => {
      if (current.includes(platform)) {
        return current.length === 1 ? current : current.filter((item) => item !== platform);
      }
      return [...current, platform];
    });
  };

  const handleCreateCampaign = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !targetAudience.trim() || !budget.trim()) return;

    const numericBudget = Number(budget.replace(/[^\d]/g, ""));
    if (!numericBudget || Number.isNaN(numericBudget)) return;

    const formattedLaunchDate = new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(launchDate));

    const createdCampaign: CampaignEntry = {
      id: `${name.toLocaleLowerCase("tr-TR").replace(/\s+/g, "-")}-${Date.now()}`,
      name: name.trim(),
      category,
      status,
      summary: `${name.trim()} kampanyası için içerik yayını, influencer koordinasyonu ve medya optimizasyonu başlatıldı.`,
      launchDate: formattedLaunchDate,
      targetAudience: targetAudience.trim(),
      platforms: selectedPlatforms,
      budget: numericBudget,
      reach: "6.4M hedef erişim",
      socialLink: socialLink.trim() || "https://instagram.com",
      linkedTalents: ["Mina Kurt", "Selin Aras"],
      accent: "from-zinc-100 via-white to-zinc-300 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-700",
    };

    setRows((current) => [createdCampaign, ...current]);
    setName("");
    setCategory("Marka Lansmanı");
    setStatus("Hazırlık");
    setLaunchDate(new Date().toISOString().slice(0, 10));
    setTargetAudience("");
    setBudget("");
    setSocialLink("");
    setSelectedPlatforms(["Instagram"]);
    setIsPlatformPopoverOpen(false);
    setIsCreateOpen(false);
  };

  const handleSaveEdit = () => {
    if (!selectedCampaignId || !editDraft) return;
    setRows((current) => current.map((item) => (item.id === selectedCampaignId ? editDraft : item)));
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditDraft(selectedCampaign ? { ...selectedCampaign } : null);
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
        className="flex flex-col gap-5 rounded-[2rem] border border-zinc-200/60 bg-white/86 p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/86 sm:p-6 lg:flex-row lg:items-end lg:justify-between xl:p-8"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
            MF Digital / Kampanya Operasyonu
          </p>
          <h1 className="mt-3 text-3xl font-normal tracking-normal text-zinc-950 dark:text-zinc-50 md:text-5xl xl:text-6xl">
            Kampanyalar
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500 dark:text-zinc-400 sm:text-base">
            Sosyal medya, influencer ve PR kampanyalarının canlı yayın takvimi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-3 rounded-[1.35rem] border border-zinc-200/70 bg-zinc-50 px-4 py-3 text-sm text-zinc-600 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            <LayoutGrid strokeWidth={1.2} className="size-4" />
            {visibleCampaigns.length} aktif kampanya
          </div>

          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[1.2rem] border border-zinc-950 bg-zinc-950 px-4 text-sm font-medium text-zinc-50 transition-colors duration-300 hover:bg-zinc-800 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Plus strokeWidth={1.3} className="size-4" />
                Kampanya Ekle
              </button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Yeni Kampanya Ekle</DialogTitle>
                <DialogDescription>
                  Kampanya bütçesi, platform planı ve sosyal medya linkleriyle yayını başlat.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleCreateCampaign} className="mt-6 space-y-4">
                <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Kampanya Adı</span>
                  <input
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                    placeholder="Örn. Summer Glow Creator Burst"
                  />
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Kategori</span>
                    <select
                      value={category}
                      onChange={(event) => setCategory(event.target.value as Exclude<CampaignCategory, "Hepsi">)}
                      className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                    >
                      <option value="Marka Lansmanı">Marka Lansmanı</option>
                      <option value="Influencer İş Birliği">Influencer İş Birliği</option>
                      <option value="Performans">Performans</option>
                    </select>
                  </label>

                  <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Durum</span>
                    <select
                      value={status}
                      onChange={(event) => setStatus(event.target.value as CampaignStatus)}
                      className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                    >
                      <option value="Hazırlık">Hazırlık</option>
                      <option value="Yayında">Yayında</option>
                      <option value="Optimizasyon">Optimizasyon</option>
                    </select>
                  </label>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Yayın Tarihi</span>
                    <input
                      type="date"
                      required
                      value={launchDate}
                      onChange={(event) => setLaunchDate(event.target.value)}
                      className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                    />
                  </label>

                  <div className="rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Platformlar</span>
                    <Popover open={isPlatformPopoverOpen} onOpenChange={setIsPlatformPopoverOpen}>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          className="mt-3 flex h-11 w-full items-center justify-between rounded-[1rem] border border-zinc-200/70 bg-white px-3 text-sm text-zinc-600 transition-colors duration-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                        >
                          <span className="truncate">{selectedPlatforms.join(", ")}</span>
                          <ChevronsUpDown strokeWidth={1.2} className="size-4 shrink-0 text-zinc-400" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent align="start" className="w-[280px] p-2">
                        <div className="space-y-1">
                          {platformPool.map((platform) => {
                            const selected = selectedPlatforms.includes(platform);
                            return (
                              <button
                                key={platform}
                                type="button"
                                onClick={() => handlePlatformToggle(platform)}
                                className={`flex w-full items-center justify-between rounded-[0.9rem] px-3 py-2 text-sm transition-colors duration-200 ${
                                  selected
                                    ? "bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                }`}
                              >
                                <span>{platform}</span>
                                <span className="text-xs uppercase tracking-[0.2em]">{selected ? "SEÇİLİ" : ""}</span>
                              </button>
                            );
                          })}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Hedef Kitle</span>
                  <input
                    required
                    value={targetAudience}
                    onChange={(event) => setTargetAudience(event.target.value)}
                    className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                    placeholder="Örn. 20-32 / Fitness & Lifestyle"
                  />
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Kampanya Bütçesi</span>
                    <div className="mt-3 flex items-center gap-2 text-sm text-zinc-950 dark:text-zinc-50">
                      <span className="text-zinc-500 dark:text-zinc-400">₺</span>
                      <input
                        required
                        inputMode="numeric"
                        value={budget}
                        onChange={(event) => setBudget(event.target.value)}
                        className="w-full bg-transparent text-sm outline-none"
                        placeholder="0"
                      />
                    </div>
                  </label>

                  <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Sosyal Medya Linki</span>
                    <input
                      value={socialLink}
                      onChange={(event) => setSocialLink(event.target.value)}
                      className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                      placeholder="https://instagram.com/..."
                    />
                  </label>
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
                    Kampanyayı Oluştur
                  </button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </motion.header>

      <motion.div
        variants={fadeUp}
        className="mt-5 flex flex-col gap-3 rounded-[1.6rem] border border-zinc-200/60 bg-white/76 p-3 backdrop-blur-md transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/76 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-2 px-1 text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">
          <Sparkles strokeWidth={1.2} className="size-4" />
          Kategoriler
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((item) => {
            const isActive = activeCategory === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setActiveCategory(item)}
                className={`h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                    : "border-zinc-200/70 bg-white text-zinc-500 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.section
        layout
        variants={staggerContainer}
        className="mt-5 grid auto-rows-[minmax(300px,auto)] grid-cols-1 gap-4 md:grid-cols-6 xl:grid-cols-12"
      >
        <AnimatePresence mode="popLayout">
          {visibleCampaigns.map((campaign, index) => (
            <motion.button
              layout
              key={campaign.id}
              type="button"
              onClick={() => setSelectedCampaignId(campaign.id)}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: 12, filter: "blur(8px)", transition: { duration: 0.2 } }}
              whileHover={{ y: -4, scale: 1.006 }}
              transition={{ duration: 0.35, ease: fluidEase }}
              className={cardClassName(
                `group overflow-hidden p-4 text-left sm:p-5 md:col-span-3 ${
                  index % 3 === 0 ? "xl:col-span-7" : "xl:col-span-5"
                }`,
              )}
            >
              <div className="flex h-full flex-col gap-5">
                <div className="relative min-h-[220px] overflow-hidden rounded-[1.55rem] border border-zinc-200/70 bg-zinc-50 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${campaign.accent}`}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.55, ease: fluidEase }}
                  />
                  <div className="absolute inset-5 border border-zinc-950/10 dark:border-white/10" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                    <span className="rounded-full border border-white/70 bg-white/80 px-3 py-1.5 text-xs font-medium text-zinc-600 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
                      {campaign.category}
                    </span>
                    <span className="rounded-full border border-white/70 bg-white/80 p-2 text-zinc-950 backdrop-blur-md transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-50">
                      <ArrowUpRight strokeWidth={1.2} className="size-4" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">
                          Yayın Tarihi / {campaign.launchDate}
                        </p>
                        <h2 className="mt-3 text-2xl font-medium tracking-normal text-zinc-950 dark:text-zinc-50 md:text-3xl">
                          {campaign.name}
                        </h2>
                      </div>
                      <span
                        className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-500 ${statusClassName(
                          campaign.status,
                        )}`}
                      >
                        <StatusIcon status={campaign.status} />
                        {campaign.status}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-zinc-500 dark:text-zinc-400">{campaign.summary}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap gap-2">
                        {campaign.platforms.map((platform) => (
                          <PlatformTag key={`${campaign.id}-${platform}`} platform={platform} />
                        ))}
                      </div>
                      <span className="text-sm text-zinc-500 dark:text-zinc-400 sm:text-right">{campaign.reach}</span>
                    </div>

                    <div className="rounded-[1rem] border border-zinc-200/70 bg-zinc-50/80 px-3 py-3 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Hedef Kitle</span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">{formatTRY(campaign.budget)}</span>
                      </div>
                      <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{campaign.targetAudience}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>

        <motion.article
          variants={fadeUp}
          className={cardClassName("col-span-full w-full bg-zinc-950 p-8 text-zinc-50 dark:border-zinc-900 md:p-12 lg:p-16")}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">Kampanya Ritmi</p>
            <CheckCircle2 strokeWidth={1.2} className="size-5 text-zinc-300" />
          </div>
          <div className="mt-10 max-w-5xl">
            <p className="break-words hyphens-auto text-4xl font-medium leading-tight tracking-tighter md:text-5xl lg:text-6xl">
              23 aktif kampanya, 42 creator yayın hattı.
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              Instagram, TikTok ve YouTube dağıtımları aynı panelde planlanıyor; hedef kitle ve bütçe
              optimizasyonu günlük güncelleniyor.
            </p>
          </div>
        </motion.article>
      </motion.section>

      <Dialog
        open={selectedCampaign !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedCampaignId(null);
            setIsEditing(false);
            setEditDraft(null);
          }
        }}
      >
        <DialogContent className="w-[min(94vw,980px)] p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>
              {selectedCampaign ? `${selectedCampaign.name} Kampanya Detayı` : "Kampanya Detayı"}
            </DialogTitle>
          </DialogHeader>

          {selectedCampaign ? (
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="max-h-[86vh] overflow-y-auto"
            >
              <div className="border-b border-zinc-200/70 px-6 py-6 transition-colors duration-300 dark:border-zinc-800 sm:px-8">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">
                  {isEditing ? "Kampanya Düzenleme" : selectedCampaign.category}
                </p>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <motion.div layout className="w-full max-w-xl">
                    <AnimatePresence mode="wait" initial={false}>
                      {isEditing && editDraft ? (
                        <motion.input
                          key="campaign-edit-name"
                          value={editDraft.name}
                          onChange={(event) => setEditDraft({ ...editDraft, name: event.target.value })}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="h-12 w-full rounded-[1rem] border border-zinc-200/70 bg-zinc-50 px-3 text-lg text-zinc-950 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
                        />
                      ) : (
                        <motion.h2
                          key="campaign-view-name"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="text-3xl font-medium tracking-normal text-zinc-950 dark:text-zinc-50 sm:text-4xl"
                        >
                          {selectedCampaign.name}
                        </motion.h2>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  <div className="flex items-center gap-2">
                    {isEditing && editDraft ? (
                      <select
                        value={editDraft.status}
                        onChange={(event) =>
                          setEditDraft({ ...editDraft, status: event.target.value as CampaignStatus })
                        }
                        className="h-9 rounded-full border border-zinc-200/70 bg-white px-3 text-xs font-medium text-zinc-700 outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                      >
                        <option value="Hazırlık">Hazırlık</option>
                        <option value="Yayında">Yayında</option>
                        <option value="Optimizasyon">Optimizasyon</option>
                      </select>
                    ) : (
                      <span
                        className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-500 ${statusClassName(
                          selectedCampaign.status,
                        )}`}
                      >
                        <StatusIcon status={selectedCampaign.status} />
                        {selectedCampaign.status}
                      </span>
                    )}

                    {isEditing ? (
                      <>
                        <button
                          type="button"
                          onClick={handleCancelEdit}
                          className="h-9 rounded-full border border-zinc-200/70 bg-white px-3 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          İptal
                        </button>
                        <button
                          type="button"
                          onClick={handleSaveEdit}
                          className="h-9 rounded-full border border-zinc-950 bg-zinc-950 px-3 text-xs font-medium text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                        >
                          Kaydet
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsEditing(true)}
                        className="h-9 rounded-full border border-zinc-200/70 bg-white px-3 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        Düzenle
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 bg-zinc-50/50 px-6 py-6 transition-colors duration-300 dark:bg-zinc-950/45 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
                <section className="rounded-[1.6rem] border border-zinc-200/70 bg-white/85 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-900/85 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">
                    <CalendarDays strokeWidth={1.2} className="size-4" />
                    Yayın Bilgisi
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-[1rem] border border-zinc-200/70 bg-zinc-50 px-3 py-3 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950">
                      <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Yayın Tarihi</p>
                      {isEditing && editDraft ? (
                        <input
                          value={editDraft.launchDate}
                          onChange={(event) => setEditDraft({ ...editDraft, launchDate: event.target.value })}
                          className="mt-1 w-full bg-transparent text-sm text-zinc-700 outline-none dark:text-zinc-300"
                        />
                      ) : (
                        <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{selectedCampaign.launchDate}</p>
                      )}
                    </div>
                    <div className="rounded-[1rem] border border-zinc-200/70 bg-zinc-50 px-3 py-3 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950">
                      <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Hedef Kitle</p>
                      {isEditing && editDraft ? (
                        <input
                          value={editDraft.targetAudience}
                          onChange={(event) => setEditDraft({ ...editDraft, targetAudience: event.target.value })}
                          className="mt-1 w-full bg-transparent text-sm text-zinc-700 outline-none dark:text-zinc-300"
                        />
                      ) : (
                        <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{selectedCampaign.targetAudience}</p>
                      )}
                    </div>
                    <div className="rounded-[1rem] border border-zinc-200/70 bg-zinc-50 px-3 py-3 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950">
                      <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Sosyal Link</p>
                      {isEditing && editDraft ? (
                        <input
                          value={editDraft.socialLink}
                          onChange={(event) => setEditDraft({ ...editDraft, socialLink: event.target.value })}
                          className="mt-1 w-full bg-transparent text-sm text-zinc-700 outline-none dark:text-zinc-300"
                        />
                      ) : (
                        <a
                          href={selectedCampaign.socialLink}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-flex items-center gap-2 text-sm text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100"
                        >
                          {selectedCampaign.socialLink}
                          <ArrowUpRight strokeWidth={1.2} className="size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </section>

                <section className="rounded-[1.6rem] border border-zinc-900 bg-zinc-950 p-4 text-zinc-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-300 dark:border-zinc-900 sm:p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">Bütçe & Erişim</p>
                  <div className="mt-4">
                    {isEditing && editDraft ? (
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-zinc-400">₺</span>
                        <input
                          inputMode="numeric"
                          value={String(editDraft.budget)}
                          onChange={(event) =>
                            setEditDraft({
                              ...editDraft,
                              budget: Number(event.target.value.replace(/[^\d]/g, "")) || 0,
                            })
                          }
                          className="w-full bg-transparent text-3xl font-medium tracking-normal outline-none"
                        />
                      </div>
                    ) : (
                      <p className="text-3xl font-medium tracking-normal">{formatTRY(selectedCampaign.budget)}</p>
                    )}
                    <p className="mt-1 text-sm text-zinc-400">Kampanya Bütçesi</p>
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    {isEditing && editDraft ? (
                      <input
                        value={editDraft.reach}
                        onChange={(event) => setEditDraft({ ...editDraft, reach: event.target.value })}
                        className="w-full bg-transparent text-xl font-medium outline-none"
                      />
                    ) : (
                      <p className="text-xl font-medium">{selectedCampaign.reach}</p>
                    )}
                    <p className="mt-1 text-sm text-zinc-400">Toplam Etkileşim / Erişim</p>
                  </div>
                </section>

                <section className="rounded-[1.6rem] border border-zinc-200/70 bg-white/85 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-900/85 sm:p-5 lg:col-span-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">Platformlar & Creator Ekibi</p>
                    <Users strokeWidth={1.2} className="size-4 text-zinc-500 dark:text-zinc-400" />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {(isEditing && editDraft ? editDraft.platforms : selectedCampaign.platforms).map((platform) => (
                      <PlatformTag key={`${selectedCampaign.id}-detail-${platform}`} platform={platform} />
                    ))}
                  </div>

                  {isEditing && editDraft ? (
                    <textarea
                      value={editDraft.linkedTalents.join(", ")}
                      onChange={(event) =>
                        setEditDraft({
                          ...editDraft,
                          linkedTalents: event.target.value
                            .split(",")
                            .map((item) => item.trim())
                            .filter(Boolean),
                        })
                      }
                      className="mt-5 min-h-[86px] w-full resize-none rounded-[1rem] border border-zinc-200/70 bg-zinc-50 px-3 py-2 text-sm text-zinc-700 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    />
                  ) : (
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {selectedCampaign.linkedTalents.map((talent) => (
                        <div
                          key={`${selectedCampaign.id}-${talent}`}
                          className="rounded-[1rem] border border-zinc-200/70 bg-zinc-50 px-3 py-2 text-sm text-zinc-700 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                        >
                          {talent}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </motion.div>
          ) : null}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
