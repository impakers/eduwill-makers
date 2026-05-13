"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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
import type { NextAction } from "@/lib/types";
import { EASE, useAnimateInView } from "@/lib/chart";

function splitTitle(title: string): [string, string] {
  const parts = title.split(" — ");
  if (parts.length >= 2) return [parts[0], parts.slice(1).join(" — ")];
  return ["", title];
}

export default function DashboardPage() {
  const [openNew, setOpenNew] = useState(false);
  const [openSummary, setOpenSummary] = useState(false);
  const [openApply, setOpenApply] = useState(false);

  const immediate = useMemo(
    () => nextActions.filter((a) => a.priority === "immediate"),
    [],
  );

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

      <div className="p-8 space-y-10">
        <section>
          <div className="flex items-end justify-between mb-5">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-rose-700">
                  Today · 즉시 처리
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">다음에 처리해야 할 일</h3>
            </div>
            <Link
              href="/actions"
              className="text-[11px] font-medium text-slate-500 hover:text-indigo-600 transition"
            >
              전체 액션 보기 →
            </Link>
          </div>

          {immediate.length > 0 ? (
            <div className="grid grid-cols-3 gap-3">
              {immediate.map((a) => (
                <ImpactCard
                  key={a.id}
                  action={a}
                  onApply={() => setOpenApply(true)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200/70 rounded-2xl px-5 py-12 text-center text-sm text-slate-500 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              처리할 액션이 없습니다.
            </div>
          )}
        </section>

        <section>
          <div className="grid grid-cols-5 gap-4 mb-4">
            <ChartCard
              className="col-span-3 min-h-[320px]"
              title="월별 매출 추이"
              valueLabel="이번 달"
              value="2.1억"
              delta="▼ 12% (전월 대비)"
              deltaTone="down"
              href="/revenue"
              legend={[
                { color: "bg-slate-300", label: "실적" },
                { color: "bg-indigo-600", label: "이번 달" },
                { color: "bg-indigo-200", label: "예측" },
              ]}
              aiInsight={{
                label: "예측",
                body: (
                  <>
                    5월{" "}
                    <span className="font-semibold tabular-nums">2.10억 (±0.30)</span>, 6월{" "}
                    <span className="font-semibold tabular-nums">2.25억</span>. 회복 신호는{" "}
                    <span className="font-semibold text-rose-700">제안 단계 9건의 후속 활동</span>에 달려 있어요.
                  </>
                ),
              }}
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
              aiInsight={{
                label: "가중 매출",
                body: (
                  <>
                    단계별 전환율 적용 시 명목 4.5억 → 기대값{" "}
                    <span className="font-semibold tabular-nums text-indigo-700">1.78억</span>. 병목은{" "}
                    <span className="font-semibold">제안 단계 (전환율 7%)</span>.
                  </>
                ),
              }}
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
              aiInsight={{
                label: "세그먼트 분석",
                body: (
                  <>
                    Win rate 최고 산업은{" "}
                    <span className="font-semibold">SaaS 32%</span> · 이커머스 28%. 평균 딜 사이즈는 이커머스가{" "}
                    <span className="font-semibold tabular-nums">1.4억</span>으로 가장 큼.
                  </>
                ),
                action: { label: "유사 기업 추천", href: "/companies?suggest=lookalike" },
              }}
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
              aiInsight={{
                label: "리드 품질",
                body: (
                  <>
                    12건 중 A급{" "}
                    <span className="font-semibold tabular-nums">5건</span> · B{" "}
                    <span className="font-semibold tabular-nums">4건</span> · C{" "}
                    <span className="font-semibold tabular-nums">3건</span>. A급 비중 42%로 평균 35% 상회.
                  </>
                ),
              }}
            >
              <LeadsSparkline
                data={[9, 8, 10, 9, 10, newLeadsThisMonth]}
                labels={["12월", "1월", "2월", "3월", "4월", "5월"]}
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
              aiInsight={{
                label: "원인 진단",
                body: (
                  <>
                    하락 주원인은{" "}
                    <span className="font-semibold">제안 후 7일 내 후속 활동률 45%</span> (전월 62%). 80% 회복 시 전환율{" "}
                    <span className="font-semibold tabular-nums text-emerald-700">11.5%</span> 예상.
                  </>
                ),
                action: { label: "후속 자동화 룰", href: "/actions#patterns" },
              }}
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
              aiInsight={{
                label: "회복 확률",
                body: (
                  <>
                    5곳 중{" "}
                    <span className="font-semibold text-emerald-700">회복 가능 2곳</span> (확률 70%+) · 동결 권장 3곳. 즉시 접촉 시 잠재 회복{" "}
                    <span className="font-semibold tabular-nums">2.0억</span>.
                  </>
                ),
                action: { label: "회복 가능 그룹 보기", href: "/companies?risk=recoverable" },
              }}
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

function ImpactCard({
  action,
  onApply,
}: {
  action: NextAction;
  onApply: () => void;
}) {
  const [company, deed] = splitTitle(action.title);
  const dueLabel = action.dueLabel ?? "";
  const isUrgent =
    dueLabel.includes("오늘") || dueLabel.includes("내일") || dueLabel.includes("D-1");

  return (
    <div className="group relative bg-white border border-slate-200/70 rounded-2xl p-5 flex flex-col gap-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:border-slate-300 transition-all duration-200">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 truncate">
          {company}
        </span>
        <span
          className={`text-[10px] font-bold tabular-nums tracking-wider px-2 py-0.5 rounded-full whitespace-nowrap ${
            isUrgent
              ? "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
              : "bg-slate-50 text-slate-600 ring-1 ring-slate-200"
          }`}
        >
          {dueLabel}
        </span>
      </div>

      <div className="flex-1 min-h-[3.5rem]">
        <div className="text-base font-bold text-slate-900 leading-snug tracking-tight">
          {deed}
        </div>
        <div className="mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2">
          {action.description}
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <button
          onClick={onApply}
          className="flex-1 px-3 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition"
        >
          완료 처리
        </button>
        <Link
          href={`/companies/${action.companyId}`}
          className="px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap transition"
        >
          상세 →
        </Link>
      </div>
    </div>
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
  aiInsight,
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
  aiInsight?: {
    label: string;
    body: React.ReactNode;
    tone?: "info" | "good" | "warn";
    action?: { label: string; href: string };
  };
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
      className={`bg-white border border-slate-200/70 rounded-2xl p-6 flex flex-col shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-[0.08em]">
            {title}
          </div>
          <div className="mt-3 text-[10px] uppercase tracking-wider text-slate-400 font-medium">
            {valueLabel}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className={`text-4xl font-bold tabular-nums tracking-tight ${valueClass}`}>{value}</span>
            {sub && <span className="text-sm text-slate-500 tabular-nums">/ {sub}</span>}
          </div>
          {delta && (
            <div className={`text-xs mt-1.5 font-medium tabular-nums ${deltaClass}`}>{delta}</div>
          )}
        </div>
        {href && (
          <Link
            href={href}
            className="text-[11px] font-medium text-slate-500 hover:text-indigo-600 transition"
          >
            상세 →
          </Link>
        )}
      </div>
      <div className="flex-1 flex flex-col justify-center">{children}</div>
      {legend && (
        <div className="flex items-center gap-4 mt-4 text-[11px] text-slate-500">
          {legend.map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <span className={`inline-block w-2.5 h-2.5 rounded-sm ${l.color}`} />
              {l.label}
            </div>
          ))}
        </div>
      )}
      {aiInsight && <AiInsightStrip insight={aiInsight} />}
    </div>
  );
}

function AiInsightStrip({
  insight,
}: {
  insight: {
    label: string;
    body: React.ReactNode;
    action?: { label: string; href: string };
  };
}) {
  return (
    <div className="mt-5 pt-3.5 border-t border-slate-100">
      <div className="flex items-baseline gap-2 mb-1">
        <span className="shrink-0 inline-flex items-center text-[9px] font-bold tracking-[0.14em] text-indigo-600">
          <span className="mr-1 w-1 h-1 rounded-full bg-indigo-500" />
          AI
        </span>
        <span className="text-[11px] font-semibold text-slate-700 tracking-tight">
          {insight.label}
        </span>
        {insight.action && (
          <Link
            href={insight.action.href}
            className="ml-auto text-[11px] font-medium text-indigo-600 hover:text-indigo-700 whitespace-nowrap"
          >
            {insight.action.label} →
          </Link>
        )}
      </div>
      <p className="text-[12px] leading-relaxed text-slate-600">
        {insight.body}
      </p>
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
  const [ref, mounted] = useAnimateInView<SVGSVGElement>();

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full h-56">
      <line
        x1={padX}
        x2={W - padX}
        y1={avgY}
        y2={avgY}
        stroke="#94a3b8"
        strokeDasharray="4 4"
        strokeWidth="1"
        style={{
          opacity: mounted ? 1 : 0,
          transition: `opacity 0.5s ease-out ${data.length * 70 + 200}ms`,
        }}
      />
      <text
        x={W - padX}
        y={avgY - 5}
        fontSize="12"
        textAnchor="end"
        fill="#64748b"
        style={{
          opacity: mounted ? 1 : 0,
          transition: `opacity 0.5s ease-out ${data.length * 70 + 300}ms`,
        }}
      >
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
        const delay = i * 70;
        return (
          <g key={d.month}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx="3"
              fill={fill}
              style={{
                transformBox: "fill-box",
                transformOrigin: "bottom",
                transform: mounted ? "scaleY(1)" : "scaleY(0)",
                transition: `transform 0.7s ${EASE} ${delay}ms`,
              }}
            />
            <text
              x={x + barW / 2}
              y={y - 6}
              fontSize="13"
              textAnchor="middle"
              fill={d.current ? "#4338ca" : "#475569"}
              fontWeight={d.current ? 700 : 500}
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 400}ms`,
              }}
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
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 200}ms`,
              }}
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
    lead: "bg-indigo-300",
    meeting: "bg-indigo-400",
    proposal: "bg-indigo-500",
    contract: "bg-indigo-600",
  };
  const [ref, mounted] = useAnimateInView<HTMLDivElement>();
  return (
    <div ref={ref} className="space-y-2.5">
      {stages.map((s, i) => {
        const widthPct = (s.count / max) * 100;
        const prev = i > 0 ? stages[i - 1].count : null;
        const drop =
          prev && prev > 0 ? Math.round((1 - s.count / prev) * 100) : null;
        const delay = i * 110;
        return (
          <div key={s.key} className="flex items-center gap-3">
            <div className="w-12 text-sm font-medium text-slate-700 text-right">
              {s.label}
            </div>
            <div className="flex-1 bg-slate-50 rounded-md h-11 relative overflow-hidden">
              <div
                className={`${colors[s.key]} h-full rounded-md`}
                style={{
                  width: `${widthPct}%`,
                  transformOrigin: "left",
                  transform: mounted ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform 0.8s ${EASE} ${delay}ms`,
                }}
              />
              <div
                className="absolute inset-0 flex items-center px-3 text-base font-bold text-white drop-shadow-sm"
                style={{
                  opacity: mounted ? 1 : 0,
                  transition: `opacity 0.4s ease-out ${delay + 400}ms`,
                }}
              >
                {s.count}
              </div>
            </div>
            <div
              className="w-14 text-xs text-right"
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 500}ms`,
              }}
            >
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
  const palette = ["#4f46e5", "#818cf8", "#a5b4fc", "#c7d2fe", "#cbd5e1"];
  const sum = data.reduce((s, d) => s + d.count, 0);
  const R = 36;
  const C = 2 * Math.PI * R;
  const [ref, mounted] = useAnimateInView<HTMLDivElement>();
  let acc = 0;
  return (
    <div ref={ref} className="flex items-center gap-6">
      <svg viewBox="0 0 100 100" className="w-40 h-40 -rotate-90 flex-shrink-0">
        <circle cx="50" cy="50" r={R} fill="none" stroke="#f1f5f9" strokeWidth="14" />
        {data.map((d, i) => {
          const frac = d.count / sum;
          const dash = frac * C;
          const offset = -acc * C;
          acc += frac;
          const delay = i * 140;
          return (
            <circle
              key={d.industry}
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke={palette[i % palette.length]}
              strokeWidth="14"
              strokeDasharray={mounted ? `${dash} ${C - dash}` : `0 ${C}`}
              strokeDashoffset={offset}
              style={{
                transition: `stroke-dasharray 0.7s ${EASE} ${delay}ms`,
              }}
            />
          );
        })}
      </svg>
      <ul className="flex-1 space-y-2 text-sm">
        {data.map((d, i) => {
          const pct = Math.round((d.count / total) * 100);
          return (
            <li
              key={d.industry}
              className="flex items-center gap-2"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateX(0)" : "translateX(8px)",
                transition: `opacity 0.4s ease-out ${i * 140 + 300}ms, transform 0.4s ${EASE} ${i * 140 + 300}ms`,
              }}
            >
              <span
                className="inline-block w-3 h-3 rounded-sm"
                style={{ backgroundColor: palette[i % palette.length] }}
              />
              <span className="text-slate-700 flex-1 truncate">{d.industry}</span>
              <span className="font-bold text-slate-900 w-8 text-right tabular-nums">{d.count}</span>
              <span className="text-slate-400 w-10 text-right tabular-nums">{pct}%</span>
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
  const W = 360;
  const H = 180;
  const padX = 12;
  const padTop = 24;
  const padBottom = 28;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBottom;
  const barW = (innerW / data.length) * 0.6;
  const step = innerW / data.length;

  const [ref, mounted] = useAnimateInView<SVGSVGElement>();

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full h-44">
      {data.map((v, i) => {
        const h = (v / max) * innerH;
        const x = padX + step * i + (step - barW) / 2;
        const y = padTop + innerH - h;
        const last = i === data.length - 1;
        const delay = i * 90;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx="3"
              fill={last ? "#10b981" : "#a7f3d0"}
              style={{
                transformBox: "fill-box",
                transformOrigin: "bottom",
                transform: mounted ? "scaleY(1)" : "scaleY(0)",
                transition: `transform 0.7s ${EASE} ${delay}ms`,
              }}
            />
            <text
              x={x + barW / 2}
              y={y - 6}
              fontSize="14"
              textAnchor="middle"
              fill={last ? "#047857" : "#475569"}
              fontWeight={last ? 700 : 500}
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 400}ms`,
              }}
            >
              {v}
            </text>
            <text
              x={x + barW / 2}
              y={H - 8}
              fontSize="13"
              textAnchor="middle"
              fill={last ? "#047857" : "#64748b"}
              fontWeight={last ? 700 : 400}
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 200}ms`,
              }}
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
  const [ref, mounted] = useAnimateInView<HTMLDivElement>();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!mounted) return;
    const start = performance.now();
    const dur = 1000;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayValue(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, mounted]);

  const tickMark = (frac: number, color: string, key: string) => {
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
        style={{
          opacity: mounted ? 1 : 0,
          transition: `opacity 0.4s ease-out ${key === "prev" ? 600 : 800}ms`,
        }}
      />
    );
  };

  const PATH_LEN = 100;
  const valArcLen = (value / max) * PATH_LEN;

  return (
    <div ref={ref} className="flex flex-col items-center">
      <svg viewBox="0 0 100 60" className="w-full h-40">
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          pathLength={PATH_LEN}
          fill="none"
          stroke="#e11d48"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={mounted ? `${valArcLen} ${PATH_LEN}` : `0 ${PATH_LEN}`}
          style={{ transition: `stroke-dasharray 1s ${EASE}` }}
        />
        {tickMark(previous / max, "#94a3b8", "prev")}
        {tickMark(target / max, "#10b981", "tgt")}
        <text
          x={cx}
          y={cy - 4}
          fontSize="16"
          textAnchor="middle"
          fill="#0f172a"
          fontWeight="700"
        >
          {displayValue.toFixed(1)}%
        </text>
      </svg>
      <div
        className="flex items-center gap-4 text-xs text-slate-600 mt-1"
        style={{
          opacity: mounted ? 1 : 0,
          transition: "opacity 0.4s ease-out 1000ms",
        }}
      >
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-rose-600" />
          현재 {value}%
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-1 h-3 bg-slate-400" />
          전월 {previous}%
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-1 h-3 bg-emerald-500" />
          목표 {target}%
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
  const [ref, mounted] = useAnimateInView<HTMLUListElement>();
  return (
    <ul ref={ref} className="space-y-3 text-sm">
      {items.map((it, i) => {
        const pct = (it.count / total) * 100;
        const delay = i * 120;
        return (
          <li
            key={it.label}
            style={{
              opacity: mounted ? 1 : 0,
              transition: `opacity 0.4s ease-out ${delay}ms`,
            }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-slate-700">{it.label}</span>
              <span className="font-bold text-rose-700 tabular-nums">{it.count}건</span>
            </div>
            <div className="bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-rose-500 h-full rounded-full"
                style={{
                  width: `${pct}%`,
                  transformOrigin: "left",
                  transform: mounted ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform 0.8s ${EASE} ${delay + 100}ms`,
                }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
