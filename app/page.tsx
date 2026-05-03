"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Camera,
  CircleDot,
  Megaphone,
  Music2,
  Play,
  Sparkles,
  Target,
} from "lucide-react";
import { Line, LineChart, ResponsiveContainer } from "recharts";

const fluidEase = [0.22, 1, 0.36, 1] as const;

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

const overviewStats = [
  {
    label: "Aylık Yönetilen Bütçe",
    value: "3.240.000 ₺",
    note: "Meta, TikTok ve YouTube medya satın alma toplamı",
  },
  {
    label: "Toplam Etkileşim",
    value: "128,4M",
    note: "Yayınlanan kampanyalarda toplam erişim ve etkileşim",
  },
  {
    label: "Aktif Kampanyalar",
    value: "23",
    note: "7 marka için eş zamanlı yürüyen kampanya hattı",
  },
];

const liveCampaignRows = [
  {
    name: "Northstar Beauty SS26 Lansmanı",
    launchDate: "12 Mayıs 2026",
    target: "18-27 / Moda & Beauty",
    status: "Yayında",
    platforms: ["Instagram", "TikTok", "YouTube"],
  },
  {
    name: "Atlas Mobility #CityFlow",
    launchDate: "17 Mayıs 2026",
    target: "24-38 / Kentli Profesyonel",
    status: "Optimizasyon",
    platforms: ["Instagram", "YouTube"],
  },
  {
    name: "Helio Labs Creator Challenge",
    launchDate: "24 Mayıs 2026",
    target: "19-30 / Teknoloji Meraklısı",
    status: "Hazırlık",
    platforms: ["TikTok", "YouTube"],
  },
];

type FinanceOverview = {
  grossRevenue: number;
  changePercent: number;
  commissionRevenue: number;
  pendingCollections: number;
  sparkline: number[];
};

