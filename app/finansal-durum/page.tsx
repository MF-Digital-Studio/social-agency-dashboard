"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Banknote,
  CalendarDays,
  FilePlus2,
  ReceiptText,
  TrendingDown,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type FinancePoint = {
  month: string;
  commissions: number;
  mediaBuying: number;
};

type InvoiceStatus = "Ödendi" | "Beklemede" | "Gecikti";
type InvoiceEntry = {
  number: string;
  client: string;
  date: string;
  amount: string;
  status: InvoiceStatus;
};

const fluidEase = [0.22, 1, 0.36, 1] as const;

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: fluidEase },
  },
};

const financeData: FinancePoint[] = [
  { month: "Kas", commissions: 248500, mediaBuying: 1343000 },
  { month: "Ara", commissions: 272250, mediaBuying: 1481200 },
  { month: "Oca", commissions: 296800, mediaBuying: 1625600 },
  { month: "Şub", commissions: 324400, mediaBuying: 1731800 },
  { month: "Mar", commissions: 358900, mediaBuying: 1868600 },
  { month: "Nis", commissions: 392750, mediaBuying: 2013400 },
];

const budgetDistribution = [
  { name: "Medya Satın Alma", value: 46 },
  { name: "Creator Ödemeleri", value: 24 },
  { name: "Prodüksiyon", value: 18 },
  { name: "Operasyon", value: 12 },
];

const initialInvoices: InvoiceEntry[] = [
  { number: "MF-2026-041", client: "Atlas Ticaret", date: "28 Nisan 2026", amount: "42.500 ₺", status: "Ödendi" },
  { number: "MF-2026-040", client: "Helio Labs", date: "24 Nisan 2026", amount: "31.750 ₺", status: "Beklemede" },
  { number: "MF-2026-039", client: "Northstar", date: "21 Nisan 2026", amount: "58.000 ₺", status: "Ödendi" },
  { number: "MF-2026-038", client: "Canvas AI", date: "18 Nisan 2026", amount: "24.900 ₺", status: "Gecikti" },
  { number: "MF-2026-037", client: "Mira Holding", date: "14 Nisan 2026", amount: "76.250 ₺", status: "Beklemede" },
  { number: "MF-2026-036", client: "Nova Retail", date: "10 Nisan 2026", amount: "18.600 ₺", status: "Ödendi" },
  { number: "MF-2026-035", client: "Vera Studio", date: "6 Nisan 2026", amount: "29.400 ₺", status: "Ödendi" },
  { number: "MF-2026-034", client: "Lumen Sağlık", date: "2 Nisan 2026", amount: "37.850 ₺", status: "Beklemede" },
  { number: "MF-2026-033", client: "Kuzey Lojistik", date: "28 Mart 2026", amount: "44.200 ₺", status: "Gecikti" },
  { number: "MF-2026-032", client: "Orbit Finans", date: "22 Mart 2026", amount: "63.500 ₺", status: "Ödendi" },
];

function formatCurrency(value: number) {
  return `${new Intl.NumberFormat("tr-TR").format(value)} ₺`;
}

function toTurkishDate(dateValue: string) {
  if (!dateValue) return "";
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateValue));
}

function getNextInvoiceNo(rows: InvoiceEntry[]) {
  const maxNo = rows.reduce((maxValue, row) => {
    const parsed = Number(row.number.split("-").at(-1) ?? "0");
    return Number.isNaN(parsed) ? maxValue : Math.max(maxValue, parsed);
  }, 0);
  return `MF-2026-${String(maxNo + 1).padStart(3, "0")}`;
}

