"use client";

import Link from "next/link";
import { useState } from "react";
import Modal from "@/components/Modal";
import { EASE, useAnimateInView } from "@/lib/chart";

export default function ActionsPage() {
  const [openDone, setOpenDone] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="text-lg font-semibold text-slate-900">오늘의 액션</h1>
          <span className="text-xs text-slate-500">2026-05-14 (목) · 09:12 분석</span>
        </div>
        <button
          onClick={() => alert("AI 재분석 (샘플)")}
          className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50 text-slate-700"
        >
          재분석
        </button>
      </header>

      <div className="max-w-4xl mx-auto px-8 pt-12 pb-32">
        <Hero />
        <Divider />
        <HistorySection />
        <Divider />
        <AnalysisSection />
      </div>

      <StickyCTA onStart={() => setOpenDone(true)} />

      <Modal
        open={openDone}
        onClose={() => setOpenDone(false)}
        title="활동에 추가됨"
        width={420}
        footer={
          <button
            onClick={() => setOpenDone(false)}
            className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            확인
          </button>
        }
      >
        <p className="text-sm text-slate-600">
          activities에 '다음 액션'으로 등록됐습니다. 마감 4시간 전 슬랙으로 알림이 전송됩니다.
        </p>
      </Modal>
      <Link href="#" className="hidden" />
    </>
  );
}

function Divider() {
  return <div className="my-12 h-px bg-slate-100" />;
}

