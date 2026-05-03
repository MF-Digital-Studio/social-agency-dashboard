"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Camera,
  ChevronsUpDown,
  Music2,
  Play,
  Plus,
  Search,
  ShieldCheck,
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

type PortfolioTab = "markalar" | "yetenekler";
type FinancialHealth = "Sorunsuz" | "Gecikmiş Ödeme";
type TalentCategory = "Moda" | "Teknoloji" | "Yaşam Tarzı" | "Oyun" | "Güzellik";
type Platform = "Instagram" | "TikTok" | "YouTube";

type BrandEntry = {
  id: string;
  name: string;
  industry: string;
  activeCampaigns: number;
  monthlyBudget: number;
  financialHealth: FinancialHealth;
  contact: string;
  socialLink: string;
};

type TalentEntry = {
  id: string;
  name: string;
  category: TalentCategory;
  followers: number;
  platforms: Platform[];
  avgEngagementRate: string;
  socialLink: string;
};

const fluidEase = [0.22, 1, 0.36, 1] as const;
const platformPool: Platform[] = ["Instagram", "TikTok", "YouTube"];

const initialBrands: BrandEntry[] = [
  {
    id: "northstar-beauty",
    name: "Northstar Beauty",
    industry: "Kozmetik",
    activeCampaigns: 4,
    monthlyBudget: 840000,
    financialHealth: "Sorunsuz",
    contact: "Mina Kurt",
    socialLink: "https://instagram.com/northstarbeauty",
  },
  {
    id: "atlas-mobility",
    name: "Atlas Mobility",
    industry: "Mobilite",
    activeCampaigns: 3,
    monthlyBudget: 520000,
    financialHealth: "Sorunsuz",
    contact: "Demir Soydan",
    socialLink: "https://youtube.com/@atlasmobility",
  },
  {
    id: "lumen-health",
    name: "Lumen Sağlık",
    industry: "Sağlık",
    activeCampaigns: 2,
    monthlyBudget: 310000,
    financialHealth: "Gecikmiş Ödeme",
    contact: "Emre Çetin",
    socialLink: "https://instagram.com/lumensaglik",
  },
];

