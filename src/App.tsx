import { useCallback, useEffect, useRef, useState } from "react";
import {
  Archive,
  BookOpen,
  Check,
  ChevronRight,
  Library,
  Menu,
  Shield,
  ShieldCheck,
  X,
} from "lucide-react";
import { HeaderTools } from "./components/HeaderTools";
import { Catalog } from "./pages/Catalog";
import { Detail } from "./pages/Detail";
import { Sources } from "./pages/Sources";
import { armsCatalog, catalogFor, catalogs, items, smokingCatalog } from "./data";
const navigation = [
  { path: "/", label: "図鑑トップ", icon: Library },
  { ...smokingCatalog, icon: BookOpen },
  { ...armsCatalog, icon: Shield },
  { path: "/sources", label: "資料・出典", icon: Archive, divider: true },
];
export default function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || "/");
  const [menu, setMenu] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    error: boolean;
  } | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  const path = route.split("?")[0];
  const notify = useCallback(
    (text: string, error = false) => setMessage({ text, error }),
    [],
  );
  useEffect(() => {
    const handle = () => {
      setRoute(window.location.hash.slice(1) || "/");
      setMenu(false);
    };
    window.addEventListener("hashchange", handle);
    return () => window.removeEventListener("hashchange", handle);
  }, []);
  useEffect(() => {
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [route]);
  useEffect(() => {
    if (!menu) return;
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".sidebar nav a"),
    );
    const toggle = document.querySelector<HTMLButtonElement>(".mobile-menu");
    const focusable = [...links, ...(toggle ? [toggle] : [])];
    links[0]?.focus();
    function keydown(event: KeyboardEvent) {
      if (document.querySelector("dialog[open]")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setMenu(false);
      }
      if (event.key !== "Tab") return;
      const index = focusable.indexOf(
        document.activeElement as HTMLAnchorElement,
      );
      if (event.shiftKey && index <= 0) {
        event.preventDefault();
        focusable.at(-1)?.focus();
      }
      if (!event.shiftKey && (index === focusable.length - 1 || index === -1)) {
        event.preventDefault();
        focusable[0]?.focus();
      }
    }
    document.addEventListener("keydown", keydown);
    return () => {
      document.removeEventListener("keydown", keydown);
      toggle?.focus();
    };
  }, [menu]);
  useEffect(() => {
    if (!message || message.error) return;
    const timer = window.setTimeout(() => setMessage(null), 6000);
    return () => window.clearTimeout(timer);
  }, [message]);
  const catalog = catalogs.find((entry) => entry.path === path);
  const isDetail = path.startsWith("/item/");
  const item = isDetail ? items.find((entry) => entry.id === path.slice(6)) : undefined;
  const activePath = item ? catalogFor(item).path : path;
  const active = navigation.find((page) => page.path === activePath);
  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
      >
        本文へ移動
      </a>
      <aside className={`sidebar ${menu ? "open" : ""}`}>
        <a href="#/" className="brand">
          <span className="brand-mark">
            <BookOpen size={25} strokeWidth={1.2} />
          </span>
          <span>
            SMOKE
            <br />
            ARCHIVE<small>創作用キャラクター図鑑</small>
          </span>
        </a>
        <div className="sidebar-label">THE ARCHIVE</div>
        <nav aria-label="メインナビゲーション">
          {navigation.map((nav) => (
            <a
              key={nav.path}
              href={`#${nav.path}`}
              className={`${activePath === nav.path ? "active" : ""} ${nav.divider ? "nav-divider" : ""}`}
              aria-current={activePath === nav.path ? "page" : undefined}
            >
              <nav.icon size={18} strokeWidth={1.6} />
              <span>{nav.label}</span>
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="eyebrow">FOR FICTION & RESEARCH</span>
          <p>
            成人キャラクターの
            <br />
            創作・時代考証のための資料集
          </p>
          <div>
            <span className="status-dot" />
            表示モードを保存
          </div>
        </div>
      </aside>
      {menu && (
        <button
          className="menu-backdrop"
          aria-label="メニューを閉じる"
          onClick={() => setMenu(false)}
        />
      )}
      <div className="main-shell">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            aria-label={menu ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className="breadcrumb">
            <span>SMOKE ARCHIVE</span>
            <ChevronRight size={12} />
            <span>{active?.label ?? "ページが見つかりません"}</span>
          </div>
          <div className="topbar-right">
            <span className="adult-label">20+ 創作資料</span>
            <a href="#/sources" aria-label="出典と編集方針">
              <ShieldCheck size={15} />
              <span>出典と編集方針</span>
            </a>
            <HeaderTools notify={notify} />
          </div>
        </header>
        <main id="main-content" ref={mainRef} tabIndex={-1}>
          {path === "/" ? (
            <Catalog key="home" home />
          ) : catalog ? (
            <Catalog key={catalog.path} catalog={catalog} />
          ) : isDetail ? (
            <Detail item={item} />
          ) : path === "/sources" ? (
            <Sources />
          ) : (
            <div className="empty-state">
              <h1>ページが見つかりません</h1>
              <a href="#/">図鑑トップへ戻る</a>
            </div>
          )}
          <footer className="footer">
            <div>
              <BookOpen size={18} />
              <span>
                SMOKE ARCHIVE <small>創作・調査用資料</small>
              </span>
            </div>
            <p>
              喫煙を推奨するサイトではありません。すべてのたばこ製品に健康リスクがあり、電子タバコも無害ではありません。
              <a href="#/sources">資料と利用上の注意</a>
            </p>
          </footer>
        </main>
        {message && (
          <div
            className={`toast ${message.error ? "error" : ""}`}
            role={message.error ? "alert" : "status"}
          >
            {!message.error && <Check size={18} />}
            <p>{message.text}</p>
            <button
              className="icon-button"
              aria-label="通知を閉じる"
              onClick={() => setMessage(null)}
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
