"use client";

import Link from "next/link";
import { useState } from "react";

export default function ReportsPage() {
  const [slackOn, setSlackOn] = useState(true);
  const [emailOn, setEmailOn] = useState(false);
  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">주간 리포트</h1>
          <p className="text-xs text-slate-500">매주 월요일 9시, 슬랙·메일에 자동으로 발송.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>2026-04-21 ~ 04-27</option>
            <option>2026-04-14 ~ 04-20</option>
            <option>2026-04-07 ~ 04-13</option>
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
            📋 복사
          </button>
        </div>
      </header>

      <div className="p-8 grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">📊 주간 영업 요약</h2>
              <span className="text-xs text-slate-500">2026-04-21 ~ 04-27</span>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">파이프라인</h3>
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  <PipelineCell bg="bg-indigo-50" num="text-indigo-800" lbl="text-indigo-700" value={24} label="리드" />
                  <PipelineCell bg="bg-cyan-50" num="text-cyan-800" lbl="text-cyan-700" value={14} delta={2} label="미팅" />
                  <PipelineCell bg="bg-amber-50" num="text-amber-800" lbl="text-amber-700" value={9} delta={1} label="제안" />
                  <PipelineCell bg="bg-emerald-50" num="text-emerald-800" lbl="text-emerald-700" value={4} label="계약" />
                  <PipelineCell bg="bg-blue-50" num="text-blue-800" lbl="text-blue-700" value={18} label="진행" />
                  <PipelineCell bg="bg-slate-100" num="text-slate-700" lbl="text-slate-600" value={12} delta={1} label="완료" />
                  <PipelineCell bg="bg-rose-50" num="text-rose-800" lbl="text-rose-700" value={3} label="실패" />
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">핵심 지표</h3>
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <Metric label="신규 리드" value="5개" />
                  <Metric label="전환 (리드→미팅)" value="2개" />
                  <Metric label="진행중 딜 합계" value={<>2.4억 <span className="text-emerald-600 text-xs">+0.6억</span></>} />
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">주요 변화</h3>
                <ul className="text-sm text-slate-700 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">●</span>
                    <div>
                      <span className="font-medium">신규 계약:</span> 쿠팡브랜드솔루션 4.5억 (3개월 통합 캠페인)
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-600 mt-0.5">●</span>
                    <div>
                      <span className="font-medium">위험 추가:</span> (주)한빛소프트 (14일 무응답으로 위험 등급 진입)
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-600 mt-0.5">●</span>
                    <div>
                      <span className="font-medium">단계 변경:</span> 멋쟁이사자처럼 미팅 → 제안
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">다음 주 우선 액션</h3>
                <ul className="text-sm text-slate-700 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-600 mt-0.5">▸</span>
                    위험 기업 5곳 우선 접촉 (한빛 / 해리포터에듀 외 3곳)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-600 mt-0.5">▸</span>
                    마감 임박 딜 3건 점검 (쿠팡 중간보고 / 멋사 컨펌 / 한빛 후속)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-0.5">▸</span>
                    4월 신규 리드 5곳 첫 미팅 제안
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 rounded-xl p-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              🧠 AI 주간 분석
              <span className="text-[10px] bg-indigo-600 text-white px-1.5 py-0.5 rounded font-medium">AI</span>
            </h3>
            <div className="text-sm text-slate-700 leading-relaxed space-y-2">
              <p>
                이번 주 신규 리드 유입(<span className="font-bold text-emerald-700">+25%</span>)은 좋지만 매출 추세는{" "}
                <span className="font-bold text-rose-700">12% 둔화</span>됐어. 핵심 원인은{" "}
                <span className="font-bold">제안 단계의 후속 활동 부족</span>.
              </p>
              <p>
                제안 → 계약 전환율이 11% → 7%로 떨어진 건 '제안 후 7일 내 후속 활동'이 45%에 그치기 때문. 이번 주에 제안 단계 9개 기업에 후속 활동을 일괄 수행하면{" "}
                <span className="font-bold text-emerald-700">1.5~2억 매출 회복</span> 예상.
              </p>
              <p>
                가장 빨리 시도할 만한 개선:{" "}
                <Link href="/actions#patterns" className="text-indigo-700 hover:underline font-medium">
                  '미팅 후 5분 룰'
                </Link>{" "}
                도입.
              </p>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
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
              {["2026-04-21", "2026-04-14", "2026-04-07", "2026-03-31"].map((d) => (
                <li key={d} className="flex justify-between">
                  <span className="text-slate-700">{d}</span>
                  <span className="text-emerald-600 text-xs">발송 완료</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}

function PipelineCell({
  bg,
  num,
  lbl,
  value,
  delta,
  label,
}: {
  bg: string;
  num: string;
  lbl: string;
  value: number;
  delta?: number;
  label: string;
}) {
  return (
    <div className={`${bg} rounded p-1.5`}>
      <div className={`font-bold ${num}`}>
        {value}
        {delta && <span className="text-emerald-600 text-[10px] ml-1">+{delta}</span>}
      </div>
      <div className={lbl}>{label}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="border border-slate-100 rounded p-3">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="font-bold text-slate-900">{value}</div>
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