const financeFallback: FinanceOverview = {
  grossRevenue: 1240000,
  changePercent: 12.4,
  commissionRevenue: 318000,
  pendingCollections: 186000,
  sparkline: [168, 172, 164, 181, 176, 189, 194],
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

function statusClassName(status: string) {
  if (status === "Yayında") {
    return "border-emerald-200/70 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/45 dark:text-emerald-200";
  }
  if (status === "Optimizasyon") {
    return "border-zinc-200/70 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200";
  }
  return "border-amber-200/70 bg-amber-50 text-amber-700 dark:border-amber-900/70 dark:bg-amber-950/45 dark:text-amber-200";
}

function PlatformBadge({ platform }: { platform: string }) {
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

function formatTRY(value: number) {
  return `${new Intl.NumberFormat("tr-TR").format(value)} ₺`;
}

export default function Home() {
  const [financeOverview, setFinanceOverview] = useState<FinanceOverview>(financeFallback);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadFinanceOverview = async () => {
      try {
        const response = await fetch("/api/finance", { cache: "no-store" });
        if (!response.ok) return;
        const payload = (await response.json()) as Partial<FinanceOverview>;
        if (!isMounted) return;

        setFinanceOverview({
          grossRevenue: payload.grossRevenue ?? financeFallback.grossRevenue,
          changePercent: payload.changePercent ?? financeFallback.changePercent,
          commissionRevenue: payload.commissionRevenue ?? financeFallback.commissionRevenue,
          pendingCollections: payload.pendingCollections ?? financeFallback.pendingCollections,
          sparkline:
            payload.sparkline && payload.sparkline.length > 0 ? payload.sparkline : financeFallback.sparkline,
        });
      } catch {
        // Keep fallback values silently.
      }
    };

    loadFinanceOverview();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sparklineData = financeOverview.sparkline.map((value, index) => ({
    day: index + 1,
    value,
  }));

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
        <div className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
            MF Digital / Genel Bakış
          </p>
          <h1 className="mt-3 text-3xl font-normal tracking-normal text-zinc-950 dark:text-zinc-50 md:text-5xl xl:text-6xl">
            Premium Sosyal Medya Operasyonları
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-500 dark:text-zinc-400 sm:text-base">
            Marka iletişimi, influencer yayını ve performans reklamcılığı tek bir editoryal kontrol
            yüzeyinde.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {overviewStats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-[1.5rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950/80"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-zinc-400">{stat.label}</p>
              <p className="mt-2 text-2xl font-medium text-zinc-950 dark:text-zinc-50">{stat.value}</p>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{stat.note}</p>
            </article>
          ))}
        </div>
      </motion.header>

      <motion.section
        variants={staggerContainer}
        className="mt-5 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 md:grid-cols-6 xl:grid-cols-12"
      >
        <motion.article
          variants={fadeUp}
          className={cardClassName("p-4 sm:p-6 md:col-span-6 xl:col-span-6")}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
              Canlı Kampanya Akışı
            </p>
            <BarChart3 strokeWidth={1.2} className="size-5 text-zinc-950 dark:text-zinc-50" />
          </div>

          <div className="-mx-4 mt-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            <table className="min-w-[860px] border-separate border-spacing-y-3 text-left sm:min-w-full">
              <thead>
                <tr className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  <th className="px-4 pb-2">Kampanya</th>
                  <th className="px-4 pb-2">Yayın Tarihi</th>
                  <th className="px-4 pb-2">Platformlar</th>
                  <th className="px-4 pb-2">Hedef Kitle</th>
                  <th className="px-4 pb-2">Durum</th>
                </tr>
              </thead>
              <tbody>
                {liveCampaignRows.map((row) => (
                  <tr
                    key={row.name}
                    className="bg-white text-sm text-zinc-600 transition-colors duration-500 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/50"
                  >
                    <td className="rounded-l-[1.4rem] px-4 py-4 font-medium text-zinc-950 dark:text-zinc-50">
                      {row.name}
                    </td>
                    <td className="px-4 py-4">{row.launchDate}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-2">
                        {row.platforms.map((platform) => (
                          <PlatformBadge key={`${row.name}-${platform}`} platform={platform} />
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4">{row.target}</td>
                    <td className="rounded-r-[1.4rem] px-4 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-medium ${statusClassName(
                          row.status,
                        )}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.article>

        <motion.article
          variants={fadeUp}
          className={cardClassName("p-5 md:col-span-6 xl:col-span-3")}
        >
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Ajans Odağı</p>
          <h2 className="mt-4 text-3xl font-medium tracking-normal text-zinc-950 dark:text-zinc-50">
            Influencer PR + Performans
          </h2>
          <p className="mt-4 text-sm leading-7 text-zinc-500 dark:text-zinc-400">
            Kreatif prodüksiyon, medya satın alma ve talent yönetimi aynı sprint içinde ilerliyor.
          </p>
          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3 rounded-[1rem] border border-zinc-200/70 bg-zinc-50/80 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-950/80">
              <Megaphone strokeWidth={1.2} className="size-4 text-zinc-600 dark:text-zinc-300" />
              <span className="text-sm text-zinc-600 dark:text-zinc-300">14 creator yayını bu hafta</span>
            </div>
            <div className="flex items-center gap-3 rounded-[1rem] border border-zinc-200/70 bg-zinc-50/80 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-950/80">
              <Target strokeWidth={1.2} className="size-4 text-zinc-600 dark:text-zinc-300" />
              <span className="text-sm text-zinc-600 dark:text-zinc-300">ROAS hedefi ortalama 4.2</span>
            </div>
            <div className="flex items-center justify-between rounded-[1rem] border border-zinc-200/70 bg-zinc-50/80 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-950/80">
              <span className="text-sm text-zinc-600 dark:text-zinc-300">Haftalık rapor paneli</span>
              <ArrowUpRight strokeWidth={1.2} className="size-4 text-zinc-500 dark:text-zinc-400" />
            </div>
          </div>
        </motion.article>

        <motion.article
          variants={fadeUp}
          className={cardClassName("p-5 backdrop-blur-xl md:col-span-6 xl:col-span-3")}
        >
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Finansal Performans</p>
          <h2 className="mt-3 text-lg font-medium tracking-tighter text-zinc-950 dark:text-zinc-50">
            Aylık gelir akışı ve operasyonel verimlilik özeti.
          </h2>

          <div className="mt-5 rounded-[1.2rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Toplam Ciro</p>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-300">
                +{financeOverview.changePercent.toFixed(1)}%
              </span>
            </div>
            <p className="mt-2 text-2xl font-medium tracking-tighter text-zinc-950 dark:text-zinc-50">
              {formatTRY(financeOverview.grossRevenue)}
            </p>

            <div className="mt-4 h-16 min-h-16">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <LineChart data={sparklineData} margin={{ top: 4, right: 2, left: 2, bottom: 2 }}>
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="currentColor"
                      strokeWidth={1.2}
                      dot={false}
                      className="text-zinc-700 dark:text-zinc-300"
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-full bg-zinc-200/60 dark:bg-zinc-800/60" />
              )}
            </div>
          </div>

          <div className="mt-4 grid gap-3">
            <div className="rounded-[1rem] border border-zinc-200/70 bg-white/80 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-900/80">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Net Komisyon Geliri</p>
              <p className="mt-1 text-base font-medium tracking-tighter text-zinc-950 dark:text-zinc-50">
                {formatTRY(financeOverview.commissionRevenue)}
              </p>
            </div>
            <div className="rounded-[1rem] border border-zinc-200/70 bg-white/80 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-900/80">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Tahsilat Bekleyen</p>
              <p className="mt-1 text-base font-medium tracking-tighter text-zinc-950 dark:text-zinc-50">
                {formatTRY(financeOverview.pendingCollections)}
              </p>
            </div>
          </div>
        </motion.article>

        <motion.article
          variants={fadeUp}
          className={cardClassName(
            "col-span-full w-full border-zinc-900 bg-zinc-950 p-8 text-zinc-50 dark:border-zinc-900 md:p-12 lg:p-16",
          )}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Yayın Ritmi</p>
            <Sparkles strokeWidth={1.2} className="size-5 text-zinc-300" />
          </div>
          <div className="mt-10 max-w-5xl">
            <p className="break-words hyphens-auto text-4xl font-medium leading-tight tracking-tighter md:text-5xl lg:text-6xl">
              23 aktif kampanya, 7 marka, 42 içerik üretici ile senkron yayında.
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              Reel, short-form video ve performans akışları gerçek zamanlı optimize edilerek dağıtım
              maliyeti dengeleniyor.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-zinc-200">
              <CircleDot className="size-3.5" />
              Güncel durum: 12 kampanya optimizasyon modunda
            </div>
          </div>
        </motion.article>
      </motion.section>
    </motion.div>
  );
}
