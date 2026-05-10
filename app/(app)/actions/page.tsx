"use client";

import Link from "next/link";
import { useState } from "react";
import Modal from "@/components/Modal";

export default function ActionsPage() {
  const [openApply, setOpenApply] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">Next Action</h1>
          <p className="text-xs text-slate-500">
            AI가 모든 기업·딜·활동 데이터를 분석해 '지금 무엇을 해야 하는지'를 추천.
          </p>
        </div>
        <button
          onClick={() => alert("AI 재분석 중... (샘플 화면)")}
          className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          🔄 AI 재분석
        </button>
      </header>

      <div className="p-8 space-y-6">
        <section className="grid grid-cols-4 gap-4">
          <SummaryCard tone="rose" label="즉시 처리" num={3} sub="오늘~내일 마감" />
          <SummaryCard tone="amber" label="이번 주" num={7} sub="이번 주 안에 처리" />
          <SummaryCard tone="slate" label="언젠가" num={12} sub="우선순위 낮음" />
          <SummaryCard tone="emerald" label="이번 달 처리" num={42} sub="완료된 액션" />
        </section>

        <section className="bg-white border border-slate-200 rounded-xl">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              ⚡ 즉시 처리 권장
              <span className="bg-rose-600 text-white text-[10px] px-2 py-0.5 rounded-full">3건</span>
            </h2>
            <span className="text-xs text-slate-500">AI 신뢰도: 높음</span>
          </div>
          <div className="divide-y divide-slate-100">
            <ImmediateRow
              color="bg-rose-500"
              company="(주)한빛소프트"
              companyHref="/companies/c1"
              contact="박지영 마케팅팀장"
              statusLabel="위험"
              statusClass="stage-risk"
              actionTitle="후속 통화 (4/29 안에)"
              desc="제안서 발송 후 14일 무응답. 이대로 두면 30일 무응답으로 자연 실종될 가능성 높음."
              evidence="activity #142 (2026-04-15 제안서 발송), 이후 활동 없음 · 동종 기업 평균 응답 7~10일"
              onApply={() => setOpenApply(true)}
              onEdit={() => setOpenEdit(true)}
            />
            <ImmediateRow
              color="bg-amber-500"
              company="멋쟁이사자처럼"
              companyHref="/companies/c3"
              contact="이수영 그로스 매니저"
              statusLabel="제안"
              statusClass="stage-proposal"
              actionTitle="견적 컨펌 메일 (오늘 마감)"
              desc="6일 전 제안 단계 진입 후 후속 활동 없음. 컨펌 받지 못하면 다음 주로 미뤄짐."
              evidence="activity #138 (2026-04-21 제안 단계 변경), 약속된 컨펌 시점 도래"
              onApply={() => setOpenApply(true)}
              onEdit={() => setOpenEdit(true)}
            />
            <ImmediateRow
              color="bg-amber-500"
              company="쿠팡브랜드솔루션"
              companyHref="/companies/c2"
              contact="김민수 디지털팀장"
              statusLabel="진행중"
              statusClass="stage-active"
              actionTitle="중간 보고 자료 송부 (4/30)"
              desc="3개월 SNS 광고 진행중. 계약상 4/30 중간 보고 마감. 자료 미리 준비 필요."
              evidence="deal #18 계약 조건 '월별 중간 보고' · 마감 3일 전"
              onApply={() => setOpenApply(true)}
              onEdit={() => setOpenEdit(true)}
            />
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl">
          <div className="px-5 py-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-900">📅 이번 주 권장 액션 (7건)</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {[
              ["텀블벅스튜디오", "정한솔", "미팅 후 회의록 송부 — 2일째 미발송"],
              ["한진샐러드", "장유진", "신규 리드 — 첫 미팅 일정 제안 (어제 등록)"],
              ["제로카페", "윤소희", "계약서 송부 — 5일째 대기"],
              ["노을북스", "최지훈", "추가 패키지 제안 — 이전 계약 종료 임박"],
            ].map(([co, ct, desc]) => (
              <div key={co} className="px-5 py-3 text-sm flex items-center justify-between">
                <div>
                  <span className="font-medium text-slate-900">{co}</span>
                  <span className="text-slate-500 text-xs ml-2">/ {ct}</span>
                  <div className="text-xs text-slate-600 mt-0.5">{desc}</div>
                </div>
                <button
                  onClick={() => setOpenApply(true)}
                  className="px-2.5 py-1 text-xs border border-slate-300 rounded"
                >
                  처리
                </button>
              </div>
            ))}
            <div className="px-5 py-3 text-sm text-slate-500 text-center">… 외 3건</div>
          </div>
        </section>

        <section id="patterns" className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              🔍 AI 액션 패턴 분석
              <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-medium">
                AI
              </span>
            </h2>
            <span className="text-xs text-slate-500">최근 4주 데이터 기준</span>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-lg p-4 mb-4">
            <p className="text-sm text-slate-700 leading-relaxed">
              지난 4주간 '미팅 후 후속 조치'가 평균{" "}
              <span className="font-bold text-rose-700">3.2일</span>이 걸렸어. 업계 권장은{" "}
              <span className="font-bold">24시간 이내</span>.<br />
              제안 → 계약 전환율도 <span className="font-bold text-rose-700">11% → 7%</span>로 떨어졌는데, 이 둘은 강한 상관관계를 보임. <span className="font-bold">'미팅 직후 5분 룰'</span> 도입을 권장.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Metric label="미팅→후속 평균" value="3.2일" tone="rose" pct={30} target="목표: 1일 이내" />
            <Metric label="제안 후 7일 내 후속 비율" value="45%" tone="amber" pct={45} target="목표: 90%" />
            <Metric label="'다음 액션' 입력률" value="82%" tone="amber" pct={82} target="목표: 95%" />
          </div>

          <hr className="my-4 border-slate-100" />

          <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
            개선 제안
          </h3>
          <ul className="space-y-3 text-sm">
            <Suggestion title="미팅 후 5분 내 '다음 액션' 강제 입력 룰 도입" desc="미팅 종료 알림과 함께 '다음 액션 입력해줘' 팝업 띄우기. 가장 큰 개선 효과 예상." />
            <Suggestion title="제안 단계 진입 시 '7일 후 자동 알림' 등록" desc="제안 단계로 변경되는 순간, 7일 뒤 '후속 통화' 액션을 자동으로 일정에 넣기." />
            <Suggestion title="'다음 액션' 미입력 활동에 매주 한 번 알림" desc="금요일 오후, 한 주 동안 '다음 액션'이 비어있는 활동 목록을 슬랙으로 발송." />
          </ul>
        </section>
      </div>

      <Modal
        open={openApply}
        onClose={() => setOpenApply(false)}
        title="✅ 활동에 추가됨"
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
        <p className="text-sm text-slate-600">activities 테이블에 '다음 액션'으로 등록됐어.</p>
      </Modal>

      <Modal
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        title="AI 추천 수정"
        footer={
          <>
            <button
              onClick={() => setOpenEdit(false)}
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
            >
              취소
            </button>
            <button
              onClick={() => {
                setOpenEdit(false);
                setOpenApply(true);
              }}
              className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              수정 적용
            </button>
          </>
        }
      >
        <div className="space-y-3 text-sm">
          <div>
            <label className="block text-xs text-slate-600 mb-1">액션 종류</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option>통화</option>
              <option>메일</option>
              <option>미팅</option>
              <option>제안서</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">내용</label>
            <textarea
              rows={3}
              defaultValue="후속 통화 — 제안서 검토 의견 확인 및 다음 단계 합의"
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">마감 일시</label>
            <input
              type="datetime-local"
              defaultValue="2026-04-29T10:00"
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
        </div>
      </Modal>
      <Link href="#" className="hidden" />
    </>
  );
}

