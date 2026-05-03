"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { forwardRef, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, type HTMLMotionProps } from "framer-motion";
import * as Popover from "@radix-ui/react-popover";
import { Command as CommandMenu } from "cmdk";
import {
  ArrowUpRight,
  Bell,
  Box,
  Clock3,
  Command as CommandIcon,
  FilePlus2,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings2,
  Sparkles,
  Sun,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";

const fluidEase = [0.22, 1, 0.36, 1] as const;
const sidebarSpring = { type: "spring", stiffness: 300, damping: 30 } as const;
const expandedSidebarWidth = 256;
const collapsedSidebarWidth = 80;
const expandedContentOffset = 276;
const collapsedContentOffset = 100;
const sidebarStorageKey = "mf-dashboard.sidebar-collapsed";

const navItems = [
  { label: "Genel Bakış", href: "/", icon: LayoutDashboard },
  { label: "Finansal Durum", href: "/finansal-durum", icon: Wallet, matchPaths: ["/finansal-durum", "/finance"] },
  { label: "Kampanyalar", href: "/kampanyalar", icon: FolderKanban, matchPaths: ["/kampanyalar", "/projeler"] },
  { label: "Müşteri Portföyü", href: "/musteriler", icon: Users },
  { label: "Hizmetler & Ürünler", href: "/hizmetler", icon: Box },
];

const commandGroups = [
  {
    heading: "Kampanyalar",
    items: [
      { label: "Northstar Beauty SS26", meta: "Lansman kampanyası", shortcut: "K1", icon: FolderKanban },
      { label: "Atlas Mobility #CityFlow", meta: "Performans kurgusu", shortcut: "K2", icon: FolderKanban },
    ],
  },
  {
    heading: "Analizler",
    items: [
      { label: "Genel Bakış", meta: "Operasyon merkezi", shortcut: "G1", icon: LayoutDashboard },
      { label: "Finansal Durum", meta: "Nakit akışı", shortcut: "F1", icon: Wallet },
    ],
  },
  {
    heading: "Hızlı Aksiyonlar",
    items: [
      { label: "Profil Ayarları", meta: "Hesap ve tercihleri yönet", shortcut: "H0", icon: Settings2 },
      { label: "Yeni Çalışma Alanı", meta: "Taze bir oda oluştur", shortcut: "H1", icon: FilePlus2 },
      { label: "İş Ortaklarını Davet Et", meta: "Takımı büyüt", shortcut: "H2", icon: Users },
    ],
  },
];

function SearchBar({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={{ y: -1, scale: 1.01 }}
      whileTap={{ scale: 0.995 }}
      transition={{ duration: 0.35, ease: fluidEase }}
      className="flex h-11 w-11 shrink-0 items-center justify-center gap-3 rounded-[1.35rem] border border-zinc-200/70 bg-white px-0 text-left shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-xl transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-[0_10px_34px_rgba(0,0,0,0.24)] sm:w-[240px] sm:justify-between sm:px-4 xl:w-[280px]"
      aria-label="Komut ara"
    >
      <div className="flex items-center gap-3">
        <Search strokeWidth={1.2} className="size-4 text-zinc-500 dark:text-zinc-400" />
        <span className="hidden text-sm text-zinc-500 dark:text-zinc-400 sm:inline">Komut ara</span>
      </div>
      <div className="hidden items-center gap-1 rounded-full border border-zinc-200/70 bg-zinc-50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-zinc-500 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 sm:flex">
        <CommandIcon strokeWidth={1.2} className="size-3.5" />
        K
      </div>
    </motion.button>
  );
}

function ThemeMenuItem() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <motion.button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      whileHover={{ y: -1, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.24, ease: fluidEase }}
      className="flex h-14 w-full items-center justify-between rounded-[1.1rem] border border-zinc-200/70 bg-white/80 px-4 text-left text-zinc-950 transition-colors duration-500 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-50 dark:hover:bg-zinc-900"
      aria-label="Tema değiştir"
    >
      <div className="flex items-center gap-3">
        <div className="relative flex size-4 items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isDark ? "moon" : "sun"}
              initial={{ opacity: 0, rotate: -35, scale: 0.75 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 35, scale: 0.75 }}
              transition={{ duration: 0.22 }}
              className="absolute text-zinc-500 dark:text-zinc-400"
            >
              {isDark ? <Moon strokeWidth={1.2} className="size-4" /> : <Sun strokeWidth={1.2} className="size-4" />}
            </motion.span>
          </AnimatePresence>
        </div>
        <div>
          <p className="text-sm font-medium">Tema Değiştir</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{isDark ? "Açık moda geç" : "Koyu moda geç"}</p>
        </div>
      </div>
      <span className="rounded-full border border-zinc-200/70 bg-zinc-50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
        {isDark ? "Koyu" : "Açık"}
      </span>
    </motion.button>
  );
}