function SectionEyebrow({
  label,
  tone = "slate",
}: {
  label: string;
  tone?: "rose" | "slate" | "emerald";
}) {
  const cls = {
    rose: "text-rose-600",
    slate: "text-slate-500",
    emerald: "text-emerald-700",
  }[tone];
  return (
    <div className="mb-4">
      <span className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${cls}`}>
        {label}
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section>
      <SectionEyebrow label="우선 처리 액션" tone="rose" />

      <h2 className="text-[34px] leading-[1.2] font-bold text-slate-900 tracking-tight">
        박지영 팀장 후속 통화 ·{" "}
        <span className="text-rose-600">응답률 최고 시간대 30분 전</span>
      </h2>

      <div className="mt-6 grid grid-cols-4 gap-x-6 gap-y-3 pt-5 border-t border-slate-100">
        <Stat
          k="기업 · 딜"
          v={
            <Link href="/companies/c1" className="hover:underline">
              (주)다온소프트 · 1.2억
            </Link>
          }
        />
        <Stat
          k="상태"
          v={<span className="text-rose-700 font-semibold">14일 무응답</span>}
        />
        <Stat
          k="위험 진입까지"
          v={<span className="font-bold tabular-nums">28h 12m</span>}
        />
        <Stat
          k="응답률 윈도우"
          v={<span className="text-emerald-700 font-semibold">10–11시 (30분 후)</span>}
        />
      </div>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] text-slate-500 mb-0.5">{k}</div>
      <div className="text-sm text-slate-900">{v}</div>
    </div>
  );
}

const history = [
  {
    date: "04-27",
    day: "월",
    type: "메일",
    desc: "견적 리마인드 메일 발송",
    outcome: "무응답",
    outcomeTone: "rose" as const,
  },
  {
    date: "04-23",
    day: "목",
    type: "미팅",
    desc: "4월 광고안 검토 미팅 (60분)",
    outcome: "후속 견적 합의",
    outcomeTone: "emerald" as const,
  },
  {
    date: "04-15",
    day: "수",
    type: "제안서",
    desc: "1차 제안서 발송 (다온_4월_제안서_v1.pdf)",
    outcome: "확인 안됨",
    outcomeTone: "slate" as const,
  },
  {
    date: "04-08",
    day: "수",
    type: "메일",
    desc: "제안서 일정 안내",
    outcome: "회신 수신",
    outcomeTone: "emerald" as const,
  },
  {
    date: "04-01",
    day: "수",
    type: "통화",
    desc: "첫 미팅 일정 조율 (20분)",
    outcome: "4/2 미팅 확정",
    outcomeTone: "emerald" as const,
  },
];

function HistorySection() {
  return (
    <section>
      <SectionEyebrow label="활동 이력" />
      <ul className="space-y-0">
        {history.map((h, i) => {
          const tone = {
            rose: "text-rose-600",
            emerald: "text-emerald-700",
            slate: "text-slate-500",
          }[h.outcomeTone];
          return (
            <li
              key={i}
              className="grid grid-cols-[64px_56px_1fr_auto] gap-4 items-baseline py-3 border-b border-slate-100 last:border-b-0"
            >
              <div className="text-sm text-slate-500 tabular-nums">
                {h.date}
                <span className="text-[10px] text-slate-400 ml-1">({h.day})</span>
              </div>
              <div className="text-[11px] text-slate-600 font-medium">{h.type}</div>
              <div className="text-sm text-slate-800">{h.desc}</div>
              <div className={`text-xs font-medium ${tone}`}>{h.outcome}</div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const compares = [
  {
    label: "채널",
    a: { name: "통화", value: 65, color: "bg-emerald-500", textColor: "text-emerald-700" },
    b: { name: "메일", value: 20, color: "bg-slate-300", textColor: "text-slate-500" },
    unit: "% 응답률",
    note: "무응답 7일 이상 컨택 후속 시도 결과",
  },
  {
    label: "시간대",
    a: { name: "10–11시", value: 65, color: "bg-emerald-500", textColor: "text-emerald-700" },
    b: { name: "그 외", value: 28, color: "bg-slate-300", textColor: "text-slate-500" },
    unit: "% 응답률",
    note: "박지영 팀장 최근 6개월 통화 로그",
  },
  {
    label: "실종 확률",
    a: { name: "오늘", value: 38, color: "bg-amber-500", textColor: "text-amber-700" },
    b: { name: "+16일 후", value: 73, color: "bg-rose-500", textColor: "text-rose-700" },
    unit: "% 자연 실종",
    note: "현재 액션 보류 시 30일차 예상치",
  },
  {
    label: "응답 경과",
    a: { name: "산업 평균", value: 50, color: "bg-slate-400", textColor: "text-slate-600" },
    b: { name: "현재", value: 100, color: "bg-rose-500", textColor: "text-rose-700" },
    unit: "% (평균 대비)",
    note: "SaaS 1억대 제안서. 평균 7–10일 → 현재 14일",
  },
];

function AnalysisSection() {
  return (
    <section>
      <SectionEyebrow label="추천 근거" tone="emerald" />
      <h3 className="text-xl font-semibold text-slate-900 mb-1">
        통화가 메일보다 3.2배 효과적
      </h3>
      <p className="text-sm text-slate-600 mb-6">
        4개 데이터 포인트 비교. 모두 통화 · 지금 시간대를 가리킴.
      </p>

      <ul className="space-y-5">
        {compares.map((c) => (
          <li key={c.label}>
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {c.label}
              </span>
              <span className="text-[11px] text-slate-400">{c.note}</span>
            </div>
            <CompareBar a={c.a} b={c.b} unit={c.unit} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function CompareBar({
  a,
  b,
  unit,
}: {
  a: { name: string; value: number; color: string; textColor: string };
  b: { name: string; value: number; color: string; textColor: string };
  unit: string;
}) {
  const max = Math.max(a.value, b.value, 100);
  return (
    <div className="space-y-1.5">
      <BarRow item={a} max={max} unit={unit} bold />
      <BarRow item={b} max={max} unit={unit} />
    </div>
  );
}

function BarRow({
  item,
  max,
  unit,
  bold,
}: {
  item: { name: string; value: number; color: string; textColor: string };
  max: number;
  unit: string;
  bold?: boolean;
}) {
  const width = (item.value / max) * 100;
  const [ref, mounted] = useAnimateInView<HTMLDivElement>();
  return (
    <div ref={ref} className="grid grid-cols-[80px_1fr_60px] items-center gap-3 text-sm">
      <span
        className={`${item.textColor} ${bold ? "font-semibold" : "font-medium"} truncate`}
      >
        {item.name}
      </span>
      <div className="h-6 bg-slate-50 rounded-md overflow-hidden">
        <div
          className={`${item.color} h-full rounded-md`}
          style={{
            width: `${width}%`,
            transformOrigin: "left center",
            transform: mounted ? "scaleX(1)" : "scaleX(0)",
            transition: `transform 0.8s ${EASE}`,
          }}
        />
      </div>
      <span
        className={`${item.textColor} ${bold ? "font-bold" : "font-medium"} text-right tabular-nums`}
        style={{
          opacity: mounted ? 1 : 0,
          transition: `opacity 0.4s ease-out 600ms`,
        }}
      >
        {item.value}
        <span className="text-[10px] text-slate-400 ml-0.5">{unit.replace(/^%\s?/, "")}</span>
      </span>
    </div>
  );
}

function StickyCTA({ onStart }: { onStart: () => void }) {
  return (
    <div className="fixed left-56 right-0 bottom-6 z-40 pointer-events-none flex justify-center px-4">
      <div className="pointer-events-auto bg-white border border-slate-200 rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.14)] pl-5 pr-2 py-2 flex items-center gap-4">
        <div className="text-sm">
          <span className="text-slate-500">박지영 · 1.2억 · </span>
          <span className="font-semibold text-slate-900">윈도우 30분 후</span>
        </div>
        <button
          onClick={() => alert("캘린더에 10:00 통화 일정 추가 (샘플)")}
          className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-full whitespace-nowrap"
        >
          10시 예약
        </button>
        <button
          onClick={onStart}
          className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-slate-800 whitespace-nowrap"
        >
          지금 통화 시작 →
        </button>
      </div>
    </div>
  );
}
