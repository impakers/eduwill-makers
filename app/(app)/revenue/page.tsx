"use client";

import Link from "next/link";
import { useState } from "react";
import Modal from "@/components/Modal";
import { CHART_COLORS, EASE, useAnimateInView } from "@/lib/chart";

type MonthBar = {
  label: string;
  value: number;
  display: string;
  current?: boolean;
  forecast?: boolean;
};

const monthBars: MonthBar[] = [
  { label: "12월", value: 2.1, display: "2.1억" },
  { label: "1월", value: 2.3, display: "2.3억" },
  { label: "2월", value: 2.7, display: "2.7억" },
  { label: "3월", value: 2.75, display: "2.75억" },
  { label: "4월", value: 2.4, display: "2.4억" },
  { label: "5월", value: 2.1, display: "2.1억 ▼", current: true },
  { label: "6월", value: 2.25, display: "~2.25억", forecast: true },
  { label: "7월", value: 2.4, display: "~2.4억", forecast: true },
];

const conversionTrend = [
  { week: "3주 전", value: 11 },
  { week: "2주 전", value: 8 },
  { week: "이번 주", value: 7 },
];

const stalledDeals = [
  { name: "워크라운지", days: 32, amount: "1.4억" },
  { name: "위저드에듀", days: 28, amount: "0.8억" },
  { name: "(주)다온소프트", days: 14, amount: "1.2억" },
];

const recoveryScenario = [
  { label: "현재 추세", value: 2.1, tone: "current" as const },
  { label: "후속 절반 적용", value: 3.0, tone: "mid" as const },
  { label: "후속 전부 적용", value: 4.0, tone: "best" as const },
];

const upcoming = [
  { co: "청솔스쿨", name: "SNS 광고 패키지", amount: "0.8억", due: "D-1", dueTone: "rose", ai: "컨펌 필요", aiTone: "amber" },
  { co: "(주)다온소프트", name: "3개월 SNS 광고", amount: "1.2억", due: "D-3", dueTone: "rose", ai: "▼ 위험", aiTone: "rose" },
  { co: "그루카페", name: "콘텐츠 마케팅", amount: "0.6억", due: "D-7", dueTone: "amber", ai: "▲ 양호", aiTone: "emerald" },
  { co: "블루마켓브랜드", name: "통합 캠페인", amount: "4.5억", due: "D-14", dueTone: "slate", ai: "▲ 매우 양호", aiTone: "emerald" },
  { co: "별빛스튜디오", name: "퍼포먼스 마케팅", amount: "1.1억", due: "D-21", dueTone: "slate", ai: "— 보통", aiTone: "amber" },
];

const industries = [
  { label: "이커머스", pct: 42, color: "bg-indigo-600" },
  { label: "SaaS", pct: 23, color: "bg-indigo-400" },
  { label: "교육", pct: 15, color: "bg-indigo-300" },
  { label: "F&B", pct: 12, color: "bg-indigo-200" },
  { label: "기타", pct: 8, color: "bg-slate-300" },
];