const NotificationsButton = forwardRef<HTMLButtonElement, HTMLMotionProps<"button">>(function NotificationsButton(props, ref) {
  return (
    <motion.button
      ref={ref}
      type="button"
      {...props}
      whileHover={{ y: -1, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: fluidEase }}
      className="pointer-events-auto relative flex h-11 w-11 items-center justify-center rounded-[1rem] border border-zinc-200/70 bg-white text-zinc-950 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
      aria-label="Bildirimler"
    >
      <Bell strokeWidth={1.2} className="size-5" />
      <span className="absolute right-3 top-3 size-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.45)]" />
    </motion.button>
  );
});

function NotificationCenter({ onClose }: { onClose: () => void }) {
  const notifications = [
    "Mina Kurt bir projeyi tamamladı.",
    "Demir Soydan yeni bir fatura oluşturdu.",
    "Bütçe aşımı uyarısı: Helio Tahminleme.",
    "Fatih Kaya hizmet kataloğunu güncelledi.",
  ];

  return (
    <Popover.Portal>
      <Popover.Content
        side="bottom"
        align="end"
        sideOffset={12}
        collisionPadding={20}
        onOpenAutoFocus={(event) => event.preventDefault()}
        className="z-[100] w-80 outline-none"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.75 }}
          style={{ transformOrigin: "top right" }}
          className="rounded-2xl border border-zinc-200/50 bg-white/92 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.16)] backdrop-blur-md transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/92 dark:shadow-[0_24px_80px_rgba(0,0,0,0.4)]"
        >
          <div className="rounded-[1rem] border border-zinc-200/50 bg-zinc-50/80 p-4 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950/80">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">Bildirim Merkezi</p>
                <h3 className="mt-2 text-lg font-medium text-zinc-950 dark:text-zinc-50">Son Bildirimler</h3>
              </div>
              <Bell strokeWidth={1.2} className="size-5 text-zinc-500 dark:text-zinc-400" />
            </div>
            <div className="mt-4 space-y-2">
              {notifications.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-[1rem] border border-zinc-200/60 bg-white px-3 py-3 text-left text-sm text-zinc-600 transition-colors duration-500 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/50"
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 flex w-full items-center justify-between rounded-[1rem] border border-zinc-200/60 bg-white px-3 py-3 text-sm font-medium text-zinc-950 transition-colors duration-500 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800/50"
            >
              Tümünü Gör
              <ArrowUpRight strokeWidth={1.2} className="size-4" />
            </button>
          </div>
        </motion.div>
      </Popover.Content>
    </Popover.Portal>
  );
}

