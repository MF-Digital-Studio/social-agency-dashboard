"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  CreditCard,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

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
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: fluidEase },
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

export default function SettingsPage() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="text-zinc-950 transition-colors duration-500 dark:text-zinc-50"
    >
      <motion.header variants={fadeUp} className={cardClassName("relative overflow-hidden p-6 sm:p-8")}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.92),_transparent_35%),linear-gradient(135deg,_rgba(244,244,245,0.9),_rgba(228,228,231,0.55)_45%,_rgba(255,255,255,0.95))] dark:bg-[radial-gradient(circle_at_top_left,_rgba(63,63,70,0.28),_transparent_32%),linear-gradient(135deg,_rgba(24,24,27,0.95),_rgba(17,17,17,0.98)_45%,_rgba(24,24,27,0.9))]" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
              MF Digital / Settings
            </p>
            <h1 className="mt-3 text-5xl font-normal tracking-[-0.07em] sm:text-6xl">Kullanıcı Ayarları</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500 dark:text-zinc-400 sm:text-base">
              Profil, erişim yetkileri ve faturalama yüzeylerini tek bir editoryal bento düzeninde yönet.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-full border border-zinc-200/70 bg-white/75 px-4 py-3 text-sm text-zinc-600 backdrop-blur-sm transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/75 dark:text-zinc-300">
            <Sparkles strokeWidth={1.2} className="size-4" />
            Tüm tercihlerin tek yüzeyde
          </div>
        </div>
      </motion.header>

      <motion.section
        variants={staggerContainer}
        className="mt-5 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 lg:grid-cols-12"
      >
        <motion.aside variants={fadeUp} className={cardClassName("p-5 lg:col-span-3 lg:row-span-2")}>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">Kategoriler</p>
          <div className="mt-5 space-y-2">
            {["Profil", "Erişim Yetkileri", "Faturalama"].map((section, index) => (
              <div
                key={section}
                className={`rounded-[1.2rem] px-4 py-3 text-sm transition-colors duration-500 ${
                  index === 0
                    ? "bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                    : "bg-zinc-50 text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400"
                }`}
              >
                {section}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[1.5rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950/70">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">Durum</p>
            <p className="mt-3 text-2xl font-medium tracking-[-0.05em]">Hazır</p>
            <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              Ekip görünürlüğü, hesap güvenliği ve ödeme ayarları senkron durumda.
            </p>
          </div>
        </motion.aside>

        <motion.article variants={fadeUp} className={cardClassName("p-6 sm:p-7 lg:col-span-5 lg:row-span-2")}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">Profil</p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.06em]">Kimlik ve görünürlük</h2>
            </div>
            <UserRound strokeWidth={1.2} className="size-5 text-zinc-950 dark:text-zinc-50" />
          </div>

          <div className="mt-8 space-y-3">
            <label className="block rounded-[1.35rem] border border-zinc-200/70 bg-zinc-50/75 p-4 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950/75">
              <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Ad Soyad</span>
              <input
                defaultValue="Faruk"
                className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
              />
            </label>
            <label className="block rounded-[1.35rem] border border-zinc-200/70 bg-zinc-50/75 p-4 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950/75">
              <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Rol</span>
              <input
                defaultValue="Ajans Sahibi"
                className="mt-3 w-full bg-transparent text-sm text-zinc-950 outline-none dark:text-zinc-50"
              />
            </label>
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-[1.35rem] border border-zinc-200/70 bg-white px-4 py-4 text-sm font-medium text-zinc-950 transition-colors duration-500 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-950"
            >
              Görseli güncelle
              <ArrowUpRight strokeWidth={1.2} className="size-4" />
            </button>
          </div>
        </motion.article>

        <motion.article variants={fadeUp} className={cardClassName("p-6 lg:col-span-4")}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
                Erişim Yetkileri
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.06em]">Güvenli paylaşım</h2>
            </div>
            <ShieldCheck strokeWidth={1.2} className="size-5 text-zinc-950 dark:text-zinc-50" />
          </div>

          <div className="mt-8 space-y-3">
            {[
              "Yönetici erişimi etkin",
              "2 ekip lideri onay yetkisine sahip",
              "Harici paylaşımlar izleniyor",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 px-4 py-3 text-sm text-zinc-600 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300"
              >
                <BadgeCheck strokeWidth={1.2} className="size-4 text-emerald-600 dark:text-emerald-300" />
                {item}
              </div>
            ))}
          </div>
        </motion.article>

        <motion.article variants={fadeUp} className={cardClassName("p-6 lg:col-span-4")}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">Faturalama</p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.06em]">Plan ve ödeme ritmi</h2>
            </div>
            <CreditCard strokeWidth={1.2} className="size-5 text-zinc-950 dark:text-zinc-50" />
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-[1.35rem] border border-zinc-200/70 bg-zinc-50/80 p-4 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950/80">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Aktif Plan</p>
              <p className="mt-3 text-2xl font-medium tracking-[-0.05em]">Studio Retainer</p>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Aylık faturalama, otomatik tahsilat açık.</p>
            </div>
            <button
              type="button"
              className="flex items-center justify-between rounded-[1.35rem] border border-zinc-200/70 bg-white px-4 py-4 text-sm font-medium text-zinc-950 transition-colors duration-500 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-950"
            >
              Fatura geçmişini görüntüle
              <ArrowUpRight strokeWidth={1.2} className="size-4" />
            </button>
          </div>
        </motion.article>
      </motion.section>
    </motion.div>
  );
}
