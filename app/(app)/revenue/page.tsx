"use client";

import Link from "next/link";
import { useState } from "react";
import Modal from "@/components/Modal";

const monthBars = [
  { label: "11월", height: 60, value: "1.8억" },
  { label: "12월", height: 70, value: "2.1억" },
  { label: "1월", height: 75, value: "2.3억" },
  { label: "2월", height: 90, value: "2.7억" },
  { label: "3월", height: 92, value: "2.75억" },
  { label: "4월", height: 80, value: "2.4억 ▼", current: true },
  { label: "5월", height: 70, value: "~2.1억", forecast: true },
  { label: "6월", height: 75, value: "~2.25억", forecast: true },
];

const upcoming = [
  { co: "멋쟁이사자처럼", name: "SNS 광고 패키지", amount: "0.8억", due: "D-1", dueTone: "rose", ai: "컨펌 필요", aiTone: "amber" },
  { co: "(주)한빛소프트", name: "3개월 SNS 광고", amount: "1.2억", due: "D-3", dueTone: "rose", ai: "▼ 위험", aiTone: "rose" },
  { co: "제로카페", name: "콘텐츠 마케팅", amount: "0.6억", due: "D-7", dueTone: "amber", ai: "▲ 양호", aiTone: "emerald" },
  { co: "쿠팡브랜드솔루션", name: "통합 캠페인", amount: "4.5억", due: "D-14", dueTone: "slate", ai: "▲ 매우 양호", aiTone: "emerald" },
  { co: "텀블벅스튜디오", name: "퍼포먼스 마케팅", amount: "1.1억", due: "D-21", dueTone: "slate", ai: "— 보통", aiTone: "amber" },
];

const industries = [
  { label: "이커머스", pct: 42, color: "bg-indigo-500" },
  { label: "SaaS", pct: 23, color: "bg-cyan-500" },
  { label: "교육", pct: 15, color: "bg-amber-500" },
  { label: "F&B", pct: 12, color: "bg-emerald-500" },
  { label: "기타", pct: 8, color: "bg-slate-400" },
];

export default function RevenuePage() {
  const [openApply, setOpenApply] = useState(false);
  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">매출 분석</h1>
          <p className="text-xs text-slate-500">AI가 매출 패턴을 분석해 위험 신호와 기회를 알려드립니다.</p>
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
        <section className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              AI 매출 인사이트
              <span className="text-[10px] bg-indigo-600 text-white px-1.5 py-0.5 rounded font-medium">
                AI
              </span>
            </h2>
            <span className="text-xs text-slate-500">2026-04-27 09:00 분석</span>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed mb-5">
            이번 달 매출 추세는 전월 대비 <span className="font-bold text-rose-700">12% 둔화</span>되고 있습니다. 신규 리드 유입은{" "}
            <span className="font-bold text-emerald-700">+25%</span>로 늘었지만, 제안 → 계약 전환율이{" "}
            <span className="font-bold text-rose-700">11% → 7%</span>로 떨어진 것이 핵심 원인입니다. 제안 단계에서 평균 후속 활동이{" "}
            <span className="font-bold">2주에 0.3건</span>으로 매우 부족한 상황입니다.
          </p>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-rose-50 border border-rose-200 rounded-lg p-3">
              <div className="text-xs font-semibold text-rose-700 mb-1">위험 신호 2개</div>
              <ul className="text-xs text-slate-700 space-y-1">
                <li>· (주)한빛소프트 1.2억 — 14일 무응답</li>
                <li>· 해리포터에듀 0.8억 — 3주 후속 없음</li>
              </ul>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
              <div className="text-xs font-semibold text-emerald-700 mb-1">기회 2개</div>
              <ul className="text-xs text-slate-700 space-y-1">
                <li>· 쿠팡브랜드솔루션 — 추가 패키지 가능성</li>
                <li>· 노을북스 — 갱신 시점 임박 (계약 종료 22일 후)</li>
              </ul>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <div className="text-xs font-semibold text-amber-800 mb-1">권장 행동 1개</div>
              <ul className="text-xs text-slate-700 space-y-1">
                <li>· 제안 단계 9개 기업에 이번 주 후속 활동 일괄 수행</li>
                <li className="text-slate-500">→ 예상 회복 매출 1.5~2억</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-4 gap-4">
          <Kpi label="이번 달 매출" big="2.4" unit="억" sub="▼ 12% 전월 대비" subTone="rose" />
          <Kpi label="진행중 딜 합계" big="8.2" unit="억" sub="18건" subTone="slate" />
          <Kpi label="평균 단가" big="1.13" unit="억" sub="▲ 8% 전월 대비" subTone="emerald" />
          <Kpi label="전환율 (제안→계약)" big="7" unit="%" sub="▼ 4%p 전월 대비" subTone="rose" bigTone="rose" />
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900">매출 추이 (월별)</h3>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-indigo-500 rounded-sm inline-block" />
                실제 매출
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-indigo-200 rounded-sm inline-block" />
                예측
              </span>
            </div>
          </div>
          <div className="flex items-end justify-between h-48 gap-3 px-2">
            {monthBars.map((b) => (
              <div key={b.label} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={`w-full rounded-t ${
                    b.forecast
                      ? "bg-indigo-200 border border-indigo-300 border-dashed"
                      : "bg-indigo-500"
                  }`}
                  style={{ height: `${b.height}%` }}
                />
                <div className="text-xs text-slate-500">{b.label}</div>
                <div
                  className={`text-[11px] font-medium ${
                    b.current ? "text-rose-700" : b.forecast ? "text-slate-500" : "text-slate-700"
                  }`}
                >
                  {b.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-3 gap-4">
          <div className="col-span-2 bg-white border border-slate-200 rounded-xl">
            <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">진행중 딜 (마감 임박순)</h3>
              <Link href="/deals" className="text-xs text-indigo-600 hover:underline">
                전체 →
              </Link>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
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
                    <td className="px-4 py-2 text-right">{u.amount}</td>
                    <td
                      className={`px-4 py-2 ${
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

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">산업별 매출 분포</h3>
            <ul className="space-y-3 text-sm">
              {industries.map((i) => (
                <li key={i.label}>
                  <div className="flex justify-between mb-1">
                    <span>{i.label}</span>
                    <span className="font-medium">{i.pct}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${i.color}`} style={{ width: `${i.pct}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
            매출 회복 권장 액션
            <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-medium">
              AI
            </span>
          </h3>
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
                  노을북스(D-22) · 한진샐러드(D-31) · 제로카페(D-45) · 갱신 성공 시 약 2.5억 예상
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
    <div className="bg-white border border-slate-200 rounded-lg p-4">
      <div className="text-xs text-slate-500">{label}</div>
      <div className={`mt-1 text-2xl font-bold ${bigCls}`}>
        {big}
        <span className="text-base text-slate-500">{unit}</span>
      </div>
      <div className={`mt-1 text-xs ${subCls}`}>{sub}</div>
    </div>
  );
}
