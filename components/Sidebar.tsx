"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  badge?: string;
  matchPrefix?: string;
};

const top: NavItem[] = [
  { href: "/", label: "대시보드" },
  { href: "/actions", label: "Next Action", badge: "3" },
  { href: "/revenue", label: "매출 분석" },
];

const data: NavItem[] = [
  { href: "/companies", label: "고객 기업", matchPrefix: "/companies" },
  { href: "/deals", label: "딜" },
  { href: "/activities", label: "활동" },
];

const tools: NavItem[] = [
  { href: "/reports", label: "주간 리포트" },
  { href: "/settings", label: "설정" },
];

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const isActive =
    pathname === item.href ||
    (item.matchPrefix && pathname.startsWith(item.matchPrefix));
  return (
    <Link href={item.href} className={`nav-link${isActive ? " active" : ""}`}>
      <span>{item.label}</span>
      {item.badge && (
        <span className="ml-auto bg-rose-500 text-white text-[10px] px-1.5 rounded-full">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname() ?? "/";
  return (
    <aside className="w-56 h-full bg-slate-900 text-slate-200 flex flex-col">
      <div className="px-5 py-5 border-b border-slate-800">
        <div className="text-base font-bold tracking-tight">Makers</div>
        <div className="text-xs text-slate-400 mt-1.5">Marketing CRM</div>
      </div>
      <nav className="flex-1 py-3 text-sm overflow-y-auto">
        {top.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
        <div className="px-5 mt-4 mb-1 text-[11px] uppercase tracking-wider text-slate-500">
          데이터
        </div>
        {data.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
        <div className="px-5 mt-4 mb-1 text-[11px] uppercase tracking-wider text-slate-500">
          Tools
        </div>
        {tools.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>
      <div className="px-5 py-3 border-t border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
            박
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-slate-200">박영업</div>
            <div className="text-slate-500 truncate">park@makers.co</div>
          </div>
          <Link
            href="/login"
            className="text-[11px] text-slate-400 hover:text-slate-200"
          >
            로그아웃
          </Link>
        </div>
      </div>
    </aside>
  );
}
