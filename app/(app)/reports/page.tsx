"use client";

import { useMemo, useState } from "react";
import {
  type ChannelRow,
  type DealHighlight,
  type FunnelRow,
  type KpiMetric,
  type PipelineSnapshot,
  type WeekReport,
  weeklyReports,
} from "@/lib/mock";
import { CHART_COLORS, EASE, useAnimateInView } from "@/lib/chart";

export default function ReportsPage() {
  const [slackOn, setSlackOn] = useState(true);
  const [emailOn, setEmailOn] = useState(false);
  const [weekId, setWeekId] = useState(weeklyReports[0].id);

  const report = useMemo<WeekReport>(
    () => weeklyReports.find((w) => w.id === weekId) ?? weeklyReports[0],
    [weekId],
  );

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-slate-900">주간 영업 보고</h1>
        <div className="flex items-center gap-2">
          <select
            value={weekId}
            onChange={(e) => setWeekId(e.target.value)}
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-md"
          >
            {weeklyReports.map((w) => (
              <option key={w.id} value={w.id}>
                {w.periodLabel}
              </option>
            ))}
          </select>
          <button
            onClick={() => alert("PDF 다운로드 (샘플)")}
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
          >
            PDF
          </button>
          <button
            onClick={() => alert("클립보드에 복사 완료 (샘플)")}
            className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            클립보드 복사
          </button>
        </div>
      </header>

      <div className="p-8 grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <article className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-8">
            <ReportMeta report={report} />
            <ExecutiveSummary report={report} />

            <Section num="1" title="파이프라인 현황">
              <PipelineFunnel pipeline={report.pipeline} delta={report.pipelineDelta} />
            </Section>

            <Section num="2" title="핵심 지표 (KPI)">
              <KpiTable kpi={report.kpi} />
            </Section>

            <Section num="3" title="단계별 전환율">
              <ConversionTable funnel={report.funnel} note={report.bottleneckNote} />
            </Section>

            <Section num="4" title="거래 동향">
              <DealActivity winLoss={report.winLoss} />
            </Section>

            <Section num="5" title="위험 거래 모니터링">
              <WatchlistTable deals={report.riskDeals} />
            </Section>

            <Section num="6" title="클로징 임박 거래">
              <ClosingTable deals={report.momentumDeals} />
            </Section>

            <Section num="7" title="차주 우선 액션" last>
              <ActionList bets={report.nextWeekBets} />
            </Section>
          </article>

          <article className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-8">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-3">
              본부 분석 의견
            </div>
            <ol className="space-y-3 text-[15px] text-slate-700 leading-[1.75]">
              {report.aiInsight.paragraphs.map((p, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-slate-400 font-semibold tabular-nums shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>

        <aside className="space-y-6">
          <section className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5">
            <div className="flex items-baseline justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">채널별 성과</h3>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                계약 금액
              </span>
            </div>
            <ChannelBarChart channels={report.channels} />
            <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
              ROI 산정: 채널별 신규 계약 금액 ÷ 발생 리드 수
            </p>
          </section>

          <section className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">자동 발송 설정</h3>
            <div className="space-y-3 text-sm">
              <Toggle label="슬랙 자동 발송" on={slackOn} onChange={setSlackOn} />
              <div className="text-xs text-slate-500">매주 월요일 9시 #영업팀</div>
              <hr className="border-slate-100" />
              <Toggle label="이메일 발송" on={emailOn} onChange={setEmailOn} />
              <div className="text-xs text-slate-500">대표 / 임원진</div>
            </div>
            <button
              onClick={() => alert("설정 저장 완료 (샘플)")}
              className="mt-4 w-full px-3 py-2 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
            >
              설정 저장
            </button>
          </section>

          <section className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">발송 이력</h3>
            <ul className="text-sm space-y-3">
              {weeklyReports.map((w) => (
                <li key={w.id} className="flex justify-between items-center">
                  <span className="text-slate-700 tabular-nums">
                    {w.periodLabel.slice(0, 10)}
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-600 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    발송
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}

function ReportMeta({ report }: { report: WeekReport }) {
  return (
    <div className="pb-6 mb-7 border-b border-slate-200">
      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-2">
        영업본부 · Weekly Sales Report
      </div>
      <div className="flex items-baseline justify-between flex-wrap gap-2">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight tabular-nums">
          {report.periodLabel}
        </h2>
        <div className="text-xs text-slate-500 tabular-nums">
          발행: {report.sentAt}
        </div>
      </div>
    </div>
  );
}

function ExecutiveSummary({ report }: { report: WeekReport }) {
  const items = [
    {
      label: "주간 매출",
      value: report.kpi.activeAmount.value,
      sub: report.kpi.activeAmount.delta,
      tone: report.kpi.activeAmount.tone,
    },
    {
      label: "전환율 (제안→계약)",
      value: `${report.funnel[report.funnel.length - 1].current}%`,
      sub: `목표 ${report.funnel[report.funnel.length - 1].target}% 대비 미달`,
      tone: "warn" as const,
    },
    {
      label: "위험 거래",
      value: `${report.riskDeals.length}건`,
      sub: `총 ${sumDeals(report.riskDeals)}억 정체`,
      tone: "warn" as const,
    },
    {
      label: "차주 클로징 가능",
      value: `${report.momentumDeals.length}건`,
      sub: `총 ${sumDeals(report.momentumDeals)}억 후보`,
      tone: "good" as const,
    },
  ];

  return (
    <section className="mb-9">
      <h3 className="text-sm font-bold text-slate-900 mb-1">요약</h3>
      <p className="text-[13px] text-slate-600 leading-relaxed mb-4">
        {report.headline}
      </p>
      <div className="grid grid-cols-4 gap-3">
        {items.map((it) => (
          <SummaryStat key={it.label} {...it} />
        ))}
      </div>
    </section>
  );
}

function sumDeals(deals: DealHighlight[]): string {
  const total = deals.reduce((s, d) => {
    const m = d.amountText.match(/([\d.]+)/);
    return s + (m ? parseFloat(m[1]) : 0);
  }, 0);
  return total.toFixed(1);
}

function SummaryStat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "good" | "warn" | "flat";
}) {
  const accent = {
    good: "text-emerald-700",
    warn: "text-rose-700",
    flat: "text-slate-700",
  }[tone];
  return (
    <div className="border border-slate-200/70 rounded-xl p-3.5">
      <div className="text-[11px] text-slate-500">{label}</div>
      <div className={`mt-1.5 text-xl font-bold tabular-nums ${accent}`}>{value}</div>
      <div className="text-[11px] text-slate-500 mt-1">{sub}</div>
    </div>
  );
}

function Section({
  num,
  title,
  children,
  last,
}: {
  num: string;
  title: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <section className={last ? "" : "mb-9"}>
      <h3 className="text-sm font-bold text-slate-900 mb-3">
        <span className="text-slate-400 mr-2 tabular-nums">{num}.</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

const FUNNEL_STAGES: { key: keyof PipelineSnapshot; label: string }[] = [
  { key: "lead", label: "리드" },
  { key: "meeting", label: "미팅" },
  { key: "proposal", label: "제안" },
  { key: "contract", label: "계약" },
];

function PipelineFunnel({
  pipeline,
  delta,
}: {
  pipeline: PipelineSnapshot;
  delta: Partial<PipelineSnapshot>;
}) {
  const maxValue = pipeline.lead;
  const [ref, mounted] = useAnimateInView<HTMLDivElement>();

  return (
    <div ref={ref} className="border border-slate-200/70 rounded-xl p-5 bg-slate-50/40">
      <ol className="space-y-0">
        {FUNNEL_STAGES.map((s, i) => {
          const v = pipeline[s.key];
          const d = delta[s.key] ?? 0;
          const widthPct = (v / maxValue) * 100;
          const nextV = i < FUNNEL_STAGES.length - 1 ? pipeline[FUNNEL_STAGES[i + 1].key] : null;
          const convRate = nextV !== null && v > 0 ? Math.round((nextV / v) * 100) : null;
          const dropOff = nextV !== null ? v - nextV : null;
          const delay = i * 110;

          return (
            <li key={s.key}>
              <div className="grid grid-cols-[80px_1fr_120px] items-center gap-4 py-2.5">
                <div className="text-sm font-medium text-slate-700">{s.label}</div>
                <div className="h-9 bg-slate-100 rounded-md relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-indigo-500 rounded-md flex items-center px-3 overflow-hidden"
                    style={{
                      width: mounted ? `${widthPct}%` : "0%",
                      transition: `width 0.8s ${EASE} ${delay}ms`,
                    }}
                  >
                    <span
                      className="text-sm font-bold text-white tabular-nums whitespace-nowrap"
                      style={{
                        opacity: mounted ? 1 : 0,
                        transition: `opacity 0.4s ease-out ${delay + 400}ms`,
                      }}
                    >
                      {v}건
                    </span>
                  </div>
                </div>
                <div
                  className="text-right text-xs tabular-nums"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transition: `opacity 0.4s ease-out ${delay + 500}ms`,
                  }}
                >
                  {d !== 0 && (
                    <span className={d > 0 ? "text-emerald-600 font-semibold" : "text-rose-600 font-semibold"}>
                      {d > 0 ? "+" : ""}
                      {d} WoW
                    </span>
                  )}
                  {d === 0 && <span className="text-slate-400">±0 WoW</span>}
                </div>
              </div>

              {convRate !== null && (
                <div
                  className="grid grid-cols-[80px_1fr_120px] items-center gap-4 py-1"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transition: `opacity 0.4s ease-out ${delay + 600}ms`,
                  }}
                >
                  <div />
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span className="text-slate-400">↓</span>
                    <span className="font-semibold text-slate-700 tabular-nums">
                      {convRate}%
                    </span>
                    <span>전환</span>
                    <span className="text-slate-300">·</span>
                    <span className="tabular-nums">{dropOff}건 이탈</span>
                  </div>
                  <div />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-3 gap-2 text-center">
        <SecondaryStage label="진행중" v={pipeline.active} d={delta.active ?? 0} tone="blue" />
        <SecondaryStage label="완료" v={pipeline.done} d={delta.done ?? 0} tone="emerald" />
        <SecondaryStage label="실패" v={pipeline.fail} d={delta.fail ?? 0} tone="rose" />
      </div>
    </div>
  );
}

function SecondaryStage({
  label,
  v,
  d,
  tone,
}: {
  label: string;
  v: number;
  d: number;
  tone: "blue" | "emerald" | "rose";
}) {
  const accent = {
    blue: "text-blue-700",
    emerald: "text-emerald-700",
    rose: "text-rose-700",
  }[tone];
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">
        {label}
      </div>
      <div className="mt-0.5 flex items-baseline justify-center gap-1.5">
        <span className={`text-base font-bold tabular-nums ${accent}`}>{v}</span>
        {d > 0 && (
          <span className="text-[10px] text-emerald-700 font-semibold tabular-nums">+{d}</span>
        )}
      </div>
    </div>
  );
}

const KPI_ROWS: { key: keyof WeekReport["kpi"]; label: string }[] = [
  { key: "newLeads", label: "신규 리드" },
  { key: "leadToMeeting", label: "리드→미팅 전환율" },
  { key: "activeAmount", label: "진행중 딜 합계" },
  { key: "avgDealSize", label: "평균 딜 사이즈" },
  { key: "salesVelocity", label: "Sales Velocity (주당)" },
  { key: "closing", label: "마감 임박" },
];

function KpiTable({ kpi }: { kpi: WeekReport["kpi"] }) {
  return (
    <div className="border border-slate-200/70 rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr className="text-[11px] uppercase tracking-wider text-slate-500">
            <th className="text-left px-4 py-2.5 font-semibold">지표</th>
            <th className="text-right px-4 py-2.5 font-semibold">이번 주</th>
            <th className="text-right px-4 py-2.5 font-semibold">전주 대비</th>
            <th className="text-right px-4 py-2.5 font-semibold w-28">추세 (6주)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {KPI_ROWS.map((row) => {
            const m = kpi[row.key];
            const toneText =
              m.tone === "good"
                ? "text-emerald-700"
                : m.tone === "warn"
                  ? "text-rose-700"
                  : "text-slate-600";
            return (
              <tr key={row.key} className="hover:bg-slate-50/60">
                <td className="px-4 py-3 text-slate-800">{row.label}</td>
                <td className="px-4 py-3 text-right font-bold text-slate-900 tabular-nums">
                  {m.value}
                </td>
                <td className={`px-4 py-3 text-right tabular-nums ${toneText}`}>
                  {m.delta}
                </td>
                <td className="px-4 py-3 text-right">
                  {m.trend && (
                    <div className="inline-block">
                      <Sparkline values={m.trend} tone={m.tone} />
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ConversionTable({ funnel, note }: { funnel: FunnelRow[]; note: string }) {
  const worst = funnel.reduce((a, b) =>
    a.current / a.target < b.current / b.target ? a : b,
  );
  return (
    <div>
      <div className="border border-slate-200/70 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr className="text-[11px] uppercase tracking-wider text-slate-500">
              <th className="text-left px-4 py-2.5 font-semibold">구간</th>
              <th className="text-right px-4 py-2.5 font-semibold">이번 주</th>
              <th className="text-right px-4 py-2.5 font-semibold">전주</th>
              <th className="text-right px-4 py-2.5 font-semibold">목표</th>
              <th className="text-right px-4 py-2.5 font-semibold">갭</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {funnel.map((row) => {
              const isWorst = row === worst;
              const gap = row.current - row.target;
              const gapColor = gap >= 0 ? "text-emerald-700" : "text-rose-700";
              return (
                <tr
                  key={row.label}
                  className={isWorst ? "bg-rose-50/40" : "hover:bg-slate-50/60"}
                >
                  <td className="px-4 py-3 text-slate-800 flex items-center gap-2">
                    {row.label}
                    {isWorst && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-100 px-1.5 py-0.5 rounded">
                        병목
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900 tabular-nums">
                    {row.current}%
                  </td>
                  <td className="px-4 py-3 text-right text-slate-500 tabular-nums">
                    {row.prev}%
                  </td>
                  <td className="px-4 py-3 text-right text-slate-600 tabular-nums">
                    {row.target}%
                  </td>
                  <td className={`px-4 py-3 text-right font-semibold tabular-nums ${gapColor}`}>
                    {gap >= 0 ? "+" : ""}
                    {gap}%p
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-600 leading-relaxed">
        <span className="font-semibold text-slate-800">병목 분석:</span> {note}
      </p>
    </div>
  );
}

function DealActivity({ winLoss }: { winLoss: WeekReport["winLoss"] }) {
  const tracks = [
    {
      key: "wins",
      title: "Won",
      label: "신규 계약",
      tone: "emerald" as const,
      items: winLoss.wins,
      empty: "신규 계약 없음",
    },
    {
      key: "risks",
      title: "At Risk",
      label: "위험 진입",
      tone: "rose" as const,
      items: winLoss.risks,
      empty: "신규 위험 없음",
    },
    {
      key: "moves",
      title: "In Motion",
      label: "단계 변경",
      tone: "slate" as const,
      items: winLoss.moves,
      empty: "단계 변경 없음",
    },
  ];
  return (
    <div className="grid grid-cols-3 gap-3">
      {tracks.map(({ key, ...t }) => (
        <TrackCard key={key} {...t} />
      ))}
    </div>
  );
}

function TrackCard({
  title,
  label,
  tone,
  items,
  empty,
}: {
  title: string;
  label: string;
  tone: "emerald" | "rose" | "slate";
  items: { name: string; note: string }[];
  empty: string;
}) {
  const palette = {
    emerald: { border: "border-emerald-200/70", header: "text-emerald-700", dot: "bg-emerald-500" },
    rose: { border: "border-rose-200/70", header: "text-rose-700", dot: "bg-rose-500" },
    slate: { border: "border-slate-200/70", header: "text-slate-600", dot: "bg-slate-400" },
  }[tone];
  return (
    <div className={`border ${palette.border} rounded-xl p-4`}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className={`text-[10px] font-bold uppercase tracking-wider ${palette.header}`}>
            {title}
          </div>
          <div className="text-xs text-slate-500 mt-0.5">{label}</div>
        </div>
        <span className="text-base font-bold text-slate-900 tabular-nums">{items.length}</span>
      </div>
      {items.length === 0 ? (
        <div className="text-xs text-slate-400">{empty}</div>
      ) : (
        <ul className="space-y-2">
          {items.map((it, i) => (
            <li key={i} className="text-xs flex items-start gap-2">
              <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${palette.dot}`} />
              <div className="min-w-0">
                <div className="font-semibold text-slate-800 truncate">{it.name}</div>
                <div className="text-slate-600 leading-snug">{it.note}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function WatchlistTable({ deals }: { deals: DealHighlight[] }) {
  return (
    <div className="border border-slate-200/70 rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr className="text-[11px] uppercase tracking-wider text-slate-500">
            <th className="text-left px-4 py-2.5 font-semibold">거래 / 사유</th>
            <th className="text-left px-4 py-2.5 font-semibold w-40">담당자</th>
            <th className="text-right px-4 py-2.5 font-semibold w-20">금액</th>
            <th className="text-right px-4 py-2.5 font-semibold w-20">무응답</th>
            <th className="text-left px-4 py-2.5 font-semibold w-24">등급</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {deals.map((d, i) => {
            const days = d.daysSilent ?? 0;
            const tier =
              days >= 21
                ? { label: "CRITICAL", cls: "bg-rose-100 text-rose-700" }
                : days >= 14
                  ? { label: "HIGH", cls: "bg-rose-50 text-rose-700" }
                  : { label: "WARN", cls: "bg-amber-50 text-amber-700" };
            return (
              <tr key={i} className="hover:bg-slate-50/60 align-top">
                <td className="px-4 py-3">
                  <div className="text-slate-900 font-semibold">{d.name}</div>
                  <div className="text-xs text-slate-600 mt-0.5 leading-snug">
                    {d.reason}
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs whitespace-nowrap">
                  {d.meta}
                </td>
                <td className="px-4 py-3 text-right font-bold text-rose-700 tabular-nums whitespace-nowrap">
                  {d.amountText}
                </td>
                <td className="px-4 py-3 text-right text-slate-700 tabular-nums whitespace-nowrap">
                  {days}일
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded whitespace-nowrap ${tier.cls}`}
                  >
                    {tier.label}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ClosingTable({ deals }: { deals: DealHighlight[] }) {
  return (
    <div className="border border-slate-200/70 rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr className="text-[11px] uppercase tracking-wider text-slate-500">
            <th className="text-left px-4 py-2.5 font-semibold">거래 / 현 상태</th>
            <th className="text-left px-4 py-2.5 font-semibold w-40">담당자</th>
            <th className="text-right px-4 py-2.5 font-semibold w-20">금액</th>
            <th className="text-right px-4 py-2.5 font-semibold w-20">D-Day</th>
            <th className="text-left px-4 py-2.5 font-semibold w-24">단계</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {deals.map((d, i) => {
            const days = d.daysToClose ?? 0;
            const tier =
              days === 0
                ? { label: "WON", cls: "bg-emerald-100 text-emerald-700" }
                : days <= 3
                  ? { label: "IMMINENT", cls: "bg-emerald-50 text-emerald-700" }
                  : days <= 7
                    ? { label: "HOT", cls: "bg-amber-50 text-amber-700" }
                    : { label: "WARMING", cls: "bg-slate-100 text-slate-600" };
            return (
              <tr key={i} className="hover:bg-slate-50/60 align-top">
                <td className="px-4 py-3">
                  <div className="text-slate-900 font-semibold">{d.name}</div>
                  <div className="text-xs text-slate-600 mt-0.5 leading-snug">
                    {d.reason}
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs whitespace-nowrap">
                  {d.meta}
                </td>
                <td className="px-4 py-3 text-right font-bold text-emerald-700 tabular-nums whitespace-nowrap">
                  {d.amountText}
                </td>
                <td className="px-4 py-3 text-right text-slate-700 font-semibold tabular-nums whitespace-nowrap">
                  {days === 0 ? "성사" : `D-${days}`}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded whitespace-nowrap ${tier.cls}`}
                  >
                    {tier.label}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ActionList({ bets }: { bets: WeekReport["nextWeekBets"] }) {
  return (
    <ol className="space-y-2">
      {bets.map((bet, i) => (
        <li
          key={i}
          className="border border-slate-200/70 rounded-xl p-4 grid grid-cols-[28px_1fr_auto] gap-4 items-start"
        >
          <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center tabular-nums">
            {i + 1}
          </span>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-900">{bet.title}</div>
            <div className="text-xs text-slate-600 mt-1 leading-relaxed">{bet.reason}</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              기대 효과
            </div>
            <div className="text-xs font-bold text-slate-900 tabular-nums mt-0.5">
              {bet.impact}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Sparkline({
  values,
  tone,
}: {
  values: number[];
  tone: "good" | "warn" | "flat";
}) {
  const [ref, mounted] = useAnimateInView<SVGSVGElement>();
  if (!values || values.length < 2) return null;
  const w = 70;
  const h = 22;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const stepX = w / (values.length - 1);
  const points = values.map((v, i) => [i * stepX, h - ((v - min) / range) * h]);
  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join(" ");
  const stroke =
    tone === "good"
      ? CHART_COLORS.goodText
      : tone === "warn"
        ? CHART_COLORS.risk
        : CHART_COLORS.textMeta;
  const lastX = points[points.length - 1][0];
  const lastY = points[points.length - 1][1];
  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      className="overflow-visible"
    >
      <path
        d={path}
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        strokeDasharray={mounted ? "100 100" : "0 100"}
        style={{ transition: `stroke-dasharray 0.9s ${EASE}` }}
      />
      <circle
        cx={lastX}
        cy={lastY}
        r="2"
        fill={stroke}
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
          transform: mounted ? "scale(1)" : "scale(0)",
          transition: `transform 0.3s ${EASE} 900ms`,
        }}
      />
    </svg>
  );
}

function ChannelBarChart({ channels }: { channels: ChannelRow[] }) {
  const max = Math.max(...channels.map((c) => c.amountValue), 0.5);
  const [ref, mounted] = useAnimateInView<HTMLDivElement>();
  return (
    <div ref={ref} className="space-y-2.5">
      {channels.map((c, i) => {
        const pct = (c.amountValue / max) * 100;
        const isWinner = c.amountValue === max && c.amountValue > 0;
        const isZero = c.amountValue === 0;
        const barColor = isWinner
          ? "bg-indigo-600"
          : c.trend === "down"
            ? "bg-rose-300"
            : c.amountValue > 0
              ? "bg-indigo-300"
              : "bg-slate-200";
        const trendIcon = c.trend === "up" ? "▲" : c.trend === "down" ? "▼" : "—";
        const trendColor =
          c.trend === "up"
            ? "text-emerald-600"
            : c.trend === "down"
              ? "text-rose-600"
              : "text-slate-400";
        const delay = i * 90;
        return (
          <div key={c.source} className="text-xs">
            <div
              className="flex items-baseline justify-between mb-1"
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 200}ms`,
              }}
            >
              <span className="font-semibold text-slate-800 flex items-center gap-1">
                {c.source}
                <span className={`text-[10px] ${trendColor}`}>{trendIcon}</span>
              </span>
              <span
                className={`font-bold tabular-nums ${isZero ? "text-slate-400" : "text-slate-900"}`}
              >
                {c.amountText}
              </span>
            </div>
            <div className="relative h-5 bg-slate-100 rounded">
              <div
                className={`absolute inset-y-0 left-0 ${barColor} rounded`}
                style={{
                  width: `${Math.max(pct, isZero ? 2 : 4)}%`,
                  transformOrigin: "left center",
                  transform: mounted ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform 0.8s ${EASE} ${delay}ms`,
                }}
              />
              <div
                className="absolute inset-0 flex items-center justify-between px-2"
                style={{
                  opacity: mounted ? 1 : 0,
                  transition: `opacity 0.4s ease-out ${delay + 500}ms`,
                }}
              >
                <span className="text-[10px] text-slate-600">
                  리드 {c.leads} · 계약 {c.deals}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Toggle({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-700">{label}</span>
      <button
        type="button"
        aria-pressed={on}
        onClick={() => onChange(!on)}
        className={`w-9 h-5 rounded-full relative transition ${on ? "bg-indigo-600" : "bg-slate-200"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 bg-white w-4 h-4 rounded-full transition ${
            on ? "translate-x-4" : ""
          }`}
        />
      </button>
    </div>
  );
}