function cardClassName(extra?: string) {
  return [
    "rounded-[2rem] border border-zinc-200/60 bg-white/88 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md transition-colors duration-500",
    "dark:border-zinc-800 dark:bg-zinc-900/88 dark:shadow-[0_10px_34px_rgba(0,0,0,0.28)]",
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

function MetricCard({
  icon: Icon,
  label,
  value,
  note,
  dark = false,
}: {
  icon: typeof Banknote;
  label: string;
  value: string;
  note: string;
  dark?: boolean;
}) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ duration: 0.35, ease: fluidEase }}
      className={
        dark
          ? "relative overflow-hidden rounded-[2rem] border border-zinc-900 bg-zinc-950 p-5 text-zinc-50 shadow-[0_18px_60px_rgba(0,0,0,0.22)] min-[992px]:p-6"
          : cardClassName("p-5 min-[992px]:p-6")
      }
    >
      {dark ? (
        <div className="absolute inset-x-8 top-0 h-24 rounded-b-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_70%)]" />
      ) : null}
      <div className="relative flex items-center justify-between">
        <p className={`text-xs font-medium uppercase tracking-[0.24em] ${dark ? "text-zinc-400" : "text-zinc-500 dark:text-zinc-400"}`}>
          {label}
        </p>
        <Icon strokeWidth={1.2} className={`size-5 ${dark ? "text-zinc-300" : "text-zinc-950 dark:text-zinc-50"}`} />
      </div>
      <p className="relative mt-5 text-3xl font-medium leading-tight tracking-normal sm:text-4xl min-[992px]:mt-8 min-[992px]:text-4xl xl:text-5xl">
        {value}
      </p>
      <p className={`relative mt-3 text-sm leading-7 ${dark ? "text-zinc-400" : "text-zinc-500 dark:text-zinc-400"}`}>
        {note}
      </p>
    </motion.article>
  );
}

function FinanceTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ dataKey?: string | number; value?: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) {
    return null;
  }

  const commissions = payload.find((item) => item.dataKey === "commissions")?.value ?? 0;
  const mediaBuying = payload.find((item) => item.dataKey === "mediaBuying")?.value ?? 0;

  return (
    <div className="rounded-2xl border border-zinc-200/70 bg-white/95 p-4 text-sm shadow-[0_18px_50px_rgba(0,0,0,0.14)] backdrop-blur-md transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950/95">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">{label}</p>
      <div className="mt-3 space-y-2">
        <p className="flex items-center justify-between gap-8 text-zinc-600 dark:text-zinc-300">
          Komisyonlar <span className="font-medium text-zinc-950 dark:text-zinc-50">{formatCurrency(commissions)}</span>
        </p>
        <p className="flex items-center justify-between gap-8 text-zinc-600 dark:text-zinc-300">
          Medya Bütçesi <span className="font-medium text-zinc-950 dark:text-zinc-50">{formatCurrency(mediaBuying)}</span>
        </p>
      </div>
    </div>
  );
}

function InvoiceBadge({ status }: { status: InvoiceStatus }) {
  if (status === "Ödendi") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1.5 text-zinc-700 transition-colors duration-500 dark:border-emerald-900/70 dark:bg-emerald-950/45 dark:text-emerald-100">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/75" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
        </span>
        {status}
      </span>
    );
  }

  if (status === "Gecikti") {
    return (
      <span className="inline-flex items-center rounded-full border border-rose-200/70 bg-rose-50 px-3 py-1.5 text-rose-700 transition-colors duration-500 dark:border-rose-900/70 dark:bg-rose-950/35 dark:text-rose-100">
        {status}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-full border border-amber-200/70 bg-amber-50 px-3 py-1.5 text-zinc-700 transition-colors duration-500 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-100">
      {status}
    </span>
  );
}

