"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Modal from "@/components/Modal";
import NewCompanyModal from "@/components/NewCompanyModal";
import WeeklyReportPreview from "@/components/WeeklyReportPreview";
import {
  nextActions,
  totalCompanies,
  newLeadsThisMonth,
  activeDealsCount,
  activeDealsAmountText,
  riskCompaniesCount,
  monthlyRevenue,
  industryDistribution,
  pipelineCounts,
} from "@/lib/mock";

type Filter = "immediate" | "thisweek" | "all";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "immediate", label: "즉시 처리" },
  { key: "thisweek", label: "이번 주" },
  { key: "all", label: "전체" },
];

const PRIORITY_STYLE: Record<
  "immediate" | "thisweek",
  { dot: string; chip: string; chipText: string; label: string }
> = {
  immediate: {
    dot: "bg-rose-500",
    chip: "bg-rose-100",
    chipText: "text-rose-700",
    label: "즉시",
  },
  thisweek: {
    dot: "bg-amber-500",
    chip: "bg-amber-100",
    chipText: "text-amber-700",
    label: "이번 주",
  },
};

export default function DashboardPage() {
  const [openNew, setOpenNew] = useState(false);
  const [openSummary, setOpenSummary] = useState(false);
  const [openApply, setOpenApply] = useState(false);
  const [filter, setFilter] = useState<Filter>("immediate");

  const counts = useMemo(() => {
    const immediate = nextActions.filter((a) => a.priority === "immediate").length;
    const thisweek = nextActions.filter((a) => a.priority === "thisweek").length;
    return { immediate, thisweek, all: nextActions.length };
  }, []);

  const list = useMemo(() => {
    if (filter === "all") return nextActions;
    return nextActions.filter((a) => a.priority === filter);
  }, [filter]);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-slate-900">대시보드</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpenSummary(true)}
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
          >
            주간 요약
          </button>
          <button
            onClick={() => setOpenNew(true)}
            className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            + 신규 기업
          </button>
        </div>
      </header>

      <div className="p-8 space-y-8">
        <section className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">좋은 아침입니다, 영업님</h2>
            <p className="text-sm text-slate-600 mt-1">
              오늘 처리해야 할 일이{" "}
              <span className="font-bold text-rose-700">{counts.immediate}건</span>, 이번 주
              안에 챙길 일이{" "}
              <span className="font-bold text-amber-700">{counts.thisweek}건</span> 있습니다.
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <div>2026년 5월 11일 (월)</div>
            <div className="mt-0.5">마지막 업데이트: 방금 전</div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-slate-900">다음에 처리해야 할 일</h3>
            <Link
              href="/actions"
              className="text-xs text-indigo-600 hover:underline font-medium"
            >
              전체 액션 보기 →
            </Link>
          </div>

          <div className="flex items-center gap-2 mb-3">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`px-3 py-1.5 text-xs rounded-full border transition ${
                    active
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {f.label}
                  <span
                    className={`ml-1.5 ${active ? "text-slate-300" : "text-slate-400"}`}
                  >
                    {counts[f.key]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {list.length === 0 && (
              <div className="px-5 py-8 text-center text-sm text-slate-500">
                해당 조건의 액션이 없습니다.
              </div>
            )}
            {list.map((a) => {
              const style =
                PRIORITY_STYLE[a.priority as "immediate" | "thisweek"] ??
                PRIORITY_STYLE.thisweek;
              return (
                <div key={a.id} className="px-5 py-4 flex items-center gap-4">
                  <div className={`w-1 h-12 rounded-full ${style.dot}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${style.chip} ${style.chipText}`}
                      >
                        {style.label}
                      </span>
                      <span className="text-xs text-slate-500">{a.dueLabel}</span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {a.title}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5 truncate">
                      {a.description}
                    </div>
                  </div>
                  <button
                    onClick={() => setOpenApply(true)}
                    className="px-3 py-1.5 text-xs bg-indigo-600 text-white rounded-md whitespace-nowrap hover:bg-indigo-700"
                  >
                    활동에 추가
                  </button>
                  <Link
                    href={`/companies/${a.companyId}`}
                    className="text-xs text-slate-500 hover:text-slate-800 whitespace-nowrap"
                  >
                    상세 →
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-slate-900">핵심 지표</h3>
            <Link
              href="/revenue"
              className="text-xs text-indigo-600 hover:underline font-medium"
            >
              매출 분석 →
            </Link>
          </div>

          <div className="grid grid-cols-5 gap-4 mb-4">
            <ChartCard
              className="col-span-3 min-h-[320px]"
              title="월별 매출 추이"
              valueLabel="이번 달"
              value="2.4억"
              delta="▼ 12% (전월 대비)"
              deltaTone="down"
              href="/revenue"
              legend={[
                { color: "bg-slate-300", label: "실적" },
                { color: "bg-indigo-600", label: "이번 달" },
                { color: "bg-indigo-200", label: "예측" },
              ]}
            >
              <RevenueBars data={monthlyRevenue} />
            </ChartCard>

            <ChartCard
              className="col-span-2 min-h-[320px]"
              title="영업 파이프라인"
              valueLabel="진행중 딜"
              value={activeDealsCount.toString()}
              sub={activeDealsAmountText}
              href="/companies"
            >
              <PipelineFunnel
                stages={[
                  { key: "lead", label: "리드", count: pipelineCounts.lead },
                  { key: "meeting", label: "미팅", count: pipelineCounts.meeting },
                  { key: "proposal", label: "제안", count: pipelineCounts.proposal },
                  { key: "contract", label: "계약", count: pipelineCounts.contract },
                ]}
              />
            </ChartCard>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <ChartCard
              className="min-h-[260px]"
              title="고객 기업 구성"
              valueLabel="총 고객"
              value={totalCompanies.toString()}
              href="/companies"
            >
              <IndustryDonut data={industryDistribution} total={totalCompanies} />
            </ChartCard>

            <ChartCard
              className="min-h-[260px]"
              title="신규 리드 추이"
              valueLabel="이번 달"
              value={newLeadsThisMonth.toString()}
              delta="▲ 25% (전월 대비)"
              deltaTone="up"
              href="/companies?stage=lead"
            >
              <LeadsSparkline
                data={[7, 9, 8, 10, 9, newLeadsThisMonth]}
                labels={["11월", "12월", "1월", "2월", "3월", "4월"]}
              />
            </ChartCard>

            <ChartCard
              className="min-h-[260px]"
              title="제안 → 계약 전환율"
              valueLabel="현재"
              value="7%"
              delta="▼ 4%p (전월 11%)"
              deltaTone="down"
              href="/revenue"
            >
              <ConversionGauge value={7} previous={11} target={15} />
            </ChartCard>

            <ChartCard
              className="min-h-[260px]"
              title="위험 기업"
              valueLabel="위험"
              value={riskCompaniesCount.toString()}
              sub={`${totalCompanies}개 중`}
              tone="danger"
              href="/companies?risk=true"
            >
              <RiskBreakdown
                items={[
                  { label: "장기 무응답", count: 3 },
                  { label: "단계 정체", count: 1 },
                  { label: "갱신 임박", count: 1 },
                ]}
                total={riskCompaniesCount}
              />
            </ChartCard>
          </div>
        </section>
      </div>

      <NewCompanyModal open={openNew} onClose={() => setOpenNew(false)} />

      <Modal
        open={openSummary}
        onClose={() => setOpenSummary(false)}
        title="주간 영업 요약"
        width={640}
        footer={
          <>
            <Link
              href="/reports"
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
            >
              전체 리포트
            </Link>
            <button
              onClick={() => alert("PDF 다운로드 (샘플 화면)")}
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
            >
              PDF
            </button>
            <button
              onClick={() => alert("클립보드에 복사 완료 (샘플 화면)")}
              className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              클립보드 복사
            </button>
          </>
        }
      >
        <WeeklyReportPreview />
      </Modal>

      <Modal
        open={openApply}
        onClose={() => setOpenApply(false)}
        title="활동에 추가됨"
        width={420}
        footer={
          <button
            onClick={() => setOpenApply(false)}
            className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            확인
          </button>
        }
      >
        <p className="text-sm text-slate-600">
          activities 테이블에 '다음 액션'으로 등록되었습니다. 일정에서 알림을 받게 됩니다.
        </p>
      </Modal>
    </>
  );
}

function ChartCard({
  className = "",
  title,
  valueLabel,
  value,
  sub,
  delta,
  deltaTone,
  tone,
  href,
  legend,
  children,
}: {
  className?: string;
  title: string;
  valueLabel: string;
  value: string;
  sub?: string;
  delta?: string;
  deltaTone?: "up" | "down";
  tone?: "danger";
  href?: string;
  legend?: { color: string; label: string }[];
  children: React.ReactNode;
}) {
  const valueClass = tone === "danger" ? "text-rose-700" : "text-slate-900";
  const deltaClass =
    deltaTone === "down"
      ? "text-rose-600"
      : deltaTone === "up"
      ? "text-emerald-600"
      : "text-slate-500";

  return (
    <div
      className={`bg-white border border-slate-200 rounded-xl p-5 flex flex-col ${className}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            {title}
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-[11px] text-slate-500">{valueLabel}</span>
            <span className={`text-2xl font-bold ${valueClass}`}>{value}</span>
            {sub && <span className="text-xs text-slate-500">/ {sub}</span>}
          </div>
          {delta && <div className={`text-[11px] mt-0.5 ${deltaClass}`}>{delta}</div>}
        </div>
        {href && (
          <Link href={href} className="text-xs text-indigo-600 hover:underline">
            상세 →
          </Link>
        )}
      </div>
      <div className="flex-1">{children}</div>
      {legend && (
        <div className="flex items-center gap-3 mt-3 text-[11px] text-slate-500">
          {legend.map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <span className={`inline-block w-2.5 h-2.5 rounded-sm ${l.color}`} />
              {l.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RevenueBars({
  data,
}: {
  data: { month: string; amount: number; current?: boolean; forecast?: boolean }[];
}) {
  const max = Math.max(...data.map((d) => d.amount));
  const W = 480;
  const H = 220;
  const padX = 16;
  const padTop = 28;
  const padBottom = 32;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBottom;
  const barW = (innerW / data.length) * 0.62;
  const step = innerW / data.length;
  const real = data.filter((d) => !d.forecast);
  const avg = real.reduce((s, d) => s + d.amount, 0) / real.length;
  const avgY = padTop + innerH - (avg / max) * innerH;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-56">
      <line
        x1={padX}
        x2={W - padX}
        y1={avgY}
        y2={avgY}
        stroke="#94a3b8"
        strokeDasharray="4 4"
        strokeWidth="1"
      />
      <text x={W - padX} y={avgY - 5} fontSize="12" textAnchor="end" fill="#64748b">
        평균 {avg.toFixed(1)}억
      </text>
      {data.map((d, i) => {
        const h = (d.amount / max) * innerH;
        const x = padX + step * i + (step - barW) / 2;
        const y = padTop + innerH - h;
        const fill = d.current
          ? "#4f46e5"
          : d.forecast
          ? "#c7d2fe"
          : "#cbd5e1";
        return (
          <g key={d.month}>
            <rect x={x} y={y} width={barW} height={h} rx="3" fill={fill} />
            <text
              x={x + barW / 2}
              y={y - 6}
              fontSize="13"
              textAnchor="middle"
              fill={d.current ? "#4338ca" : "#475569"}
              fontWeight={d.current ? 700 : 500}
            >
              {d.amount.toFixed(1)}
            </text>
            <text
              x={x + barW / 2}
              y={H - 8}
              fontSize="13"
              textAnchor="middle"
              fill={d.current ? "#4338ca" : "#64748b"}
              fontWeight={d.current ? 700 : 400}
            >
              {d.month}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function PipelineFunnel({
  stages,
}: {
  stages: { key: string; label: string; count: number }[];
}) {
  const max = Math.max(...stages.map((s) => s.count));
  const colors: Record<string, string> = {
    lead: "bg-indigo-500",
    meeting: "bg-cyan-500",
    proposal: "bg-amber-500",
    contract: "bg-emerald-500",
  };
  return (
    <div className="space-y-2.5">
      {stages.map((s, i) => {
        const widthPct = (s.count / max) * 100;
        const prev = i > 0 ? stages[i - 1].count : null;
        const drop =
          prev && prev > 0 ? Math.round((1 - s.count / prev) * 100) : null;
        return (
          <div key={s.key} className="flex items-center gap-3">
            <div className="w-12 text-sm font-medium text-slate-700 text-right">
              {s.label}
            </div>
            <div className="flex-1 bg-slate-50 rounded-md h-11 relative overflow-hidden">
              <div
                className={`${colors[s.key]} h-full rounded-md transition-all`}
                style={{ width: `${widthPct}%` }}
              />
              <div className="absolute inset-0 flex items-center px-3 text-base font-bold text-white drop-shadow-sm">
                {s.count}
              </div>
            </div>
            <div className="w-14 text-xs text-right">
              {drop !== null ? (
                <span
                  className={drop > 50 ? "text-rose-600 font-semibold" : "text-slate-500"}
                >
                  ▼ {drop}%
                </span>
              ) : (
                <span className="text-slate-300">—</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function IndustryDonut({
  data,
  total,
}: {
  data: { industry: string; count: number }[];
  total: number;
}) {
  const palette = ["#6366f1", "#06b6d4", "#f59e0b", "#10b981", "#94a3b8"];
  const sum = data.reduce((s, d) => s + d.count, 0);
  const R = 36;
  const C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 100 100" className="w-40 h-40 -rotate-90 flex-shrink-0">
        <circle cx="50" cy="50" r={R} fill="none" stroke="#f1f5f9" strokeWidth="14" />
        {data.map((d, i) => {
          const frac = d.count / sum;
          const dash = frac * C;
          const offset = -acc * C;
          acc += frac;
          return (
            <circle
              key={d.industry}
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke={palette[i % palette.length]}
              strokeWidth="14"
              strokeDasharray={`${dash} ${C - dash}`}
              strokeDashoffset={offset}
            />
          );
        })}
      </svg>
      <ul className="flex-1 space-y-2 text-sm">
        {data.map((d, i) => {
          const pct = Math.round((d.count / total) * 100);
          return (
            <li key={d.industry} className="flex items-center gap-2">
              <span
                className="inline-block w-3 h-3 rounded-sm"
                style={{ backgroundColor: palette[i % palette.length] }}
              />
              <span className="text-slate-700 flex-1 truncate">{d.industry}</span>
              <span className="font-bold text-slate-900 w-8 text-right">{d.count}</span>
              <span className="text-slate-400 w-10 text-right">{pct}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function LeadsSparkline({
  data,
  labels,
}: {
  data: number[];
  labels: string[];
}) {
  const max = Math.max(...data);
  const W = 220;
  const H = 100;
  const padX = 6;
  const padTop = 12;
  const padBottom = 16;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBottom;
  const barW = (innerW / data.length) * 0.6;
  const step = innerW / data.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-24">
      {data.map((v, i) => {
        const h = (v / max) * innerH;
        const x = padX + step * i + (step - barW) / 2;
        const y = padTop + innerH - h;
        const last = i === data.length - 1;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx="2"
              fill={last ? "#10b981" : "#a7f3d0"}
            />
            <text
              x={x + barW / 2}
              y={y - 3}
              fontSize="9"
              textAnchor="middle"
              fill={last ? "#047857" : "#64748b"}
              fontWeight={last ? 700 : 400}
            >
              {v}
            </text>
            <text
              x={x + barW / 2}
              y={H - 4}
              fontSize="9"
              textAnchor="middle"
              fill={last ? "#047857" : "#94a3b8"}
            >
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ConversionGauge({
  value,
  previous,
  target,
}: {
  value: number;
  previous: number;
  target: number;
}) {
  const max = Math.max(target * 1.2, previous, value, 20);
  const cx = 50;
  const cy = 50;
  const r = 36;
  const arc = (frac: number) => {
    const angle = Math.PI * frac;
    const x = cx - r * Math.cos(angle);
    const y = cy - r * Math.sin(angle);
    return { x, y };
  };
  const valEnd = arc(value / max);
  const tick = (frac: number, color: string, key: string) => {
    const a = Math.PI * frac;
    const x1 = cx - (r - 8) * Math.cos(a);
    const y1 = cy - (r - 8) * Math.sin(a);
    const x2 = cx - (r + 8) * Math.cos(a);
    const y2 = cy - (r + 8) * Math.sin(a);
    return (
      <line
        key={key}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    );
  };

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 100 60" className="w-full h-20">
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${valEnd.x} ${valEnd.y}`}
          fill="none"
          stroke="#e11d48"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {tick(previous / max, "#94a3b8", "prev")}
        {tick(target / max, "#10b981", "tgt")}
      </svg>
      <div className="flex items-center gap-3 text-[10px] text-slate-500 -mt-1">
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 rounded-sm bg-rose-600" /> 현재 {value}%
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-0.5 h-2.5 bg-slate-400" /> 전월 {previous}%
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-0.5 h-2.5 bg-emerald-500" /> 목표 {target}%
        </span>
      </div>
    </div>
  );
}

function RiskBreakdown({
  items,
  total,
}: {
  items: { label: string; count: number }[];
  total: number;
}) {
  return (
    <ul className="space-y-2 text-[11px]">
      {items.map((it) => {
        const pct = (it.count / total) * 100;
        return (
          <li key={it.label}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-slate-600">{it.label}</span>
              <span className="font-semibold text-rose-700">{it.count}</span>
            </div>
            <div className="bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-rose-500 h-full rounded-full"
                style={{ width: `${pct}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