const initialTalents: TalentEntry[] = [
  {
    id: "selin-aras",
    name: "Selin Aras",
    category: "Moda",
    followers: 1240000,
    platforms: ["Instagram", "TikTok"],
    avgEngagementRate: "%4,8",
    socialLink: "https://instagram.com/selinaras",
  },
  {
    id: "fatih-kaya",
    name: "Fatih Kaya",
    category: "Teknoloji",
    followers: 870000,
    platforms: ["YouTube", "TikTok"],
    avgEngagementRate: "%5,2",
    socialLink: "https://youtube.com/@fatihkaya",
  },
  {
    id: "derin-sahin",
    name: "Derin Şahin",
    category: "Güzellik",
    followers: 640000,
    platforms: ["Instagram", "YouTube"],
    avgEngagementRate: "%4,1",
    socialLink: "https://instagram.com/derinsahin",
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

function formatTRY(value: number) {
  return `${new Intl.NumberFormat("tr-TR").format(value)} ₺`;
}

function formatFollowers(value: number) {
  return new Intl.NumberFormat("tr-TR").format(value);
}

function healthClassName(health: FinancialHealth) {
  if (health === "Sorunsuz") {
    return "border-emerald-200/70 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200";
  }
  return "border-rose-200/70 bg-rose-50 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200";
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

export default function ClientsPage() {
  const [activeTab, setActiveTab] = useState<PortfolioTab>("markalar");
  const [searchTerm, setSearchTerm] = useState("");
  const [brands, setBrands] = useState<BrandEntry[]>(initialBrands);
  const [talents, setTalents] = useState<TalentEntry[]>(initialTalents);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createType, setCreateType] = useState<PortfolioTab>("markalar");
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [contact, setContact] = useState("");
  const [budget, setBudget] = useState("");
  const [talentCategory, setTalentCategory] = useState<TalentCategory>("Moda");
  const [followers, setFollowers] = useState("");
  const [socialLink, setSocialLink] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(["Instagram"]);
  const [isPlatformPopoverOpen, setIsPlatformPopoverOpen] = useState(false);

  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [selectedTalentId, setSelectedTalentId] = useState<string | null>(null);
  const [isBrandEditing, setIsBrandEditing] = useState(false);
  const [isTalentEditing, setIsTalentEditing] = useState(false);
  const [brandDraft, setBrandDraft] = useState<BrandEntry | null>(null);
  const [talentDraft, setTalentDraft] = useState<TalentEntry | null>(null);

  const filteredBrands = useMemo(() => {
    const normalized = searchTerm.trim().toLocaleLowerCase("tr-TR");
    return brands.filter((brand) => {
      if (!normalized) return true;
      return (
        brand.name.toLocaleLowerCase("tr-TR").includes(normalized) ||
        brand.industry.toLocaleLowerCase("tr-TR").includes(normalized)
      );
    });
  }, [brands, searchTerm]);

  const filteredTalents = useMemo(() => {
    const normalized = searchTerm.trim().toLocaleLowerCase("tr-TR");
    return talents.filter((talent) => {
      if (!normalized) return true;
      return (
        talent.name.toLocaleLowerCase("tr-TR").includes(normalized) ||
        talent.category.toLocaleLowerCase("tr-TR").includes(normalized)
      );
    });
  }, [talents, searchTerm]);

  const selectedBrand = useMemo(
    () => brands.find((brand) => brand.id === selectedBrandId) ?? null,
    [brands, selectedBrandId],
  );
  const selectedTalent = useMemo(
    () => talents.find((talent) => talent.id === selectedTalentId) ?? null,
    [talents, selectedTalentId],
  );

  useEffect(() => {
    setIsBrandEditing(false);
    setBrandDraft(selectedBrand);
  }, [selectedBrand]);

  useEffect(() => {
    setIsTalentEditing(false);
    setTalentDraft(selectedTalent);
  }, [selectedTalent]);

  const brandStats = useMemo(() => {
    const totalBudget = brands.reduce((sum, brand) => sum + brand.monthlyBudget, 0);
    return {
      total: brands.length,
      activeContracts: brands.filter((brand) => brand.financialHealth === "Sorunsuz").length,
      avgBudget: Math.round(totalBudget / Math.max(brands.length, 1)),
    };
  }, [brands]);

  const talentStats = useMemo(() => {
    const totalFollowers = talents.reduce((sum, talent) => sum + talent.followers, 0);
    return {
      total: talents.length,
      totalFollowers,
      avgFollowers: Math.round(totalFollowers / Math.max(talents.length, 1)),
    };
  }, [talents]);

  const handleSaveBrand = () => {
    if (!selectedBrandId || !brandDraft) return;
    setBrands((current) =>
      current.map((brand) => (brand.id === selectedBrandId ? { ...brandDraft, id: brand.id } : brand)),
    );
    setIsBrandEditing(false);
  };

  const handleCancelBrandEdit = () => {
    setBrandDraft(selectedBrand);
    setIsBrandEditing(false);
  };

  const handleSaveTalent = () => {
    if (!selectedTalentId || !talentDraft) return;
    setTalents((current) =>
      current.map((talent) =>
        talent.id === selectedTalentId ? { ...talentDraft, id: talent.id } : talent,
      ),
    );
    setIsTalentEditing(false);
  };

  const handleCancelTalentEdit = () => {
    setTalentDraft(selectedTalent);
    setIsTalentEditing(false);
  };

  const handlePlatformToggle = (platform: Platform) => {
    setSelectedPlatforms((current) => {
      if (current.includes(platform)) {
        return current.length === 1 ? current : current.filter((item) => item !== platform);
      }
      return [...current, platform];
    });
  };

  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !socialLink.trim()) return;

    if (createType === "markalar") {
      const numericBudget = Number(budget.replace(/[^\d]/g, ""));
      if (!industry.trim() || !contact.trim() || !numericBudget || Number.isNaN(numericBudget)) return;

      const createdBrand: BrandEntry = {
        id: `${name.toLocaleLowerCase("tr-TR").replace(/\s+/g, "-")}-${Date.now()}`,
        name: name.trim(),
        industry: industry.trim(),
        activeCampaigns: 1,
        monthlyBudget: numericBudget,
        financialHealth: "Sorunsuz",
        contact: contact.trim(),
        socialLink: socialLink.trim(),
      };
      setBrands((current) => [createdBrand, ...current]);
    } else {
      const numericFollowers = Number(followers.replace(/[^\d]/g, ""));
      if (!numericFollowers || Number.isNaN(numericFollowers)) return;

      const createdTalent: TalentEntry = {
        id: `${name.toLocaleLowerCase("tr-TR").replace(/\s+/g, "-")}-${Date.now()}`,
        name: name.trim(),
        category: talentCategory,
        followers: numericFollowers,
        platforms: selectedPlatforms,
        avgEngagementRate: "%4,0",
        socialLink: socialLink.trim(),
      };
      setTalents((current) => [createdTalent, ...current]);
    }

    setName("");
    setIndustry("");
    setContact("");
    setBudget("");
    setTalentCategory("Moda");
    setFollowers("");
    setSocialLink("");
    setSelectedPlatforms(["Instagram"]);
    setIsPlatformPopoverOpen(false);
    setIsCreateOpen(false);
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
              MF Digital / Portfolio
            </p>
            <h1 className="mt-3 text-3xl font-normal tracking-normal text-zinc-950 dark:text-zinc-50 md:text-5xl xl:text-6xl">
              Müşteri Portföyü
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500 dark:text-zinc-400 sm:text-base">
              Marka partnerleri ve ajansın yetenek ağı aynı CRM yüzeyinde yönetiliyor.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-[1.35rem] border border-zinc-200/70 bg-zinc-50 px-4 py-3 text-sm text-zinc-600 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
              <Sparkles strokeWidth={1.2} className="size-4" />
              {activeTab === "markalar" ? `${filteredBrands.length} marka` : `${filteredTalents.length} yetenek`}
            </div>

            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[1.2rem] border border-zinc-950 bg-zinc-950 px-4 text-sm font-medium text-zinc-50 transition-colors duration-300 hover:bg-zinc-800 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <Plus strokeWidth={1.2} className="size-4" />
                  Marka/Yetenek Ekle
                </button>
              </DialogTrigger>

              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{createType === "markalar" ? "Marka Ekle" : "Yetenek Ekle"}</DialogTitle>
                  <DialogDescription>
                    CRM portföyünü marka ya da influencer profiliyle genişlet.
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleCreate} className="mt-6 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setCreateType("markalar")}
                      className={`h-11 rounded-[1rem] border text-sm font-medium transition-colors ${
                        createType === "markalar"
                          ? "border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                          : "border-zinc-200/70 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      }`}
                    >
                      Marka
                    </button>
                    <button
                      type="button"
                      onClick={() => setCreateType("yetenekler")}
                      className={`h-11 rounded-[1rem] border text-sm font-medium transition-colors ${
                        createType === "yetenekler"
                          ? "border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                          : "border-zinc-200/70 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      }`}
                    >
                      Yetenek
                    </button>
                  </div>

                  <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                      {createType === "markalar" ? "Marka Adı" : "Yetenek Adı"}
                    </span>
                    <input
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                      placeholder={createType === "markalar" ? "Örn. Aurora Skin" : "Örn. Derin Şahin"}
                    />
                  </label>

                  {createType === "markalar" ? (
                    <>
                      <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                        <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Sektör</span>
                        <input
                          required
                          value={industry}
                          onChange={(event) => setIndustry(event.target.value)}
                          className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                          placeholder="Örn. Güzellik"
                        />
                      </label>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                          <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Yetkili Kişi</span>
                          <input
                            required
                            value={contact}
                            onChange={(event) => setContact(event.target.value)}
                            className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                            placeholder="Örn. Mina Kurt"
                          />
                        </label>
                        <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                          <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Aylık Bütçe</span>
                          <div className="mt-3 flex items-center gap-2">
                            <span className="text-sm text-zinc-500 dark:text-zinc-400">₺</span>
                            <input
                              required
                              inputMode="numeric"
                              value={budget}
                              onChange={(event) => setBudget(event.target.value)}
                              className="w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                              placeholder="0"
                            />
                          </div>
                        </label>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                          <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Kategori</span>
                          <select
                            value={talentCategory}
                            onChange={(event) => setTalentCategory(event.target.value as TalentCategory)}
                            className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                          >
                            <option value="Moda">Moda</option>
                            <option value="Teknoloji">Teknoloji</option>
                            <option value="Yaşam Tarzı">Yaşam Tarzı</option>
                            <option value="Oyun">Oyun</option>
                            <option value="Güzellik">Güzellik</option>
                          </select>
                        </label>

                        <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                          <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Takipçi Sayısı</span>
                          <input
                            required
                            inputMode="numeric"
                            value={followers}
                            onChange={(event) => setFollowers(event.target.value)}
                            className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                            placeholder="0"
                          />
                        </label>
                      </div>

                      <div className="rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                        <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Platformlar</span>
                        <Popover open={isPlatformPopoverOpen} onOpenChange={setIsPlatformPopoverOpen}>
                          <PopoverTrigger asChild>
                            <button
                              type="button"
                              className="mt-3 flex h-11 w-full items-center justify-between rounded-[1rem] border border-zinc-200/70 bg-white px-3 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                            >
                              <span className="truncate">{selectedPlatforms.join(", ")}</span>
                              <ChevronsUpDown strokeWidth={1.2} className="size-4 text-zinc-400" />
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
                                    className={`flex w-full items-center justify-between rounded-[0.9rem] px-3 py-2 text-sm transition-colors ${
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
                    </>
                  )}

                  <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Sosyal Medya Linki</span>
                    <input
                      required
                      value={socialLink}
                      onChange={(event) => setSocialLink(event.target.value)}
                      className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                      placeholder="https://instagram.com/..."
                    />
                  </label>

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
                      Kaydet
                    </button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </motion.header>

      <motion.section variants={fadeUp} className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {activeTab === "markalar" ? (
          <>
            <article className={cardClassName("p-4 sm:p-5")}>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Toplam Marka</p>
              <p className="mt-3 text-3xl font-medium">{brandStats.total}</p>
            </article>
            <article className={cardClassName("p-4 sm:p-5")}>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Aktif Sözleşmeler</p>
              <p className="mt-3 text-3xl font-medium">{brandStats.activeContracts}</p>
            </article>
            <article className={cardClassName("p-4 sm:p-5")}>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Ortalama Bütçe</p>
              <p className="mt-3 text-3xl font-medium">{formatTRY(brandStats.avgBudget)}</p>
            </article>
          </>
        ) : (
          <>
            <article className={cardClassName("p-4 sm:p-5")}>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Toplam Yetenek</p>
              <p className="mt-3 text-3xl font-medium">{talentStats.total}</p>
            </article>
            <article className={cardClassName("p-4 sm:p-5")}>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Toplam Takipçi</p>
              <p className="mt-3 text-3xl font-medium">{formatFollowers(talentStats.totalFollowers)}</p>
            </article>
            <article className={cardClassName("p-4 sm:p-5")}>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Ortalama Takipçi</p>
              <p className="mt-3 text-3xl font-medium">{formatFollowers(talentStats.avgFollowers)}</p>
            </article>
          </>
        )}
      </motion.section>

      <motion.div
        variants={fadeUp}
        className="mt-5 flex flex-col gap-3 rounded-[1.6rem] border border-zinc-200/60 bg-white/76 p-3 backdrop-blur-md transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/76 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("markalar")}
            className={`h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
              activeTab === "markalar"
                ? "border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                : "border-zinc-200/70 bg-white text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
            }`}
          >
            Markalar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("yetenekler")}
            className={`h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
              activeTab === "yetenekler"
                ? "border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                : "border-zinc-200/70 bg-white text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
            }`}
          >
            Yetenek Ağı
          </button>
        </div>

        <div className="relative w-full sm:max-w-sm">
          <Search
            strokeWidth={1.2}
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
          />
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder={activeTab === "markalar" ? "Marka ara..." : "Yetenek ara..."}
            className="h-11 w-full rounded-[1rem] border border-zinc-200/70 bg-white pl-10 pr-3 text-sm text-zinc-700 outline-none transition-colors duration-500 placeholder:text-zinc-400 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          />
        </div>
      </motion.div>

      <motion.section
        variants={staggerContainer}
        className="mt-5 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 md:grid-cols-6 xl:grid-cols-12"
      >
        <AnimatePresence mode="popLayout">
          {activeTab === "markalar"
            ? filteredBrands.map((brand, index) => (
                <motion.article
                  key={brand.id}
                  layout
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, y: 12, filter: "blur(8px)", transition: { duration: 0.2 } }}
                  whileHover={{ y: -3, scale: 1.004 }}
                  transition={{ duration: 0.35, ease: fluidEase }}
                  className={cardClassName(
                    `group p-4 sm:p-5 md:col-span-3 ${index % 3 === 0 ? "xl:col-span-7" : "xl:col-span-5"}`,
                  )}
                >
                  <div className="flex h-full flex-col gap-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{brand.industry}</p>
                        <h2 className="mt-1 text-2xl font-medium text-zinc-950 dark:text-zinc-50">{brand.name}</h2>
                      </div>
                      <span
                        className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-medium ${healthClassName(
                          brand.financialHealth,
                        )}`}
                      >
                        {brand.financialHealth}
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-[1.1rem] border border-zinc-200/70 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/80">
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Aktif Kampanya</p>
                        <p className="mt-2 text-lg font-medium">{brand.activeCampaigns}</p>
                      </div>
                      <div className="rounded-[1.1rem] border border-zinc-200/70 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/80">
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Aylık Bütçe</p>
                        <p className="mt-2 text-lg font-medium">{formatTRY(brand.monthlyBudget)}</p>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between rounded-[1.2rem] border border-zinc-200/70 bg-white/85 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-900/85">
                      <p className="text-sm text-zinc-600 dark:text-zinc-300">{brand.contact}</p>
                      <button
                        type="button"
                        onClick={() => setSelectedBrandId(brand.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-200/70 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                      >
                        Detay
                        <ArrowUpRight strokeWidth={1.2} className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))
            : filteredTalents.map((talent, index) => (
                <motion.article
                  key={talent.id}
                  layout
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, y: 12, filter: "blur(8px)", transition: { duration: 0.2 } }}
                  whileHover={{ y: -3, scale: 1.004 }}
                  transition={{ duration: 0.35, ease: fluidEase }}
                  className={cardClassName(
                    `group p-4 sm:p-5 md:col-span-3 ${index % 3 === 0 ? "xl:col-span-7" : "xl:col-span-5"}`,
                  )}
                >
                  <div className="flex h-full flex-col gap-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{talent.category}</p>
                      <h2 className="mt-1 text-2xl font-medium text-zinc-950 dark:text-zinc-50">{talent.name}</h2>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-[1.1rem] border border-zinc-200/70 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/80">
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Takipçi Sayısı</p>
                        <p className="mt-2 text-lg font-medium">{formatFollowers(talent.followers)}</p>
                      </div>
                      <div className="rounded-[1.1rem] border border-zinc-200/70 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/80">
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Etkileşim Oranı</p>
                        <p className="mt-2 text-lg font-medium">{talent.avgEngagementRate}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {talent.platforms.map((platform) => (
                        <PlatformTag key={`${talent.id}-${platform}`} platform={platform} />
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between rounded-[1.2rem] border border-zinc-200/70 bg-white/85 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-900/85">
                      <p className="text-sm text-zinc-600 dark:text-zinc-300">Yetenek Profili</p>
                      <button
                        type="button"
                        onClick={() => setSelectedTalentId(talent.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-200/70 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                      >
                        Detay
                        <ArrowUpRight strokeWidth={1.2} className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
        </AnimatePresence>

        <motion.article
          variants={fadeUp}
          className={cardClassName(
            "col-span-full w-full border-zinc-900 bg-zinc-950 p-8 text-zinc-50 dark:border-zinc-900 md:p-12 lg:p-16",
          )}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Portföy Sağlığı</p>
            <ShieldCheck strokeWidth={1.2} className="size-5 text-zinc-300" />
          </div>
          <div className="mt-10 max-w-5xl">
            <p className="break-words hyphens-auto text-4xl font-medium leading-tight tracking-tighter md:text-5xl lg:text-6xl">
              Marka bütçeleri ve yetenek erişimi haftalık olarak aynı ritimde optimize ediliyor.
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              Kampanya eşleşmeleri; sektör, takipçi profili ve platform performansına göre yeniden
              dengeleniyor.
            </p>
          </div>
        </motion.article>
      </motion.section>

      <Dialog
        open={selectedBrand !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedBrandId(null);
            setIsBrandEditing(false);
            setBrandDraft(null);
          }
        }}
      >
        <DialogContent className="w-[min(94vw,900px)] p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>{selectedBrand ? `${selectedBrand.name} Marka Detayı` : "Marka Detayı"}</DialogTitle>
          </DialogHeader>
          {selectedBrand && brandDraft ? (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, ease: fluidEase }}
              className="max-h-[86vh] overflow-y-auto p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  {isBrandEditing ? (
                    <div className="space-y-3">
                      <input
                        value={brandDraft.name}
                        onChange={(event) =>
                          setBrandDraft((current) => (current ? { ...current, name: event.target.value } : current))
                        }
                        className="w-full border-b border-zinc-300 bg-transparent pb-2 text-4xl font-medium text-zinc-950 outline-none dark:border-zinc-700 dark:text-zinc-50"
                      />
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          value={brandDraft.industry}
                          onChange={(event) =>
                            setBrandDraft((current) =>
                              current ? { ...current, industry: event.target.value } : current,
                            )
                          }
                          className="rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                          placeholder="Sektör"
                        />
                        <input
                          value={brandDraft.contact}
                          onChange={(event) =>
                            setBrandDraft((current) =>
                              current ? { ...current, contact: event.target.value } : current,
                            )
                          }
                          className="rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                          placeholder="Yetkili"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">{brandDraft.industry}</p>
                      <h2 className="mt-2 text-4xl font-medium text-zinc-950 dark:text-zinc-50">{brandDraft.name}</h2>
                      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Yetkili: {brandDraft.contact}</p>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {isBrandEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={handleSaveBrand}
                        className="rounded-full border border-zinc-950 bg-zinc-950 px-4 py-2 text-xs font-medium text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                      >
                        Kaydet
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelBrandEdit}
                        className="rounded-full border border-zinc-200/80 bg-white/90 px-4 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        İptal
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsBrandEditing(true)}
                      className="rounded-full border border-zinc-200/80 bg-white/90 px-4 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      Düzenle
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <article className="rounded-[1.4rem] border border-zinc-900 bg-zinc-950 p-4 text-zinc-50">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Aylık Bütçe</p>
                  {isBrandEditing ? (
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xl">₺</span>
                      <input
                        value={String(brandDraft.monthlyBudget)}
                        onChange={(event) =>
                          setBrandDraft((current) =>
                            current
                              ? { ...current, monthlyBudget: Number(event.target.value.replace(/[^\d]/g, "")) || 0 }
                              : current,
                          )
                        }
                        className="w-full bg-transparent text-3xl font-medium outline-none"
                      />
                    </div>
                  ) : (
                    <p className="mt-2 text-3xl font-medium">{formatTRY(brandDraft.monthlyBudget)}</p>
                  )}
                </article>
                <article className="rounded-[1.4rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Finansal Sağlık</p>
                  {isBrandEditing ? (
                    <select
                      value={brandDraft.financialHealth}
                      onChange={(event) =>
                        setBrandDraft((current) =>
                          current
                            ? { ...current, financialHealth: event.target.value as FinancialHealth }
                            : current,
                        )
                      }
                      className="mt-2 w-full rounded-xl border border-zinc-200/70 bg-white/80 px-3 py-2 text-xs outline-none dark:border-zinc-800 dark:bg-zinc-900/80"
                    >
                      <option value="Sorunsuz">Sorunsuz</option>
                      <option value="Gecikmiş Ödeme">Gecikmiş Ödeme</option>
                    </select>
                  ) : (
                    <span className={`mt-2 inline-flex rounded-full border px-3 py-1 text-xs ${healthClassName(brandDraft.financialHealth)}`}>
                      {brandDraft.financialHealth}
                    </span>
                  )}
                </article>
              </div>

              {isBrandEditing ? (
                <input
                  value={brandDraft.socialLink}
                  onChange={(event) =>
                    setBrandDraft((current) => (current ? { ...current, socialLink: event.target.value } : current))
                  }
                  className="mt-5 w-full rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                  placeholder="Sosyal profil URL"
                />
              ) : (
                <a
                  href={brandDraft.socialLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
                >
                  Sosyal profil: {brandDraft.socialLink}
                  <ArrowUpRight strokeWidth={1.2} className="size-3.5" />
                </a>
              )}
            </motion.div>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog
        open={selectedTalent !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedTalentId(null);
            setIsTalentEditing(false);
            setTalentDraft(null);
          }
        }}
      >
        <DialogContent className="w-[min(94vw,900px)] p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>{selectedTalent ? `${selectedTalent.name} Yetenek Detayı` : "Yetenek Detayı"}</DialogTitle>
          </DialogHeader>
          {selectedTalent && talentDraft ? (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, ease: fluidEase }}
              className="max-h-[86vh] overflow-y-auto p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  {isTalentEditing ? (
                    <div className="space-y-3">
                      <input
                        value={talentDraft.name}
                        onChange={(event) =>
                          setTalentDraft((current) => (current ? { ...current, name: event.target.value } : current))
                        }
                        className="w-full border-b border-zinc-300 bg-transparent pb-2 text-4xl font-medium text-zinc-950 outline-none dark:border-zinc-700 dark:text-zinc-50"
                      />
                      <div className="grid gap-2 sm:grid-cols-2">
                        <select
                          value={talentDraft.category}
                          onChange={(event) =>
                            setTalentDraft((current) =>
                              current ? { ...current, category: event.target.value as TalentCategory } : current,
                            )
                          }
                          className="rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                        >
                          <option value="Moda">Moda</option>
                          <option value="Teknoloji">Teknoloji</option>
                          <option value="Yaşam Tarzı">Yaşam Tarzı</option>
                          <option value="Oyun">Oyun</option>
                          <option value="Güzellik">Güzellik</option>
                        </select>
                        <input
                          value={talentDraft.avgEngagementRate}
                          onChange={(event) =>
                            setTalentDraft((current) =>
                              current ? { ...current, avgEngagementRate: event.target.value } : current,
                            )
                          }
                          className="rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                          placeholder="Etkileşim oranı"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">{talentDraft.category}</p>
                      <h2 className="mt-2 text-4xl font-medium text-zinc-950 dark:text-zinc-50">{talentDraft.name}</h2>
                      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                        Ortalama etkileşim: {talentDraft.avgEngagementRate}
                      </p>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {isTalentEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={handleSaveTalent}
                        className="rounded-full border border-zinc-950 bg-zinc-950 px-4 py-2 text-xs font-medium text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                      >
                        Kaydet
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelTalentEdit}
                        className="rounded-full border border-zinc-200/80 bg-white/90 px-4 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        İptal
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsTalentEditing(true)}
                      className="rounded-full border border-zinc-200/80 bg-white/90 px-4 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      Düzenle
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <article className="rounded-[1.4rem] border border-zinc-900 bg-zinc-950 p-4 text-zinc-50">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Takipçi Sayısı</p>
                  {isTalentEditing ? (
                    <input
                      value={String(talentDraft.followers)}
                      onChange={(event) =>
                        setTalentDraft((current) =>
                          current
                            ? { ...current, followers: Number(event.target.value.replace(/[^\d]/g, "")) || 0 }
                            : current,
                        )
                      }
                      className="mt-2 w-full bg-transparent text-3xl font-medium outline-none"
                    />
                  ) : (
                    <p className="mt-2 text-3xl font-medium">{formatFollowers(talentDraft.followers)}</p>
                  )}
                </article>
                <article className="rounded-[1.4rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Platformlar</p>
                  {isTalentEditing ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {platformPool.map((platform) => {
                        const selected = talentDraft.platforms.includes(platform);
                        return (
                          <button
                            key={`edit-platform-${platform}`}
                            type="button"
                            onClick={() =>
                              setTalentDraft((current) => {
                                if (!current) return current;
                                const exists = current.platforms.includes(platform);
                                return {
                                  ...current,
                                  platforms: exists
                                    ? current.platforms.filter((item) => item !== platform)
                                    : [...current.platforms, platform],
                                };
                              })
                            }
                            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                              selected
                                ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                                : "border-zinc-200/70 bg-white text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                            }`}
                          >
                            {platform}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {talentDraft.platforms.map((platform) => (
                        <PlatformTag key={`${talentDraft.id}-detail-${platform}`} platform={platform} />
                      ))}
                    </div>
                  )}
                </article>
              </div>

              {isTalentEditing ? (
                <input
                  value={talentDraft.socialLink}
                  onChange={(event) =>
                    setTalentDraft((current) => (current ? { ...current, socialLink: event.target.value } : current))
                  }
                  className="mt-5 w-full rounded-xl border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950/80"
                  placeholder="Sosyal profil URL"
                />
              ) : (
                <a
                  href={talentDraft.socialLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
                >
                  Sosyal profil: {talentDraft.socialLink}
                  <ArrowUpRight strokeWidth={1.2} className="size-3.5" />
                </a>
              )}
            </motion.div>
          ) : null}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