export default function FinancialStatusPage() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [invoiceRows, setInvoiceRows] = useState<InvoiceEntry[]>(initialInvoices);
  const [isInvoiceDialogOpen, setIsInvoiceDialogOpen] = useState(false);
  const [invoiceNo, setInvoiceNo] = useState(getNextInvoiceNo(initialInvoices));
  const [client, setClient] = useState(initialInvoices[0]?.client ?? "Atlas Ticaret");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<InvoiceStatus>("Beklemede");

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const portfolioClients = useMemo(
    () => Array.from(new Set(invoiceRows.map((entry) => entry.client))),
    [invoiceRows],
  );

  useEffect(() => {
    if (!isInvoiceDialogOpen) return;
    setInvoiceNo(getNextInvoiceNo(invoiceRows));
  }, [isInvoiceDialogOpen, invoiceRows]);

  const chartPalette = useMemo(
    () => ({
      commissions: isDark ? "#fafafa" : "#18181b",
      mediaBuying: isDark ? "#a1a1aa" : "#71717a",
      commissionsFill: isDark ? "#52525b" : "#d4d4d8",
      mediaBuyingFill: isDark ? "#3f3f46" : "#e4e4e7",
      axis: isDark ? "#71717a" : "#a1a1aa",
      cursor: isDark ? "#3f3f46" : "#d4d4d8",
      donut: isDark
        ? ["#fafafa", "#a1a1aa", "#71717a", "#3f3f46"]
        : ["#18181b", "#71717a", "#a1a1aa", "#d4d4d8"],
    }),
    [isDark],
  );

  const handleCreateInvoice = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!amount.trim()) return;

    const numericAmount = Number(amount.replace(/[^\d.,]/g, "").replace(/\./g, "").replace(",", "."));
    const displayAmount = Number.isNaN(numericAmount)
      ? `${amount.trim()} ₺`
      : `${new Intl.NumberFormat("tr-TR").format(numericAmount)} ₺`;

    const created: InvoiceEntry = {
      number: invoiceNo,
      client,
      amount: displayAmount,
      date: toTurkishDate(date),
      status,
    };

    setInvoiceRows((current) => [created, ...current]);
    setInvoiceNo(getNextInvoiceNo([created, ...invoiceRows]));
    setAmount("");
    setStatus("Beklemede");
    setDate(new Date().toISOString().slice(0, 10));
    setIsInvoiceDialogOpen(false);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="text-zinc-950 transition-colors duration-500 dark:text-zinc-50"
    >
      <motion.header
        variants={fadeUp}
        className="flex flex-col gap-4 rounded-[2rem] border border-zinc-200/60 bg-white/86 p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/86 sm:p-6 lg:flex-row lg:items-end lg:justify-between xl:p-8"
      >
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
            MF Digital / Finansal Durum
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-normal tracking-normal text-zinc-950 dark:text-zinc-50 md:text-5xl xl:text-6xl">
            Finansal Operasyonlar
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500 dark:text-zinc-400 sm:text-base">
            Komisyon gelirleri, medya satın alma bütçeleri ve kampanya kârlılık dengesi.
          </p>
        </div>

        <Dialog open={isInvoiceDialogOpen} onOpenChange={setIsInvoiceDialogOpen}>
          <DialogTrigger asChild>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.35, ease: fluidEase }}
              className="inline-flex items-center justify-center gap-3 rounded-[1.35rem] bg-zinc-950 px-4 py-3 text-sm font-medium text-zinc-50 shadow-[0_18px_50px_rgba(0,0,0,0.16)] transition-colors duration-500 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 sm:px-5 sm:py-4"
            >
              <FilePlus2 strokeWidth={1.2} className="size-4" />
              Fatura Oluştur
              <ArrowUpRight strokeWidth={1.2} className="size-4" />
            </motion.button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Fatura Oluştur</DialogTitle>
              <DialogDescription>
                Yeni fatura kaydı oluşturup finansal akışa anında ekle.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleCreateInvoice} className="mt-6 space-y-4">
              <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Fatura No</span>
                <input
                  value={invoiceNo}
                  readOnly
                  className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                />
              </label>

              <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Müşteri Seçimi</span>
                <select
                  value={client}
                  onChange={(event) => setClient(event.target.value)}
                  className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                >
                  {portfolioClients.map((portfolioClient) => (
                    <option key={portfolioClient} value={portfolioClient}>
                      {portfolioClient}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Tutar</span>
                  <div className="mt-3 flex items-center gap-2 text-sm text-zinc-950 dark:text-zinc-50">
                    <span className="text-zinc-500 dark:text-zinc-400">₺</span>
                    <input
                      required
                      inputMode="decimal"
                      value={amount}
                      onChange={(event) => setAmount(event.target.value)}
                      placeholder="0"
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </label>

                <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Tarih</span>
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                  />
                </label>
              </div>

              <label className="block rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
                <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Durum</span>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value as InvoiceStatus)}
                  className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
                >
                  <option value="Ödendi">Ödendi</option>
                  <option value="Beklemede">Beklemede</option>
                  <option value="Gecikti">Gecikti</option>
                </select>
              </label>

              <DialogFooter className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsInvoiceDialogOpen(false)}
                  className="h-11 rounded-[1.1rem] border border-zinc-200/70 px-4 text-sm font-medium text-zinc-600 transition-colors duration-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-zinc-50"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="h-11 rounded-[1.1rem] border border-zinc-950 bg-zinc-950 px-4 text-sm font-medium text-zinc-50 transition-colors duration-300 hover:bg-zinc-800 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Faturayı Kaydet
                </button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </motion.header>

      <section className="mt-5 grid grid-cols-3 gap-4 max-[991px]:grid-cols-1">
        <MetricCard
          icon={TrendingUp}
          label="Net Kar"
          value="149.350 ₺"
          note="+18,6% büyüme, kampanya komisyon marjı son 30 günde yükseldi."
        />
        <MetricCard
          icon={ReceiptText}
          label="Bekleyen Ödemeler"
          value="132.000 ₺"
          note="5 marka ödemesi onay sürecinde, tahsilat penceresi açık."
          dark
        />
        <MetricCard
          icon={TrendingDown}
          label="Aylık Giderler"
          value="103.400 ₺"
          note="Prodüksiyon, creator ödemeleri ve operasyon kalemleri dahil."
        />
      </section>

      <motion.section
        variants={staggerContainer}
        className="mt-5 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 md:grid-cols-6 xl:grid-cols-12"
      >
        <motion.article
          variants={fadeUp}
          whileHover={{ y: -2, scale: 1.005 }}
          transition={{ duration: 0.35, ease: fluidEase }}
          className={cardClassName("p-4 sm:p-6 md:col-span-6 xl:col-span-8")}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
                Komisyon / Medya Bütçesi Eğrisi
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-normal text-zinc-950 dark:text-zinc-50 md:text-3xl">
                Son 6 ayın kampanya finans ritmi.
              </h2>
            </div>
            <div className="flex gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="rounded-full border border-zinc-200/70 px-3 py-1 dark:border-zinc-800">Komisyonlar</span>
              <span className="rounded-full border border-zinc-200/70 px-3 py-1 dark:border-zinc-800">Medya Bütçesi</span>
            </div>
          </div>

          <div className="mt-6 h-[300px] min-h-[280px] sm:h-[340px] xl:mt-8 xl:h-[360px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={financeData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="finance-revenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chartPalette.commissionsFill} stopOpacity={0.42} />
                      <stop offset="100%" stopColor={chartPalette.commissionsFill} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="finance-expenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chartPalette.mediaBuyingFill} stopOpacity={0.34} />
                      <stop offset="100%" stopColor={chartPalette.mediaBuyingFill} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    dy={10}
                    tick={{ fontSize: 10, fill: chartPalette.axis }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={52}
                    tickFormatter={(value) => `${Number(value) / 1000}K`}
                    tick={{ fontSize: 10, fill: chartPalette.axis }}
                  />
                    <Tooltip cursor={{ stroke: chartPalette.cursor, strokeDasharray: "3 5" }} content={<FinanceTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="commissions"
                    stroke={chartPalette.commissions}
                    strokeWidth={1.8}
                    fill="url(#finance-revenue)"
                    dot={false}
                    activeDot={{ r: 4, strokeWidth: 2 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="mediaBuying"
                    stroke={chartPalette.mediaBuying}
                    strokeWidth={1.4}
                    fill="url(#finance-expenses)"
                    dot={false}
                    activeDot={{ r: 4, strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-end gap-3">
                {financeData.map((point) => (
                  <div key={point.month} className="flex flex-1 flex-col gap-3">
                    <div
                      className="rounded-[1rem] bg-gradient-to-t from-zinc-300 via-zinc-100 to-transparent transition-colors duration-500 dark:from-zinc-700 dark:via-zinc-800"
                      style={{ height: `${point.commissions / 4200}%` }}
                    />
                    <div className="h-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.article>

        <motion.article
          variants={fadeUp}
          whileHover={{ y: -2, scale: 1.005 }}
          transition={{ duration: 0.35, ease: fluidEase }}
          className={cardClassName("p-4 sm:p-6 md:col-span-6 xl:col-span-4")}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
                Bütçe Dağılımı
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-normal text-zinc-950 dark:text-zinc-50 md:text-3xl">
                Medya yatırım kompozisyonu.
              </h2>
            </div>
            <WalletCards strokeWidth={1.2} className="size-5 text-zinc-950 dark:text-zinc-50" />
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-[0.9fr_1.1fr] xl:mt-7 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="h-[240px] min-h-[220px] sm:h-56">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <PieChart>
                    <Pie
                      data={budgetDistribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={62}
                      outerRadius={88}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {budgetDistribution.map((entry, index) => (
                        <Cell key={entry.name} fill={chartPalette.donut[index]} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) =>
                        active && payload?.length ? (
                          <div className="rounded-2xl border border-zinc-200/70 bg-white/95 p-3 text-sm shadow-[0_18px_50px_rgba(0,0,0,0.14)] backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95">
                            <p className="font-medium text-zinc-950 dark:text-zinc-50">{payload[0].name}</p>
                            <p className="mt-1 text-zinc-500 dark:text-zinc-400">%{payload[0].value} bütçe payı</p>
                          </div>
                        ) : null
                      }
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="mx-auto flex size-44 items-center justify-center rounded-full border-[22px] border-zinc-200/80 transition-colors duration-500 dark:border-zinc-800">
                  <div className="size-20 rounded-full bg-white transition-colors duration-500 dark:bg-zinc-900" />
                </div>
              )}
            </div>

            <div className="space-y-4">
              {budgetDistribution.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-zinc-950 dark:text-zinc-50">{item.name}</span>
                    <span className="text-zinc-500 dark:text-zinc-400">%{item.value}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-200/80 dark:bg-zinc-800">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: item.value / 40 }}
                      transition={{ duration: 1, delay: 0.25, ease: fluidEase }}
                      className="h-full origin-left rounded-full bg-zinc-950 dark:bg-zinc-50"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.article>

        <motion.article
          variants={fadeUp}
          className={cardClassName("overflow-hidden p-4 sm:p-6 md:col-span-6 xl:col-span-12")}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
                Son Faturalar
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-normal text-zinc-950 dark:text-zinc-50 md:text-3xl">
                Tahsilat ritmi ve müşteri ödeme durumu.
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-zinc-50 px-4 py-2 text-sm text-zinc-500 transition-colors duration-500 dark:bg-zinc-950 dark:text-zinc-400">
              <CalendarDays strokeWidth={1.2} className="size-4" />
              Nisan 2026 kapanışı
            </div>
          </div>

          <div className="-mx-4 mt-6 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 xl:mt-8">
            <table className="min-w-[820px] border-separate border-spacing-y-3 text-left sm:min-w-full">
              <thead>
                <tr className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
                  <th className="px-4 pb-2">Fatura No</th>
                  <th className="px-4 pb-2">Müşteri</th>
                  <th className="px-4 pb-2">Tarih</th>
                  <th className="px-4 pb-2">Tutar</th>
                  <th className="px-4 pb-2">Durum</th>
                </tr>
              </thead>
              <tbody>
                {invoiceRows.map((invoice) => (
                  <tr
                    key={invoice.number}
                    className="bg-white text-sm text-zinc-600 transition-colors duration-500 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/50"
                  >
                    <td className="rounded-l-[1.5rem] px-4 py-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {invoice.number}
                    </td>
                    <td className="px-4 py-4 font-medium text-zinc-950 dark:text-zinc-50">{invoice.client}</td>
                    <td className="px-4 py-4">{invoice.date}</td>
                    <td className="px-4 py-4 font-medium text-zinc-950 dark:text-zinc-50">{invoice.amount}</td>
                    <td className="rounded-r-[1.5rem] px-4 py-4">
                      <InvoiceBadge status={invoice.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.article>
      </motion.section>
    </motion.div>
  );
}
