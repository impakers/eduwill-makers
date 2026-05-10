"use client";

import Link from "next/link";
import { useState } from "react";
import Modal from "@/components/Modal";
import NewCompanyModal from "@/components/NewCompanyModal";
import PipelineStrip from "@/components/PipelineStrip";
import WeeklyReportPreview from "@/components/WeeklyReportPreview";

export default function DashboardPage() {
  const [openNew, setOpenNew] = useState(false);
  const [openSummary, setOpenSummary] = useState(false);
  const [openApply, setOpenApply] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">대시보드</h1>
          <p className="text-xs text-slate-500">'오늘 무엇을 할까'에 대한 답을 한 화면에서 확인합니다.</p>
        </div>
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

      <div className="p-8 space-y-6">
        <section className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">좋은 아침입니다, 영업님</h2>
            <p className="text-sm text-slate-600 mt-1">
              오늘 처리할 액션이 <span className="font-bold text-indigo-700">12건</span> 있습니다. 즉시 처리 권장 3건부터 확인해주세요.
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <div>2026년 5월 11일 (월)</div>
            <div className="mt-0.5">마지막 업데이트: 방금 전</div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-rose-50 to-amber-50 border border-rose-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-rose-900 flex items-center gap-2">
              즉시 처리 권장
              <span className="bg-rose-600 text-white text-[10px] px-2 py-0.5 rounded-full">3건</span>
            </h3>
            <Link href="/actions" className="text-xs text-rose-700 hover:underline font-medium">
              전체 액션 보기 →
            </Link>
          </div>

          <div className="space-y-2">
            {[
              {
                color: "bg-rose-500",
                border: "border-rose-200",
                title: "(주)한빛소프트 — 후속 통화",
                desc: "제안서 발송 후 14일 무응답 상태입니다. 위험 단계 진입 전 마지막 시점입니다.",
                href: "/companies/c1",
              },
              {
                color: "bg-amber-500",
                border: "border-amber-200",
                title: "멋쟁이사자처럼 — 견적 컨펌 메일",
                desc: "오늘 마감입니다. 컨펌 받지 못하면 다음 주로 미뤄집니다.",
                href: "/companies/c3",
              },
              {
                color: "bg-amber-500",
                border: "border-amber-200",
                title: "쿠팡브랜드솔루션 — 4/30 중간 보고 자료",
                desc: "진행중 딜의 중간 보고 마감이 임박했습니다. 자료 송부가 필요합니다.",
                href: "/companies/c2",
              },
            ].map((card, i) => (
              <div
                key={i}
                className={`bg-white border ${card.border} rounded-lg p-3 flex items-center gap-3`}
              >
                <div className={`w-2 h-12 ${card.color} rounded-full`}></div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-slate-900">{card.title}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{card.desc}</div>
                </div>
                <button
                  className="px-3 py-1.5 text-xs bg-indigo-600 text-white rounded-md whitespace-nowrap"
                  onClick={() => setOpenApply(true)}
                >
                  활동에 추가
                </button>
                <Link href={card.href} className="text-xs text-slate-500 hover:text-slate-800">
                  상세 →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                매출 인사이트
                <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-medium">
                  AI
                </span>
              </h3>
              <Link href="/revenue" className="text-xs text-indigo-600 hover:underline font-medium">
                상세 분석 →
              </Link>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 mb-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                이번 달 매출 추세가 전월 대비{" "}
                <span className="font-bold text-rose-700">12% 둔화</span>되고 있습니다. 신규 리드 유입은{" "}
                <span className="font-bold text-emerald-700">+25%</span>로 양호하지만,{" "}
                <span className="font-bold">제안 → 계약 전환율이 11% → 7%</span>로 떨어졌습니다. 제안 단계에서의{" "}
                <span className="font-bold">후속 활동 강화</span>를 권장드립니다.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="border border-slate-100 rounded-md p-2">
                <div className="text-xs text-slate-500">이번 달</div>
                <div className="text-lg font-bold text-slate-900">2.4억</div>
                <div className="text-[11px] text-rose-600">▼ 12%</div>
              </div>
              <div className="border border-slate-100 rounded-md p-2">
                <div className="text-xs text-slate-500">신규 리드</div>
                <div className="text-lg font-bold text-slate-900">12</div>
                <div className="text-[11px] text-emerald-600">▲ 25%</div>
              </div>
              <div className="border border-slate-100 rounded-md p-2">
                <div className="text-xs text-slate-500">전환율</div>
                <div className="text-lg font-bold text-rose-700">7%</div>
                <div className="text-[11px] text-rose-600">▼ 4%p</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                액션 패턴 개선 추천
                <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-medium">
                  AI
                </span>
              </h3>
              <Link
                href="/actions#patterns"
                className="text-xs text-indigo-600 hover:underline font-medium"
              >
                상세 →
              </Link>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 mb-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                지난 4주간 '미팅 후 후속 조치'가 평균{" "}
                <span className="font-bold text-rose-700">3.2일</span>이 걸렸습니다. 업계 권장은{" "}
                <span className="font-bold">24시간 이내</span>입니다. 후속 자동 알림 또는 미팅 직후 5분 룰 도입을 검토해주세요.
              </p>
            </div>

            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5">●</span>
                <div>
                  <div className="font-medium text-slate-800">미팅 후 24시간 내 활동 비율</div>
                  <div className="text-slate-500">현재 30% · 목표 80%</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">●</span>
                <div>
                  <div className="font-medium text-slate-800">제안서 발송 후 7일 내 후속 통화 비율</div>
                  <div className="text-slate-500">현재 45% · 목표 90%</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 mt-0.5">●</span>
                <div>
                  <div className="font-medium text-slate-800">'다음 액션' 미입력 활동 수</div>
                  <div className="text-slate-500">최근 30일 22건 (전체의 18%)</div>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="grid grid-cols-3 gap-4">
          <div className="col-span-1 bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              핵심 지표
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span className="text-slate-600">총 고객 기업</span>
                <span className="font-bold text-slate-900">84</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-600">이번 달 신규 리드</span>
                <span className="font-bold text-slate-900">
                  12 <span className="text-xs text-emerald-600">+3</span>
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-600">진행중 딜</span>
                <span className="font-bold text-slate-900">
                  18 <span className="text-xs text-slate-500">/ 2.4억</span>
                </span>
              </li>
              <li className="flex justify-between border-t border-slate-100 pt-2">
                <span className="text-rose-700 font-medium">위험 기업</span>
                <span className="font-bold text-rose-700">5</span>
              </li>
            </ul>
          </div>

          <div className="col-span-2 bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                영업 파이프라인
              </h3>
              <Link href="/companies" className="text-xs text-indigo-600 hover:underline">
                전체 →
              </Link>
            </div>
            <PipelineStrip />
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
