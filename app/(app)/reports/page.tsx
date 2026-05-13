"use client";

import Link from "next/link";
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

export default function ReportsPage() {
  const [slackOn, setSlackOn] = useState(true);
  const [emailOn, setEmailOn] = useState(false);
  const [weekId, setWeekId] = useState(weeklyReports[0].id);

  const report = useMemo<WeekReport>(
    () => weeklyReports.find((w) => w.id === weekId) ?? weeklyReports[0],
    [weekId],
  );

  const headlineTone =
    report.headlineTone === "win"
      ? {
          wrap: "bg-gradient-to-r from-emerald-50 to-white border-emerald-200",
          chip: "bg-emerald-600",
          text: "text-emerald-900",
        }
      : report.headlineTone === "warn"
        ? {
            wrap: "bg-gradient-to-r from-amber-50 to-white border-amber-200",
            chip: "bg-amber-600",
            text: "text-amber-900",
          }
        : {
            wrap: "bg-gradient-to-r from-indigo-50 to-white border-indigo-200",
            chip: "bg-indigo-600",
            text: "text-indigo-900",
          };

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">주간 리포트</h1>
        </div>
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
          <section className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">주간 영업 요약</h2>
                <div className="text-xs text-slate-500 mt-0.5">{report.periodLabel}</div>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400">
                Makers Weekly Sales Report
              </span>
            </div>

            <div className={`border rounded-lg px-4 py-3.5 mb-6 flex gap-3 items-start ${headlineTone.wrap}`}>
              <span
                className={`${headlineTone.chip} text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shrink-0 mt-0.5`}
              >
                Headline
              </span>
              <p className={`text-sm font-semibold leading-snug ${headlineTone.text}`}>
                {report.headline}
              </p>
            </div>

            <Section title="파이프라인 흐름" subtitle="단계별 누적 · 전주 대비">
              <PipelineFlow pipeline={report.pipeline} delta={report.pipelineDelta} />
            </Section>

            <Section title="핵심 지표" subtitle="6주 추이">
              <div className="grid grid-cols-3 gap-3">
                <KpiCard label="신규 리드" metric={report.kpi.newLeads} />
                <KpiCard label="리드 → 미팅" metric={report.kpi.leadToMeeting} />
                <KpiCard label="진행중 딜 합계" metric={report.kpi.activeAmount} />
                <KpiCard label="평균 딜 사이즈" metric={report.kpi.avgDealSize} />
                <KpiCard label="Sales Velocity" metric={report.kpi.salesVelocity} />
                <KpiCard label="마감 임박" metric={report.kpi.closing} />
              </div>
            </Section>

            <Section title="단계별 전환 (퍼널)" subtitle="병목 진단">
              <ConversionFunnel
                pipeline={report.pipeline}
                funnel={report.funnel}
                note={report.bottleneckNote}
              />
            </Section>

            <Section title="이번 주 트랙" subtitle="WIN · RISK · 단계 변경">
              <div className="grid grid-cols-3 gap-3">
                <Track
                  color="emerald"
                  title="WIN"
                  count={report.winLoss.wins.length}
                  items={report.winLoss.wins}
                  emptyText="이번 주 신규 계약 없음"
                />
                <Track
                  color="rose"
                  title="RISK"
                  count={report.winLoss.risks.length}
                  items={report.winLoss.risks}
                  emptyText="신규 위험 없음"
                />
                <Track
                  color="amber"
                  title="단계 변경"
                  count={report.winLoss.moves.length}
                  items={report.winLoss.moves}
                  emptyText="단계 변경 없음"
                />
              </div>
            </Section>

            <Section title="딜 워치리스트" subtitle="우선순위 Top 3">
              <div className="grid grid-cols-2 gap-4">
                <DealList title="위험 딜" tone="risk" deals={report.riskDeals} />
                <DealList title="모멘텀 딜" tone="momentum" deals={report.momentumDeals} />
              </div>
            </Section>

            <Section title="다음 주 우선 액션" subtitle="3개 베팅">
              <ol className="space-y-2">
                {report.nextWeekBets.map((bet, i) => (
                  <li
                    key={i}
                    className="border border-slate-200 rounded-lg p-3 flex gap-3 items-start hover:border-indigo-300 hover:bg-indigo-50/30 transition"
                  >
                    <span className="shrink-0 w-7 h-7 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900">{bet.title}</div>
                      <div className="text-xs text-slate-600 mt-1 leading-relaxed">{bet.reason}</div>
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-1">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                        Impact
                      </span>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-2 py-1 whitespace-nowrap">
                        {bet.impact}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </Section>
          </section>

          <section className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 rounded-xl p-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              AI 주간 분석
              <span className="text-[10px] bg-indigo-600 text-white px-1.5 py-0.5 rounded font-medium">
                AI
              </span>
            </h3>
            <div className="text-sm text-slate-700 leading-relaxed space-y-2">
              {report.aiInsight.paragraphs.map((p, i) => (
                <p key={i} className="pl-3 border-l-2 border-indigo-300">
                  {p.text}
                </p>
              ))}
              {report.aiInsight.quickWin && (
                <p className="pl-3">
                  가장 빨리 시도해볼 만한 개선:{" "}
                  <Link
                    href={report.aiInsight.quickWin.href}
                    className="text-indigo-700 hover:underline font-medium"
                  >
                    &lsquo;{report.aiInsight.quickWin.label}&rsquo;
                  </Link>
                </p>
              )}
            </div>
          </section>

          <section className="bg-slate-900 text-white rounded-xl p-5 relative overflow-hidden">
            <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-amber-400/10 blur-2xl" />
            <div className="flex items-center gap-2 mb-3 relative">
              <span className="text-[10px] bg-amber-400 text-slate-900 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                Coach&apos;s Note
              </span>
              <span className="text-xs text-slate-400">20년차 영업 코치의 한마디</span>
            </div>
            <p className="text-base font-medium leading-relaxed text-slate-100 relative">
              <span className="text-amber-400 text-2xl leading-none align-top mr-1">&ldquo;</span>
              {report.coachNote}
              <span className="text-amber-400 text-2xl leading-none align-bottom ml-1">&rdquo;</span>
            </p>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-baseline justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">채널별 ROI</h3>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">계약 금액</span>
            </div>
            <ChannelBarChart channels={report.channels} />
            <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
              ROI = 채널별 신규 계약 금액 ÷ 발생 리드 수
            </p>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">자동 발송 설정</h3>
            <div className="space-y-3 text-sm">
              <Toggle label="슬랙 자동 발송" on={slackOn} onChange={setSlackOn} />
              <div className="text-xs text-slate-500">매주 월요일 9시 #영업팀 채널</div>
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

          <section className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">최근 발송 내역</h3>
            <ul className="text-sm space-y-3">
              {weeklyReports.map((w) => (
                <li key={w.id} className="flex justify-between items-center">
                  <span className="text-slate-700">{w.periodLabel.slice(0, 10)}</span>
                  <span className="flex items-center gap-1.5 text-emerald-600 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    발송 완료
                  </span>
                </li>
              ))}
              <li className="flex justify-between items-center">
                <span className="text-slate-700">2026-03-31</span>
                <span className="flex items-center gap-1.5 text-emerald-600 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  발송 완료
                </span>
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6 last:mb-0">
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">{title}</h3>
        {subtitle && <span className="text-[11px] text-slate-400">{subtitle}</span>}
      </div>
      {children}
    </div>
  );
}

const STAGE_COLORS: { key: keyof PipelineSnapshot; label: string; bg: string; text: string; bar: string }[] = [
  { key: "lead", label: "리드", bg: "bg-indigo-50", text: "text-indigo-700", bar: "bg-indigo-400" },
  { key: "meeting", label: "미팅", bg: "bg-cyan-50", text: "text-cyan-700", bar: "bg-cyan-400" },
  { key: "proposal", label: "제안", bg: "bg-amber-50", text: "text-amber-700", bar: "bg-amber-400" },
  { key: "contract", label: "계약", bg: "bg-emerald-50", text: "text-emerald-700", bar: "bg-emerald-500" },
  { key: "active", label: "진행", bg: "bg-blue-50", text: "text-blue-700", bar: "bg-blue-400" },
  { key: "done", label: "완료", bg: "bg-slate-100", text: "text-slate-600", bar: "bg-slate-400" },
  { key: "fail", label: "실패", bg: "bg-rose-50", text: "text-rose-700", bar: "bg-rose-400" },
];

function PipelineFlow({
  pipeline,
  delta,
}: {
  pipeline: PipelineSnapshot;
  delta: Partial<PipelineSnapshot>;
}) {
  const maxValue = Math.max(...STAGE_COLORS.map((s) => pipeline[s.key]));
  return (
    <div className="grid grid-cols-7 gap-1.5">
      {STAGE_COLORS.map((s, idx) => {
        const v = pipeline[s.key];
        const d = delta[s.key] ?? 0;
        const heightPct = (v / maxValue) * 100;
        return (
          <div key={s.key} className={`${s.bg} rounded-lg p-2.5 relative overflow-hidden`}>
            <div className={`text-[10px] font-medium ${s.text} uppercase tracking-wider`}>
              {s.label}
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-bold text-slate-900 tabular-nums leading-none">{v}</span>
              {d > 0 && (
                <span className="text-[10px] font-semibold text-emerald-600 bg-white/60 rounded px-1 py-0.5">
                  +{d}
                </span>
              )}
            </div>
            <div className="mt-2 h-1 bg-white/60 rounded-full overflow-hidden">
              <div className={`h-full ${s.bar} rounded-full`} style={{ width: `${heightPct}%` }} />
            </div>
            {idx < 3 && (
              <div className="absolute -right-1 top-1/2 -translate-y-1/2 text-slate-300 text-xs pointer-events-none">
                ›
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Sparkline({
  values,
  tone,
}: {
  values: number[];
  tone: "good" | "warn" | "flat";
}) {
  if (!values || values.length < 2) return null;
  const w = 80;
  const h = 24;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const stepX = w / (values.length - 1);
  const points = values.map((v, i) => [i * stepX, h - ((v - min) / range) * h]);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const areaPath = `${path} L${w} ${h} L0 ${h} Z`;
  const stroke =
    tone === "good" ? "#059669" : tone === "warn" ? "#d97706" : "#64748b";
  const fill =
    tone === "good" ? "#10b98122" : tone === "warn" ? "#f59e0b22" : "#64748b22";
  const lastX = points[points.length - 1][0];
  const lastY = points[points.length - 1][1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} className="overflow-visible">
      <path d={areaPath} fill={fill} />
      <path d={path} fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lastX} cy={lastY} r="2" fill={stroke} />
    </svg>
  );
}

function KpiCard({ label, metric }: { label: string; metric: KpiMetric }) {
  const toneRing =
    metric.tone === "good"
      ? "border-emerald-200"
      : metric.tone === "warn"
        ? "border-amber-200"
        : "border-slate-200";
  const toneText =
    metric.tone === "good"
      ? "text-emerald-700"
      : metric.tone === "warn"
        ? "text-amber-700"
        : "text-slate-500";
  const toneDot =
    metric.tone === "good"
      ? "bg-emerald-500"
      : metric.tone === "warn"
        ? "bg-amber-500"
        : "bg-slate-400";
  return (
    <div className={`border ${toneRing} rounded-lg p-3 bg-white relative`}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-slate-500">{label}</span>
        <span className={`w-1.5 h-1.5 rounded-full ${toneDot}`} />
      </div>
      <div className="flex items-end justify-between mt-1">
        <div className="text-2xl font-bold text-slate-900 tabular-nums leading-none">
          {metric.value}
        </div>
        {metric.trend && (
          <div className="mb-0.5">
            <Sparkline values={metric.trend} tone={metric.tone} />
          </div>
        )}
      </div>
      <div className={`text-[11px] mt-2 ${toneText} font-medium`}>{metric.delta}</div>
    </div>
  );
}

function ConversionFunnel({
  pipeline,
  funnel,
  note,
}: {
  pipeline: PipelineSnapshot;
  funnel: FunnelRow[];
  note: string;
}) {
  const stages: { key: keyof PipelineSnapshot; label: string; color: string }[] = [
    { key: "lead", label: "리드", color: "bg-indigo-500" },
    { key: "meeting", label: "미팅", color: "bg-cyan-500" },
    { key: "proposal", label: "제안", color: "bg-amber-500" },
    { key: "contract", label: "계약", color: "bg-emerald-500" },
  ];
  const maxValue = pipeline.lead;
  const worstFunnel = funnel.reduce((a, b) =>
    a.current / a.target < b.current / b.target ? a : b,
  );
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
      <div className="space-y-3">
        {stages.map((stage, idx) => {
          const value = pipeline[stage.key];
          const widthPct = (value / maxValue) * 100;
          const conv = funnel[idx];
          return (
            <div key={stage.key}>
              <div className="flex items-center gap-3">
                <div className="w-14 text-xs font-medium text-slate-600 shrink-0">
                  {stage.label}
                </div>
                <div className="flex-1 h-9 bg-white border border-slate-200 rounded-md relative overflow-hidden">
                  <div
                    className={`absolute inset-y-0 left-0 ${stage.color} rounded-md transition-all`}
                    style={{ width: `${widthPct}%` }}
                  />
                  <div className="absolute inset-0 flex items-center px-3">
                    <span className="text-sm font-bold text-white mix-blend-difference">{value}</span>
                  </div>
                </div>
                <div className="w-20 text-right text-xs text-slate-500 shrink-0 tabular-nums">
                  {((value / pipeline.lead) * 100).toFixed(0)}% of 리드
                </div>
              </div>
              {conv && (
                <div className="flex items-center gap-3 my-1 pl-14">
                  <div className="flex-1 flex items-center gap-2">
                    <div className="w-px h-5 bg-slate-300 ml-2" />
                    <ConvBadge row={conv} highlight={conv === worstFunnel} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex gap-2 items-start bg-rose-50 border border-rose-200 rounded p-3">
        <span className="text-[10px] font-bold text-white bg-rose-600 rounded px-1.5 py-0.5 uppercase tracking-wider shrink-0 mt-0.5">
          병목
        </span>
        <p className="text-xs text-rose-900 leading-relaxed">{note}</p>
      </div>
    </div>
  );
}

function ConvBadge({ row, highlight }: { row: FunnelRow; highlight: boolean }) {
  const targetMet = row.current >= row.target;
  const trend = row.current - row.prev;
  const ringColor = highlight
    ? "border-rose-400 bg-rose-50"
    : targetMet
      ? "border-emerald-200 bg-emerald-50"
      : "border-amber-200 bg-amber-50";
  const valueColor = highlight
    ? "text-rose-700"
    : targetMet
      ? "text-emerald-700"
      : "text-amber-700";
  return (
    <div
      className={`inline-flex items-center gap-2 border rounded-md px-2 py-1 ${ringColor}`}
    >
      <span className={`text-xs font-bold ${valueColor} tabular-nums`}>{row.current}%</span>
      <span className="text-[10px] text-slate-500">
        목표 {row.target}%
        {" · "}
        <span className={trend >= 0 ? "text-emerald-600" : "text-rose-600"}>
          {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}%p
        </span>
      </span>
    </div>
  );
}

function Track({
  color,
  title,
  count,
  items,
  emptyText,
}: {
  color: "emerald" | "rose" | "amber";
  title: string;
  count: number;
  items: { name: string; note: string }[];
  emptyText: string;
}) {
  const palette =
    color === "emerald"
      ? { wrap: "border-emerald-200 bg-emerald-50/50", title: "text-emerald-800", dot: "bg-emerald-500", chip: "bg-emerald-600" }
      : color === "rose"
        ? { wrap: "border-rose-200 bg-rose-50/50", title: "text-rose-800", dot: "bg-rose-500", chip: "bg-rose-600" }
        : { wrap: "border-amber-200 bg-amber-50/50", title: "text-amber-800", dot: "bg-amber-500", chip: "bg-amber-600" };
  return (
    <div className={`border rounded-lg p-3 ${palette.wrap}`}>
      <div className="flex items-center justify-between mb-2">
        <div className={`text-[11px] font-bold uppercase tracking-wider ${palette.title}`}>
          {title}
        </div>
        <span className={`${palette.chip} text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center`}>
          {count}
        </span>
      </div>
      {items.length === 0 ? (
        <div className="text-xs text-slate-500">{emptyText}</div>
      ) : (
        <ul className="space-y-2">
          {items.map((it, i) => (
            <li key={i} className="text-xs flex items-start gap-1.5">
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

function DealList({
  title,
  tone,
  deals,
}: {
  title: string;
  tone: "risk" | "momentum";
  deals: DealHighlight[];
}) {
  const accent =
    tone === "risk"
      ? { wrap: "border-rose-200 bg-rose-50/30", title: "text-rose-800", chip: "bg-rose-600", num: "text-rose-700" }
      : { wrap: "border-emerald-200 bg-emerald-50/30", title: "text-emerald-800", chip: "bg-emerald-600", num: "text-emerald-700" };
  return (
    <div className={`border rounded-lg p-3.5 ${accent.wrap}`}>
      <div className="flex items-center justify-between mb-2.5">
        <h4 className={`text-[11px] font-bold uppercase tracking-wider ${accent.title}`}>{title}</h4>
        <span className={`${accent.chip} text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center`}>
          {deals.length}
        </span>
      </div>
      <ol className="space-y-3">
        {deals.map((d, i) => (
          <li key={i} className="text-xs border-l-2 border-slate-200 pl-2.5 hover:border-slate-400 transition">
            <div className="flex items-baseline justify-between gap-2 mb-1">
              <span className="font-semibold text-slate-900 truncate">
                <span className="text-slate-400 font-mono mr-1">{i + 1}</span>
                {d.name}
              </span>
              <span className={`font-bold shrink-0 tabular-nums ${accent.num}`}>{d.amountText}</span>
            </div>
            {tone === "risk" && d.daysSilent !== undefined && (
              <SilenceMeter days={d.daysSilent} />
            )}
            {tone === "momentum" && d.daysToClose !== undefined && (
              <VelocityMeter daysToClose={d.daysToClose} />
            )}
            <div className="text-slate-600 mt-1.5 leading-snug">{d.reason}</div>
            {d.meta && <div className="text-slate-400 mt-0.5 text-[11px]">{d.meta}</div>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function SilenceMeter({ days }: { days: number }) {
  const MAX = 30;
  const pct = Math.min(100, (days / MAX) * 100);
  const color =
    days >= 21 ? "bg-rose-500" : days >= 14 ? "bg-rose-400" : days >= 7 ? "bg-amber-400" : "bg-amber-300";
  const tier =
    days >= 21 ? "CRITICAL" : days >= 14 ? "HIGH" : days >= 7 ? "WARN" : "ALERT";
  const tierColor =
    days >= 21 ? "text-rose-700" : days >= 14 ? "text-rose-600" : "text-amber-700";
  return (
    <div className="mt-1.5">
      <div className="flex items-baseline justify-between mb-1">
        <span className="text-[10px] text-slate-500">무응답 {days}일</span>
        <span className={`text-[10px] font-bold ${tierColor}`}>{tier}</span>
      </div>
      <div className="relative h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
        <div className="absolute top-0 bottom-0 w-px bg-rose-600/40" style={{ left: "46.67%" }} title="14일 위험선" />
      </div>
    </div>
  );
}

function VelocityMeter({ daysToClose }: { daysToClose: number }) {
  const MAX = 14;
  const remaining = Math.max(0, Math.min(MAX, daysToClose));
  const pct = ((MAX - remaining) / MAX) * 100;
  const label = daysToClose === 0 ? "성사 완료" : `클로징까지 D-${daysToClose}`;
  return (
    <div className="mt-1.5">
      <div className="flex items-baseline justify-between mb-1">
        <span className="text-[10px] text-slate-500">{label}</span>
        <span className="text-[10px] font-bold text-emerald-700">
          {daysToClose === 0 ? "WON" : daysToClose <= 3 ? "IMMINENT" : daysToClose <= 7 ? "HOT" : "WARMING"}
        </span>
      </div>
      <div className="relative h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function ChannelBarChart({ channels }: { channels: ChannelRow[] }) {
  const max = Math.max(...channels.map((c) => c.amountValue), 0.5);
  return (
    <div className="space-y-2.5">
      {channels.map((c) => {
        const pct = (c.amountValue / max) * 100;
        const isWinner = c.amountValue === max && c.amountValue > 0;
        const isZero = c.amountValue === 0;
        const barColor = isWinner
          ? "bg-emerald-500"
          : c.trend === "down"
            ? "bg-rose-300"
            : c.amountValue > 0
              ? "bg-indigo-400"
              : "bg-slate-200";
        const trendIcon = c.trend === "up" ? "▲" : c.trend === "down" ? "▼" : "—";
        const trendColor =
          c.trend === "up"
            ? "text-emerald-600"
            : c.trend === "down"
              ? "text-rose-600"
              : "text-slate-400";
        return (
          <div key={c.source} className="text-xs">
            <div className="flex items-baseline justify-between mb-1">
              <span className="font-semibold text-slate-800 flex items-center gap-1">
                {c.source}
                <span className={`text-[10px] ${trendColor}`}>{trendIcon}</span>
              </span>
              <span className={`font-bold tabular-nums ${isZero ? "text-slate-400" : "text-slate-900"}`}>
                {c.amountText}
              </span>
            </div>
            <div className="relative h-5 bg-slate-100 rounded">
              <div
                className={`absolute inset-y-0 left-0 ${barColor} rounded transition-all`}
                style={{ width: `${Math.max(pct, isZero ? 2 : 4)}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-between px-2">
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