function SummaryCard({
  tone,
  label,
  num,
  sub,
}: {
  tone: "rose" | "amber" | "slate" | "emerald";
  label: string;
  num: number;
  sub: string;
}) {
  const cls = {
    rose: { bg: "bg-rose-50 border-rose-200", title: "text-rose-700", num: "text-rose-700", sub: "text-rose-600" },
    amber: { bg: "bg-amber-50 border-amber-200", title: "text-amber-800", num: "text-amber-700", sub: "text-amber-700" },
    slate: { bg: "bg-slate-100 border-slate-200", title: "text-slate-700", num: "text-slate-700", sub: "text-slate-600" },
    emerald: { bg: "bg-emerald-50 border-emerald-200", title: "text-emerald-700", num: "text-emerald-700", sub: "text-emerald-700" },
  }[tone];
  return (
    <div className={`${cls.bg} border rounded-lg p-4`}>
      <div className={`text-xs font-medium ${cls.title}`}>{label}</div>
      <div className={`mt-1 text-2xl font-bold ${cls.num}`}>{num}</div>
      <div className={`mt-1 text-xs ${cls.sub}`}>{sub}</div>
    </div>
  );
}

function ImmediateRow({
  color,
  company,
  companyHref,
  contact,
  statusLabel,
  statusClass,
  actionTitle,
  desc,
  evidence,
  onApply,
  onEdit,
}: {
  color: string;
  company: string;
  companyHref: string;
  contact: string;
  statusLabel: string;
  statusClass: string;
  actionTitle: string;
  desc: string;
  evidence: string;
  onApply: () => void;
  onEdit: () => void;
}) {
  return (
    <div className="p-4 flex items-start gap-4">
      <div className={`w-2 h-12 ${color} rounded-full mt-1`}></div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <Link href={companyHref} className="font-semibold text-slate-900 hover:underline">
            {company}
          </Link>
          <span className="text-xs text-slate-500">/ {contact}</span>
          <span className={`stage-pill ${statusClass}`}>{statusLabel}</span>
        </div>
        <div className="mt-1 text-sm text-slate-700 font-medium">{actionTitle}</div>
        <div className="mt-1 text-xs text-slate-600">{desc}</div>
        <div className="mt-2 text-[11px] text-slate-500">근거: {evidence}</div>
      </div>
      <div className="flex flex-col gap-1">
        <button
          onClick={onApply}
          className="px-3 py-1.5 text-xs bg-indigo-600 text-white rounded-md whitespace-nowrap"
        >
          활동에 추가
        </button>
        <button
          onClick={onEdit}
          className="px-3 py-1.5 text-xs border border-slate-300 rounded-md whitespace-nowrap"
        >
          수정
        </button>
        <button className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-700">무시</button>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  tone,
  pct,
  target,
}: {
  label: string;
  value: string;
  tone: "rose" | "amber" | "emerald";
  pct: number;
  target: string;
}) {
  const bar = { rose: "bg-rose-500", amber: "bg-amber-500", emerald: "bg-emerald-500" }[tone];
  const text = { rose: "text-rose-600", amber: "text-amber-600", emerald: "text-emerald-600" }[tone];
  return (
    <div className="border border-slate-200 rounded-lg p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-600">{label}</span>
        <span className={`${text} font-bold`}>{value}</span>
      </div>
      <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full ${bar}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-1 text-[11px] text-slate-500">{target}</div>
    </div>
  );
}

function Suggestion({ title, desc }: { title: string; desc: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="text-emerald-500 mt-0.5">✓</span>
      <div>
        <div className="font-medium text-slate-900">{title}</div>
        <div className="text-xs text-slate-600 mt-0.5">{desc}</div>
        <button
          onClick={() => alert("적용 예정 액션으로 추가됨 (샘플 화면)")}
          className="mt-1 text-xs text-indigo-600 hover:underline"
        >
          → 이 개선 적용하기
        </button>
      </div>
    </li>
  );
}