export default function RevenuePage() {
  const [openApply, setOpenApply] = useState(false);
  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">매출 분석</h1>
        </div>
        <div className="flex items-center gap-2">
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>최근 6개월</option>
            <option>최근 3개월</option>
            <option>최근 1년</option>
          </select>
          <button
            onClick={() => alert("AI 재분석 중... (샘플 화면)")}
            className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            AI 재분석
          </button>
        </div>
      </header>

      <div className="p-8 space-y-6">
        <section className="bg-white border border-slate-200/70 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-slate-900">매출 인사이트</h2>
            <span className="text-xs text-slate-500">2026-05-13 09:00 기준</span>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed mb-6 max-w-[68ch]">
            5월 매출은 전월 대비 <span className="font-semibold text-rose-700">12% 둔화</span>됐습니다.
            신규 리드는 늘었지만 <span className="font-semibold">제안 → 계약 전환율 하락</span>이
            전체 매출을 끌어내리고 있습니다. 아래 세 차트가 그 흐름을 보여줍니다.
          </p>

          <div className="grid grid-cols-3 gap-4">
            <InsightCard
              kicker="전환율 추이"
              title="제안 → 계약"
              caption="3주 연속 하락. 목표선 15% 대비 절반 이하."
            >
              <ConversionTrend data={conversionTrend} target={15} />
            </InsightCard>

            <InsightCard
              kicker="정체 제안서"
              title="무응답 일수"
              caption="3건 합계 3.4억. 14일 위험선을 모두 넘었습니다."
            >
              <StalledBars data={stalledDeals} threshold={14} />
            </InsightCard>

            <InsightCard
              kicker="회복 시나리오"
              title="5월 매출 잠재력"
              caption="후속 활동을 절반만 적용해도 3.0억 회복 가능합니다."
            >
              <RecoveryBars data={recoveryScenario} />
            </InsightCard>
          </div>
        </section>

        <section className="grid grid-cols-4 gap-4">
          <Kpi label="이번 달 매출" big="2.1" unit="억" sub="▼ 12% 전월 대비" subTone="rose" />
          <Kpi label="진행중 딜 합계" big="8.2" unit="억" sub="18건" subTone="slate" />
          <Kpi label="평균 단가" big="1.13" unit="억" sub="▲ 8% 전월 대비" subTone="emerald" />
          <Kpi label="전환율 (제안→계약)" big="7" unit="%" sub="▼ 4%p 전월 대비" subTone="rose" bigTone="rose" />
        </section>

        <section className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900">매출 추이 (월별)</h3>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-slate-300 rounded-sm inline-block" />
                실적
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-indigo-600 rounded-sm inline-block" />
                이번 달
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-indigo-200 rounded-sm inline-block" />
                예측
              </span>
            </div>
          </div>
          <MonthlyRevenueChart data={monthBars} />
        </section>

        <section className="grid grid-cols-3 gap-4">
          <div className="col-span-2 bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">진행중 딜 (마감 임박순)</h3>
              <Link href="/deals" className="text-xs text-indigo-600 hover:underline">
                전체 →
              </Link>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-slate-50/60 text-[11px] text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="text-left px-4 py-2">기업</th>
                  <th className="text-left px-4 py-2">프로젝트</th>
                  <th className="text-right px-4 py-2">금액</th>
                  <th className="text-left px-4 py-2">마감</th>
                  <th className="text-left px-4 py-2">AI 예측</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {upcoming.map((u) => (
                  <tr key={u.co} className="hover:bg-slate-50">
                    <td className="px-4 py-2 font-medium">{u.co}</td>
                    <td className="px-4 py-2 text-slate-600">{u.name}</td>
                    <td className="px-4 py-2 text-right tabular-nums font-semibold">{u.amount}</td>
                    <td
                      className={`px-4 py-2 tabular-nums font-medium ${
                        u.dueTone === "rose"
                          ? "text-rose-700"
                          : u.dueTone === "amber"
                            ? "text-amber-700"
                            : "text-slate-600"
                      }`}
                    >
                      {u.due}
                    </td>
                    <td className="px-4 py-2">
                      <span
                        className={`text-xs ${
                          u.aiTone === "rose"
                            ? "text-rose-700"
                            : u.aiTone === "amber"
                              ? "text-amber-700"
                              : "text-emerald-700"
                        }`}
                      >
                        {u.ai}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">산업별 매출 분포</h3>
            <IndustryDistribution items={industries} />
          </div>
        </section>

        <section className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5">
          <h3 className="text-sm font-bold text-slate-900 mb-3">매출 회복 권장 액션</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-xs">
                1
              </span>
              <div className="flex-1">
                <div className="font-medium text-slate-900">제안 단계 9개 기업에 이번 주 후속 활동 일괄 수행</div>
                <div className="text-xs text-slate-600 mt-0.5">
                  예상 회복 매출{" "}
                  <span className="font-bold text-emerald-700">+1.5~2억</span> · 5일 안에 시작하시면 효과가 가장 큽니다.
                </div>
              </div>
              <Link href="/actions" className="text-xs text-indigo-600 hover:underline whitespace-nowrap">
                액션 페이지 →
              </Link>
            </li>
            <li className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-xs">
                2
              </span>
              <div className="flex-1">
                <div className="font-medium text-slate-900">계약 종료 임박 기업 3곳에 갱신 제안</div>
                <div className="text-xs text-slate-600 mt-0.5">
                  갈매기북스(D-22) · 푸른샐러드(D-31) · 그루카페(D-45) · 갱신 성공 시 약 2.5억 예상
                </div>
              </div>
              <button
                onClick={() => setOpenApply(true)}
                className="text-xs text-indigo-600 hover:underline whitespace-nowrap"
              >
                액션 추가
              </button>
            </li>
            <li className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-xs">
                3
              </span>
              <div className="flex-1">
                <div className="font-medium text-slate-900">
                  신규 리드 12개 중 '미팅 미진행' 5개 우선 미팅 잡기
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  평균 미팅→계약 전환 33%, 5건 중 1.5~2건 계약 가능성이 있습니다.
                </div>
              </div>
              <button
                onClick={() => setOpenApply(true)}
                className="text-xs text-indigo-600 hover:underline whitespace-nowrap"
              >
                액션 추가
              </button>
            </li>
          </ul>
        </section>
      </div>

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
        <p className="text-sm text-slate-600">activities 테이블에 '다음 액션'으로 등록되었습니다.</p>
      </Modal>
    </>
  );
}

function InsightCard({
  kicker,
  title,
  caption,
  children,
}: {
  kicker: string;
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-slate-50/60 border border-slate-200/70 rounded-xl p-4 flex flex-col gap-3">
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
          {kicker}
        </div>
        <div className="text-sm font-bold text-slate-900 mt-0.5">{title}</div>
      </div>
      <div className="flex-1 min-h-[100px]">{children}</div>
      <p className="text-[11px] text-slate-500 leading-relaxed">{caption}</p>
    </div>
  );
}

function ConversionTrend({
  data,
  target,
}: {
  data: { week: string; value: number }[];
  target: number;
}) {
  const W = 220;
  const H = 100;
  const padX = 14;
  const padTop = 12;
  const padBottom = 22;
  const max = Math.max(target, ...data.map((d) => d.value)) * 1.1;
  const innerH = H - padTop - padBottom;
  const innerW = W - padX * 2;
  const stepX = data.length > 1 ? innerW / (data.length - 1) : 0;
  const yOf = (v: number) => padTop + innerH - (v / max) * innerH;
  const targetY = yOf(target);
  const points = data.map((d, i) => [padX + stepX * i, yOf(d.value)] as const);
  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join(" ");
  const [ref, mounted] = useAnimateInView<SVGSVGElement>();

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
      <line
        x1={padX}
        x2={W - padX}
        y1={targetY}
        y2={targetY}
        stroke={CHART_COLORS.good}
        strokeWidth="1"
        strokeDasharray="3 3"
        style={{
          opacity: mounted ? 1 : 0,
          transition: `opacity 0.5s ease-out 200ms`,
        }}
      />
      <text
        x={W - padX}
        y={targetY - 4}
        fontSize="9"
        textAnchor="end"
        fill={CHART_COLORS.goodText}
        fontWeight="600"
        style={{
          opacity: mounted ? 1 : 0,
          transition: `opacity 0.5s ease-out 300ms`,
        }}
      >
        목표 {target}%
      </text>
      <path
        d={path}
        fill="none"
        stroke={CHART_COLORS.risk}
        strokeWidth="2"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray={mounted ? "100 100" : "0 100"}
        style={{ transition: `stroke-dasharray 0.9s ${EASE}` }}
      />
      {points.map((p, i) => {
        const delay = 200 + i * 200;
        return (
          <g key={i}>
            <circle
              cx={p[0]}
              cy={p[1]}
              r={i === points.length - 1 ? 3.5 : 2.5}
              fill={CHART_COLORS.risk}
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
                transform: mounted ? "scale(1)" : "scale(0)",
                transition: `transform 0.4s ${EASE} ${delay + 600}ms`,
              }}
            />
            <text
              x={p[0]}
              y={p[1] - 8}
              fontSize="10"
              fontWeight="700"
              textAnchor="middle"
              fill={i === points.length - 1 ? CHART_COLORS.riskText : CHART_COLORS.text}
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 800}ms`,
              }}
            >
              {data[i].value}%
            </text>
            <text
              x={p[0]}
              y={H - 6}
              fontSize="9"
              textAnchor="middle"
              fill={CHART_COLORS.muted}
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay}ms`,
              }}
            >
              {data[i].week}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function StalledBars({
  data,
  threshold,
}: {
  data: { name: string; days: number; amount: string }[];
  threshold: number;
}) {
  const max = Math.max(...data.map((d) => d.days), threshold) * 1.15;
  const [ref, mounted] = useAnimateInView<HTMLDivElement>();
  return (
    <div ref={ref} className="space-y-2.5">
      {data.map((d, i) => {
        const pct = (d.days / max) * 100;
        const thresholdPct = (threshold / max) * 100;
        const tone =
          d.days >= 21 ? "bg-rose-500" : d.days >= 14 ? "bg-rose-400" : "bg-amber-400";
        const delay = i * 90;
        return (
          <div key={d.name} className="text-[11px]">
            <div
              className="flex items-baseline justify-between mb-1"
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay}ms`,
              }}
            >
              <span className="font-semibold text-slate-800 truncate">{d.name}</span>
              <span className="tabular-nums text-slate-500">
                {d.amount} · {d.days}일
              </span>
            </div>
            <div className="relative h-2 bg-slate-200/70 rounded-full overflow-hidden">
              <div
                className={`absolute inset-y-0 left-0 ${tone} rounded-full`}
                style={{
                  width: `${pct}%`,
                  transformOrigin: "left center",
                  transform: mounted ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform 0.8s ${EASE} ${delay}ms`,
                }}
              />
              <div
                className="absolute inset-y-0 w-px bg-rose-700/60"
                style={{
                  left: `${thresholdPct}%`,
                  opacity: mounted ? 1 : 0,
                  transition: `opacity 0.5s ease-out ${data.length * 90 + 200}ms`,
                }}
              />
            </div>
          </div>
        );
      })}
      <div
        className="flex items-center gap-1.5 text-[10px] text-rose-700 pt-0.5"
        style={{
          opacity: mounted ? 1 : 0,
          transition: `opacity 0.5s ease-out ${data.length * 90 + 300}ms`,
        }}
      >
        <span className="inline-block w-px h-3 bg-rose-700/60" />
        14일 위험선
      </div>
    </div>
  );
}

