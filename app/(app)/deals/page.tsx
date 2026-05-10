"use client";

import Link from "next/link";
import { useState } from "react";
import Modal from "@/components/Modal";

type Card = { name: string; company: string; amount: string; signal: string; signalTone: "rose" | "amber" | "emerald" | "slate" };

const proposalCards: Card[] = [
  { name: "2026-04 SNS 광고 3개월", company: "(주)한빛소프트", amount: "1.2억", signal: "14일 무응답", signalTone: "rose" },
  { name: "SNS 광고 패키지", company: "멋쟁이사자처럼", amount: "0.8억", signal: "D-1", signalTone: "amber" },
  { name: "교육 콘텐츠 패키지", company: "해리포터에듀", amount: "0.8억", signal: "21일 정체", signalTone: "rose" },
];

const negotiationCards: Card[] = [
  { name: "콘텐츠 마케팅 6개월", company: "제로카페", amount: "0.6억", signal: "양호", signalTone: "emerald" },
  { name: "퍼포먼스 광고", company: "텀블벅스튜디오", amount: "1.1억", signal: "보통", signalTone: "amber" },
];

const activeCards: Card[] = [
  { name: "통합 캠페인", company: "쿠팡브랜드솔루션", amount: "4.5억", signal: "중간보고 D-3", signalTone: "amber" },
  { name: "3개월 SNS 운영", company: "디팩토리", amount: "1.8억", signal: "정상 진행", signalTone: "emerald" },
];

const doneCards: Card[] = [
  { name: "출판 마케팅", company: "노을북스", amount: "1.2억", signal: "갱신 D-22", signalTone: "amber" },
];

export default function DealsPage() {
  const [openNew, setOpenNew] = useState(false);
  const [openCard, setOpenCard] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">딜</h1>
          <p className="text-xs text-slate-500">진행중·완료·실패 딜을 한눈에 확인합니다. 단계 변경은 카드를 클릭하세요.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 rounded-md text-xs p-0.5">
            <button className="px-3 py-1 bg-white shadow-sm rounded">보드</button>
            <button
              onClick={() => alert("테이블 보기 (샘플)")}
              className="px-3 py-1 text-slate-500"
            >
              테이블
            </button>
          </div>
          <button
            onClick={() => setOpenNew(true)}
            className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            + 새 딜
          </button>
        </div>
      </header>

      <div className="p-8">
        <div className="grid grid-cols-4 gap-4">
          <Column title="제안중" count={9} sum="7.2억" tone="amber" cards={proposalCards} extra="… 외 6건" onCardClick={() => setOpenCard(true)} />
          <Column title="협상중" count={4} sum="2.1억" tone="cyan" cards={negotiationCards} extra="… 외 2건" onCardClick={() => setOpenCard(true)} />
          <Column title="진행중" count={18} sum="8.2억" tone="blue" cards={activeCards} extra="… 외 16건" onCardClick={() => setOpenCard(true)} />
          <Column title="완료" count={12} sum="14.5억" tone="slate" cards={doneCards} extra="… 외 11건" onCardClick={() => setOpenCard(true)} />
        </div>
      </div>

      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="+ 새 딜 추가"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50">취소</button>
            <button
              onClick={() => {
                setOpenNew(false);
                alert("딜 추가 (샘플)");
              }}
              className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              저장
            </button>
          </>
        }
      >
        <div className="space-y-3 text-sm">
          <div>
            <label className="block text-xs text-slate-600 mb-1">고객 기업</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option>(주)한빛소프트</option>
              <option>쿠팡브랜드솔루션</option>
              <option>멋쟁이사자처럼</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">프로젝트명</label>
            <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-600 mb-1">종류</label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
                <option>SNS 광고</option>
                <option>콘텐츠 패키지</option>
                <option>퍼포먼스</option>
                <option>통합 캠페인</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">금액 (원)</label>
              <input type="number" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-600 mb-1">시작일</label>
              <input type="date" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">종료일</label>
              <input type="date" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        open={openCard}
        onClose={() => setOpenCard(false)}
        title="딜 상세"
        width={520}
        footer={
          <>
            <button onClick={() => setOpenCard(false)} className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50">닫기</button>
            <Link href="/companies/c1" className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
              기업 상세 →
            </Link>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <div className="text-base font-bold text-slate-900">2026-04 SNS 광고 3개월</div>
            <div className="text-sm text-slate-500">
              <Link href="/companies/c1" className="hover:underline">(주)한빛소프트</Link> · SNS 광고
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div><div className="text-xs text-slate-500">금액</div><div className="font-medium">1.2억원</div></div>
            <div><div className="text-xs text-slate-500">시작</div><div className="font-medium">2026-04-15</div></div>
            <div><div className="text-xs text-slate-500">종료</div><div className="font-medium">2026-07-15</div></div>
          </div>
          <div>
            <div className="text-xs text-slate-500 mb-1">상태 변경</div>
            <select className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md">
              <option>제안중</option>
              <option>협상중</option>
              <option>진행중</option>
              <option>완료</option>
              <option>실패</option>
            </select>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded p-3 text-xs text-slate-700">
            <span className="font-semibold text-amber-900">AI 분석</span>
            <span className="text-slate-500"> · </span>
            제안 후 14일 무응답으로 '위험 신호' 상태입니다. 4/29까지 후속 통화를 권장드립니다.
          </div>
        </div>
      </Modal>
    </>
  );
}

function Column({
  title,
  count,
  sum,
  tone,
  cards,
  extra,
  onCardClick,
}: {
  title: string;
  count: number;
  sum: string;
  tone: "amber" | "cyan" | "blue" | "slate";
  cards: Card[];
  extra: string;
  onCardClick: () => void;
}) {
  const cls = {
    amber: { bg: "bg-amber-50 border-amber-200", title: "text-amber-900", sub: "text-amber-700" },
    cyan: { bg: "bg-cyan-50 border-cyan-200", title: "text-cyan-900", sub: "text-cyan-700" },
    blue: { bg: "bg-blue-50 border-blue-200", title: "text-blue-900", sub: "text-blue-700" },
    slate: { bg: "bg-slate-100 border-slate-300", title: "text-slate-700", sub: "text-slate-600" },
  }[tone];
  return (
    <div className={`${cls.bg} border rounded-lg p-3`}>
      <div className="flex justify-between items-center mb-3">
        <div className={`font-semibold text-sm ${cls.title}`}>{title}</div>
        <span className={`text-xs ${cls.sub}`}>{count} · {sum}</span>
      </div>
      <div className="space-y-2">
        {cards.map((c) => (
          <button
            key={c.name}
            onClick={onCardClick}
            className="w-full text-left bg-white border border-slate-200 rounded p-3 hover:shadow-md cursor-pointer"
          >
            <div className="font-medium text-sm text-slate-900">{c.name}</div>
            <div className="text-xs text-slate-500 mt-0.5">{c.company}</div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm font-bold text-slate-800">{c.amount}</span>
              <span
                className={`text-[10px] font-medium ${
                  c.signalTone === "rose"
                    ? "text-rose-600"
                    : c.signalTone === "amber"
                      ? "text-amber-600"
                      : c.signalTone === "emerald"
                        ? "text-emerald-600"
                        : "text-slate-600"
                }`}
              >
                {c.signal}
              </span>
            </div>
          </button>
        ))}
        <div className="text-center text-xs text-slate-500 pt-2">{extra}</div>
      </div>
    </div>
  );
}