function UserProfileMenu({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <motion.button
          layout
          type="button"
          transition={{ duration: 0.3, ease: fluidEase }}
          whileHover={{ y: -1, scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className={`w-full overflow-hidden rounded-[1.5rem] border border-zinc-200/70 bg-white text-zinc-950 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 ${
            collapsed ? "px-0 py-3" : "px-3 py-3"
          }`}
          aria-label="Kullanıcı menüsünü aç"
        >
          <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between gap-3"}`}>
            <div className={`flex items-center ${collapsed ? "justify-center" : "gap-3"}`}>
              <div className="relative flex">
                <div className="flex size-11 items-center justify-center rounded-full border border-zinc-200/70 bg-zinc-50 text-sm font-medium tracking-[0.02em] transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950">
                  F
                </div>
                <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-white bg-emerald-500 transition-colors duration-500 dark:border-zinc-900" />
              </div>
              <AnimatePresence initial={false}>
                {!collapsed ? (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    <p className="text-sm font-medium">Faruk</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Ajans Sahibi</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <AnimatePresence initial={false}>
              {!collapsed ? (
                <motion.span
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/70 bg-zinc-50 text-zinc-500 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                >
                  <Settings2 strokeWidth={1.2} className="size-4" />
                </motion.span>
              ) : null}
            </AnimatePresence>
          </div>
        </motion.button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          side="top"
          align={collapsed ? "center" : "start"}
          sideOffset={14}
          collisionPadding={20}
          onOpenAutoFocus={(event) => event.preventDefault()}
          className="z-[110] w-[min(88vw,18.5rem)] outline-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: fluidEase }}
            className="rounded-[1.75rem] border border-zinc-200/80 bg-white/88 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.16)] backdrop-blur-md transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/88 dark:shadow-[0_24px_80px_rgba(0,0,0,0.38)]"
          >
            <div className="rounded-[1.25rem] border border-zinc-200/70 bg-zinc-50/80 p-3 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950/80">
              <div className="flex items-center gap-3 px-1 pb-3">
                <div className="flex size-10 items-center justify-center rounded-full border border-zinc-200/70 bg-white text-sm font-medium transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900">
                  F
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-950 dark:text-zinc-50">Faruk</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Ajans Sahibi</p>
                </div>
              </div>

              <div className="space-y-2">
                <Link
                  href="/settings"
                  onClick={() => {
                    setOpen(false);
                    onNavigate?.();
                  }}
                  className="flex h-12 items-center justify-between rounded-[1.1rem] border border-zinc-200/70 bg-white/80 px-4 text-sm font-medium text-zinc-950 transition-colors duration-500 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  <span className="flex items-center gap-3">
                    <Settings2 strokeWidth={1.2} className="size-4 text-zinc-500 dark:text-zinc-400" />
                    Ayarlar
                  </span>
                  <ArrowUpRight strokeWidth={1.2} className="size-4 text-zinc-400" />
                </Link>

                <ThemeMenuItem />

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-12 w-full items-center justify-between rounded-[1.1rem] border border-rose-200/80 bg-rose-50/90 px-4 text-sm font-medium text-rose-700 transition-colors duration-500 hover:bg-rose-100 dark:border-rose-950/80 dark:bg-rose-950/30 dark:text-rose-200 dark:hover:bg-rose-950/45"
                >
                  <span className="flex items-center gap-3">
                    <LogOut strokeWidth={1.2} className="size-4" />
                    Çıkış Yap
                  </span>
                  <ArrowUpRight strokeWidth={1.2} className="size-4 opacity-70" />
                </button>
              </div>
            </div>
          </motion.div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

function SidebarNavItem({
  active,
  collapsed,
  href,
  icon: Icon,
  label,
  onNavigate,
}: {
  active: boolean;
  collapsed: boolean;
  href: string;
  icon: LucideIcon;
  label: string;
  onNavigate?: () => void;
}) {
  return (
    <Link href={href} onClick={onNavigate} aria-label={label}>
      <motion.span
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.35, ease: fluidEase }}
        className={`group relative flex h-12 w-full items-center overflow-visible rounded-[1.25rem] border transition-colors duration-500 ${
          collapsed ? "justify-center px-0" : "justify-start gap-3 px-4"
        } ${
          active
            ? "border-zinc-200/70 bg-white text-zinc-950 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
            : "border-transparent bg-transparent text-zinc-500 hover:border-zinc-200/70 hover:bg-white hover:text-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-800 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
        }`}
      >
        {active ? (
          <span
            className={`absolute size-1.5 rounded-full bg-zinc-950 shadow-[0_0_12px_rgba(24,24,27,0.45)] dark:bg-zinc-50 dark:shadow-[0_0_16px_rgba(255,255,255,0.45)] ${
              collapsed ? "right-2 top-1/2 -translate-y-1/2" : "left-2.5 top-1/2 -translate-y-1/2"
            }`}
          />
        ) : null}
        <Icon strokeWidth={1.2} className="size-5 shrink-0" />
        <AnimatePresence initial={false}>
          {!collapsed ? (
            <motion.span
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.18 }}
              className="text-sm font-medium"
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
        {collapsed ? (
          <span className="pointer-events-none absolute left-[calc(100%+0.9rem)] top-1/2 hidden -translate-y-1/2 translate-x-[-4px] rounded-full border border-zinc-200/70 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 opacity-0 shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 lg:block">
            {label}
          </span>
        ) : null}
      </motion.span>
    </Link>
  );
}

function SidebarContent({
  isCollapsed,
  mobile = false,
  onToggle,
  onNavigate,
}: {
  isCollapsed: boolean;
  mobile?: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="group relative flex h-full flex-col rounded-[2rem] border border-zinc-200/60 bg-zinc-50/80 p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-xl transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/85 dark:shadow-[0_10px_34px_rgba(0,0,0,0.28)]">
      <motion.div
        layout
        transition={{ duration: 0.3, ease: fluidEase }}
        className={`flex h-14 items-center rounded-[1.4rem] bg-white text-zinc-950 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-colors duration-500 dark:bg-zinc-900 dark:text-zinc-50 dark:shadow-[0_10px_34px_rgba(0,0,0,0.24)] ${
          isCollapsed ? "justify-center px-0" : "justify-between gap-3 px-3"
        }`}
      >
        <AnimatePresence initial={false}>
          {!isCollapsed ? (
            <motion.div
              layout
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.22 }}
              className="flex min-w-0 items-center gap-3"
            >
              <Sparkles strokeWidth={1.2} className="size-5 shrink-0" />
              <div className="min-w-0 overflow-hidden whitespace-nowrap">
                <p className="text-sm font-medium tracking-normal">MF Digital</p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">İşletim Merkezi</p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <motion.button
          layout
          type="button"
          onClick={onToggle}
          whileHover={{ scale: 1.06 }}
          whileTap={{ rotate: 8, scale: 0.92 }}
          transition={{ duration: 0.22, ease: fluidEase }}
          className="flex size-10 shrink-0 items-center justify-center rounded-[1.05rem] border border-zinc-200/70 bg-zinc-50 text-zinc-600 transition-colors duration-500 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          aria-label={isCollapsed ? "Menüyü genişlet" : "Menüyü daralt"}
        >
          <motion.span
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={{ duration: 0.28, ease: fluidEase }}
            className="flex items-center justify-center"
          >
            <Menu strokeWidth={1.35} className="size-5" />
          </motion.span>
        </motion.button>
      </motion.div>

      <nav className="mt-8 flex flex-1 flex-col gap-3 overflow-hidden">
        {navItems.map(({ label, href, icon, matchPaths }) => (
          <SidebarNavItem
            key={href}
            active={pathname === href || matchPaths?.includes(pathname) === true}
            collapsed={isCollapsed}
            href={href}
            icon={icon}
            label={label}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      <div className={`overflow-hidden pt-3 ${mobile ? "pb-10" : ""}`}>
        <UserProfileMenu collapsed={isCollapsed} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

function DashboardHeader({
  offset,
  now,
  isMobileMenuOpen,
  isNotificationsOpen,
  onNotificationsOpenChange,
  onToggleMenu,
  onOpenSearch,
}: {
  offset: number;
  now: string;
  isMobileMenuOpen: boolean;
  isNotificationsOpen: boolean;
  onNotificationsOpenChange: (open: boolean) => void;
  onToggleMenu: () => void;
  onOpenSearch: () => void;
}) {
  return (
    <motion.header
      animate={{ left: offset }}
      transition={sidebarSpring}
      className="fixed right-0 top-0 z-[50] border-b border-zinc-200/50 bg-zinc-50/82 px-4 pb-3 pt-4 backdrop-blur-md transition-colors duration-500 dark:border-zinc-800/80 dark:bg-zinc-950/82 sm:px-6 md:pt-5 lg:pr-8"
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onToggleMenu}
            className="flex h-11 w-11 items-center justify-center rounded-[1rem] border border-zinc-200/70 bg-white text-zinc-950 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-xl transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 md:hidden"
            aria-label={isMobileMenuOpen ? "Navigasyon menüsünü kapat" : "Navigasyon menüsünü aç"}
          >
            <motion.span
              animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.22, ease: fluidEase }}
              className="flex items-center justify-center"
            >
              {isMobileMenuOpen ? (
                <X strokeWidth={1.2} className="size-5" />
              ) : (
                <Menu strokeWidth={1.2} className="size-5" />
              )}
            </motion.span>
          </button>
          <div className="hidden items-center gap-3 rounded-full border border-zinc-200/70 bg-white/86 px-4 py-2 text-xs text-zinc-500 shadow-[0_8px_30px_rgb(0,0,0,0.03)] transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/86 dark:text-zinc-400 md:flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/80" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-medium uppercase tracking-[0.2em]">Canlı Veri</span>
            <span className="hidden items-center gap-2 lg:flex">
              <Clock3 strokeWidth={1.2} className="size-3.5" />
              {now}
            </span>
          </div>
        </div>
        <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-4">
          <Popover.Root open={isNotificationsOpen} onOpenChange={onNotificationsOpenChange}>
            <Popover.Trigger asChild>
              <NotificationsButton />
            </Popover.Trigger>
            <NotificationCenter onClose={() => onNotificationsOpenChange(false)} />
          </Popover.Root>
          <SearchBar onOpen={onOpenSearch} />
        </div>
      </div>
    </motion.header>
  );
}

function CommandPalette({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-[var(--command-overlay)] backdrop-blur-md"
            aria-label="Komut menüsünü kapat"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed left-1/2 top-[12vh] z-[70] w-[min(92vw,720px)] -translate-x-1/2 overflow-hidden rounded-[2rem] border border-zinc-200/70 bg-white/92 shadow-[0_28px_100px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-900/92"
          >
            <CommandMenu className="bg-transparent">
              <div className="border-b border-zinc-200/70 p-5 transition-colors duration-500 dark:border-zinc-800">
                <CommandMenu.Input
                  autoFocus
                  placeholder="Proje, analiz veya aksiyon ara..."
                  className="w-full bg-transparent text-lg text-zinc-950 outline-none placeholder:text-zinc-400 dark:text-zinc-50"
                />
              </div>
              <CommandMenu.List className="max-h-[60vh] overflow-y-auto p-3">
                <CommandMenu.Empty className="px-4 py-10 text-center text-sm text-zinc-500">Sonuç bulunamadı.</CommandMenu.Empty>
                {commandGroups.map((group) => (
                  <CommandMenu.Group
                    key={group.heading}
                    heading={group.heading}
                    className="px-1 py-2 text-xs font-medium uppercase tracking-[0.24em] text-zinc-400 [&_[cmdk-group-items]]:mt-2"
                  >
                    {group.items.map(({ label, meta, shortcut, icon: Icon }) => (
                      <CommandMenu.Item
                        key={label}
                        value={label}
                        onSelect={onClose}
                        className="flex cursor-pointer items-center justify-between rounded-[1.25rem] px-4 py-3 text-sm text-zinc-600 outline-none transition-colors duration-300 data-[selected=true]:bg-zinc-100 data-[selected=true]:text-zinc-950 dark:text-zinc-300 dark:data-[selected=true]:bg-zinc-800/70 dark:data-[selected=true]:text-zinc-50"
                      >
                        <div className="flex items-center gap-3">
                          <Icon strokeWidth={1.2} className="size-4" />
                          <div>
                            <p className="font-medium">{label}</p>
                            <p className="text-xs text-zinc-400">{meta}</p>
                          </div>
                        </div>
                        <kbd className="rounded-full border border-zinc-200/70 bg-white px-2 py-1 text-[10px] text-zinc-400 transition-colors duration-500 dark:border-zinc-800 dark:bg-zinc-950">
                          {shortcut}
                        </kbd>
                      </CommandMenu.Item>
                    ))}
                  </CommandMenu.Group>
                ))}
              </CommandMenu.List>
            </CommandMenu>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSidebarReady, setIsSidebarReady] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [now, setNow] = useState("");

  useLayoutEffect(() => {
    try {
      const storedState = window.localStorage.getItem(sidebarStorageKey);
      if (storedState === "true") {
        setIsCollapsed(true);
      }
    } finally {
      setIsSidebarReady(true);
    }
  }, []);

  useEffect(() => {
    const formatNow = () =>
      setNow(
        new Intl.DateTimeFormat("tr-TR", {
          weekday: "long",
          day: "numeric",
          month: "long",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );

    formatNow();
    const timer = window.setInterval(formatNow, 60000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const syncLayout = () => {
      setIsDesktop(mediaQuery.matches);
      if (mediaQuery.matches) setIsMobileMenuOpen(false);
    };

    syncLayout();
    mediaQuery.addEventListener("change", syncLayout);
    return () => mediaQuery.removeEventListener("change", syncLayout);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsCommandOpen((open) => !open);
        setIsNotificationsOpen(false);
      }

      if (event.key === "Escape") {
        setIsCommandOpen(false);
        setIsNotificationsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const desktopOffset = !isDesktop ? 0 : isCollapsed ? collapsedContentOffset : expandedContentOffset;
  const handleSidebarToggle = () => {
    setIsCollapsed((current) => {
      const nextState = !current;
      window.localStorage.setItem(sidebarStorageKey, String(nextState));
      return nextState;
    });
  };

  return (
    <div className={`min-h-screen overflow-x-clip bg-[var(--dashboard-mesh)] text-zinc-950 transition-colors duration-500 dark:text-zinc-50 ${isSidebarReady ? "opacity-100" : "opacity-0"}`}>
      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
      <DashboardHeader
        offset={desktopOffset}
        now={now}
        isMobileMenuOpen={isMobileMenuOpen}
        isNotificationsOpen={isNotificationsOpen}
        onNotificationsOpenChange={(open) => {
          setIsNotificationsOpen(open);
          if (open) setIsCommandOpen(false);
        }}
        onToggleMenu={() => setIsMobileMenuOpen((current) => !current)}
        onOpenSearch={() => setIsCommandOpen(true)}
      />

      <motion.aside
        animate={{ width: isCollapsed ? collapsedSidebarWidth : expandedSidebarWidth }}
        transition={sidebarSpring}
        className="fixed inset-y-5 left-5 z-30 hidden md:block"
      >
        <SidebarContent isCollapsed={isCollapsed} onToggle={handleSidebarToggle} />
      </motion.aside>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-[var(--command-overlay)] backdrop-blur-sm md:hidden"
              aria-label="Navigasyonu kapat"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={sidebarSpring}
              className="fixed inset-y-4 left-4 right-4 z-50 max-w-[18rem] md:hidden"
            >
              <div className="relative h-full">
                <SidebarContent
                  isCollapsed={false}
                  mobile
                  onToggle={() => setIsMobileMenuOpen(false)}
                  onNavigate={() => setIsMobileMenuOpen(false)}
                />
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      <motion.div animate={{ marginLeft: desktopOffset }} transition={sidebarSpring} className="min-w-0 md:block">
        <main className="relative overflow-x-clip px-4 pb-5 pt-24 sm:px-6 md:px-8 md:pt-28 xl:px-12">
          <div className="mx-auto max-w-[1600px]">{children}</div>
        </main>
      </motion.div>
    </div>
  );
}