function RecoveryBars({
  data,
}: {
  data: { label: string; value: number; tone: "current" | "mid" | "best" }[];
}) {
  const max = Math.max(...data.map((d) => d.value)) * 1.05;
  const palette: Record<typeof data[number]["tone"], string> = {
    current: "bg-slate-300",
    mid: "bg-indigo-400",
    best: "bg-emerald-500",
  };
  const textTone: Record<typeof data[number]["tone"], string> = {
    current: "text-slate-700",
    mid: "text-indigo-700",
    best: "text-emerald-700",
  };
  const [ref, mounted] = useAnimateInView<HTMLDivElement>();
  return (
    <div ref={ref} className="space-y-2.5">
      {data.map((d, i) => {
        const pct = (d.value / max) * 100;
        const delay = i * 110;
        return (
          <div key={d.label} className="text-[11px]">
            <div
              className="flex items-baseline justify-between mb-1"
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 200}ms`,
              }}
            >
              <span className="text-slate-600">{d.label}</span>
              <span className={`tabular-nums font-bold ${textTone[d.tone]}`}>
                {d.value.toFixed(1)}억
              </span>
            </div>
            <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`absolute inset-y-0 left-0 ${palette[d.tone]} rounded-full`}
                style={{
                  width: `${pct}%`,
                  transformOrigin: "left center",
                  transform: mounted ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform 0.8s ${EASE} ${delay}ms`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MonthlyRevenueChart({ data }: { data: MonthBar[] }) {
  const W = 720;
  const H = 240;
  const padX = 24;
  const padTop = 36;
  const padBottom = 48;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBottom;
  const max = Math.max(...data.map((d) => d.value)) * 1.15;
  const step = innerW / data.length;
  const barW = step * 0.58;
  const realValues = data.filter((d) => !d.forecast).map((d) => d.value);
  const avg = realValues.reduce((s, v) => s + v, 0) / realValues.length;
  const avgY = padTop + innerH - (avg / max) * innerH;
  const [ref, mounted] = useAnimateInView<SVGSVGElement>();

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full h-56">
      <line
        x1={padX}
        x2={W - padX}
        y1={avgY}
        y2={avgY}
        stroke={CHART_COLORS.muted}
        strokeDasharray="4 4"
        strokeWidth="1"
        style={{
          opacity: mounted ? 1 : 0,
          transition: `opacity 0.5s ease-out ${data.length * 70 + 200}ms`,
        }}
      />
      <text
        x={W - padX}
        y={avgY - 6}
        fontSize="11"
        textAnchor="end"
        fill={CHART_COLORS.textMeta}
        style={{
          opacity: mounted ? 1 : 0,
          transition: `opacity 0.5s ease-out ${data.length * 70 + 300}ms`,
        }}
      >
        평균 {avg.toFixed(1)}억
      </text>

      {data.map((d, i) => {
        const x = padX + step * i + (step - barW) / 2;
        const h = (d.value / max) * innerH;
        const y = padTop + innerH - h;
        const fill = d.current
          ? CHART_COLORS.primary
          : d.forecast
            ? CHART_COLORS.forecast
            : CHART_COLORS.historical;
        const valueColor = d.current
          ? CHART_COLORS.primaryText
          : d.forecast
            ? CHART_COLORS.forecastText
            : CHART_COLORS.text;
        const delay = i * 70;

        return (
          <g key={d.label}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx={4}
              fill={fill}
              {...(d.forecast
                ? { stroke: CHART_COLORS.forecastStroke, strokeDasharray: "3 3", strokeWidth: 1 }
                : {})}
              style={{
                transformBox: "fill-box",
                transformOrigin: "bottom",
                transform: mounted ? "scaleY(1)" : "scaleY(0)",
                transition: `transform 0.7s ${EASE} ${delay}ms`,
              }}
            />
            <text
              x={x + barW / 2}
              y={y - 8}
              fontSize="12"
              textAnchor="middle"
              fill={valueColor}
              fontWeight={d.current ? 700 : 600}
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 400}ms`,
              }}
            >
              {d.display}
            </text>
            <text
              x={x + barW / 2}
              y={H - 18}
              fontSize="12"
              textAnchor="middle"
              fill={d.current ? CHART_COLORS.primaryText : CHART_COLORS.textMeta}
              fontWeight={d.current ? 700 : 500}
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 200}ms`,
              }}
            >
              {d.label}
            </text>
            {d.current && (
              <text
                x={x + barW / 2}
                y={H - 4}
                fontSize="10"
                textAnchor="middle"
                fill={CHART_COLORS.primaryText}
                fontWeight="600"
                style={{
                  opacity: mounted ? 1 : 0,
                  transition: `opacity 0.4s ease-out ${delay + 500}ms`,
                }}
              >
                이번 달
              </text>
            )}
            {d.forecast && (
              <text
                x={x + barW / 2}
                y={H - 4}
                fontSize="10"
                textAnchor="middle"
                fill={CHART_COLORS.forecastText}
                fontWeight="500"
                style={{
                  opacity: mounted ? 1 : 0,
                  transition: `opacity 0.4s ease-out ${delay + 500}ms`,
                }}
              >
                예측
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function IndustryDistribution({
  items,
}: {
  items: { label: string; pct: number; color: string }[];
}) {
  const [ref, mounted] = useAnimateInView<HTMLUListElement>();
  return (
    <ul ref={ref} className="space-y-3 text-sm">
      {items.map((i, idx) => {
        const delay = idx * 80;
        return (
          <li key={i.label}>
            <div
              className="flex justify-between mb-1"
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 0.4s ease-out ${delay + 100}ms`,
              }}
            >
              <span>{i.label}</span>
              <span className="font-medium tabular-nums">{i.pct}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${i.color}`}
                style={{
                  width: `${i.pct}%`,
                  transformOrigin: "left center",
                  transform: mounted ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform 0.8s ${EASE} ${delay}ms`,
                }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Kpi({
  label,
  big,
  unit,
  sub,
  subTone,
  bigTone,
}: {
  label: string;
  big: string;
  unit: string;
  sub: string;
  subTone: "rose" | "emerald" | "slate";
  bigTone?: "rose";
}) {
  const subCls =
    subTone === "rose" ? "text-rose-600" : subTone === "emerald" ? "text-emerald-600" : "text-slate-500";
  const bigCls = bigTone === "rose" ? "text-rose-700" : "text-slate-900";
  return (
    <div className="bg-white border border-slate-200/70 rounded-2xl p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="text-[11px] uppercase tracking-[0.08em] font-semibold text-slate-500">{label}</div>
      <div className={`mt-2 text-3xl font-bold tabular-nums tracking-tight ${bigCls}`}>
        {big}
        <span className="text-base text-slate-500 font-medium">{unit}</span>
      </div>
      <div className={`mt-1.5 text-xs font-medium tabular-nums ${subCls}`}>{sub}</div>
    </div>
  );
}
