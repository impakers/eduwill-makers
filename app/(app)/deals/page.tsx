"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Modal from "@/components/Modal";

type Stage = "proposal" | "negotiation" | "active" | "done";
type Tone = "rose" | "amber" | "emerald" | "slate";

type Deal = {
  id: string;
  stage: Stage;
  name: string;
  company: string;
  kind: string;
  amount: number;
  amountLabel: string;
  signal: string;
  signalTone: Tone;
  start: string;
  end: string;
};

const STAGES: { key: Stage; title: string; tone: "amber" | "cyan" | "blue" | "slate" }[] = [
  { key: "proposal", title: "제안중", tone: "amber" },
  { key: "negotiation", title: "협상중", tone: "cyan" },
  { key: "active", title: "진행중", tone: "blue" },
  { key: "done", title: "완료", tone: "slate" },
];

const INITIAL_DEALS: Deal[] = [
  // 제안중 (9)
  { id: "d-p1", stage: "proposal", name: "2026-04 SNS 광고 3개월", company: "(주)다온소프트", kind: "SNS 광고", amount: 120_000_000, amountLabel: "1.2억", signal: "14일 무응답", signalTone: "rose", start: "2026-04-15", end: "2026-07-15" },
  { id: "d-p2", stage: "proposal", name: "SNS 광고 패키지", company: "청솔스쿨", kind: "SNS 광고", amount: 80_000_000, amountLabel: "0.8억", signal: "D-1", signalTone: "amber", start: "2026-05-20", end: "2026-08-20" },
  { id: "d-p3", stage: "proposal", name: "교육 콘텐츠 패키지", company: "위저드에듀", kind: "콘텐츠 패키지", amount: 80_000_000, amountLabel: "0.8억", signal: "21일 정체", signalTone: "rose", start: "2026-06-01", end: "2026-09-01" },
  { id: "d-p4", stage: "proposal", name: "브랜드 리뉴얼 캠페인", company: "청록마켓", kind: "통합 캠페인", amount: 95_000_000, amountLabel: "0.95억", signal: "검토중", signalTone: "amber", start: "2026-05-25", end: "2026-08-25" },
  { id: "d-p5", stage: "proposal", name: "유튜브 시리즈 제작", company: "꿀단지상회", kind: "콘텐츠 패키지", amount: 65_000_000, amountLabel: "0.65억", signal: "5일 무응답", signalTone: "amber", start: "2026-06-10", end: "2026-09-10" },
  { id: "d-p6", stage: "proposal", name: "퍼포먼스 마케팅 단기", company: "풀잎랩스", kind: "퍼포먼스", amount: 55_000_000, amountLabel: "0.55억", signal: "양호", signalTone: "emerald", start: "2026-05-30", end: "2026-07-30" },
  { id: "d-p7", stage: "proposal", name: "인플루언서 협업 시즌", company: "코랄블루", kind: "SNS 광고", amount: 110_000_000, amountLabel: "1.1억", signal: "재제안 필요", signalTone: "rose", start: "2026-06-15", end: "2026-09-15" },
  { id: "d-p8", stage: "proposal", name: "오프닝 이벤트 패키지", company: "책갈피커피", kind: "통합 캠페인", amount: 45_000_000, amountLabel: "0.45억", signal: "D-3", signalTone: "amber", start: "2026-06-05", end: "2026-07-15" },
  { id: "d-p9", stage: "proposal", name: "교육 플랫폼 광고", company: "가르침스튜디오", kind: "퍼포먼스", amount: 50_000_000, amountLabel: "0.5억", signal: "양호", signalTone: "emerald", start: "2026-06-20", end: "2026-09-20" },

  // 협상중 (4)
  { id: "d-n1", stage: "negotiation", name: "콘텐츠 마케팅 6개월", company: "그루카페", kind: "콘텐츠 패키지", amount: 60_000_000, amountLabel: "0.6억", signal: "양호", signalTone: "emerald", start: "2026-06-01", end: "2026-11-30" },
  { id: "d-n2", stage: "negotiation", name: "퍼포먼스 광고", company: "별빛스튜디오", kind: "퍼포먼스", amount: 110_000_000, amountLabel: "1.1억", signal: "보통", signalTone: "amber", start: "2026-06-10", end: "2026-09-10" },
  { id: "d-n3", stage: "negotiation", name: "리브랜딩 통합 캠페인", company: "들판상사", kind: "통합 캠페인", amount: 30_000_000, amountLabel: "0.3억", signal: "양호", signalTone: "emerald", start: "2026-07-01", end: "2026-09-30" },
  { id: "d-n4", stage: "negotiation", name: "신제품 런칭 SNS", company: "산호뷰티", kind: "SNS 광고", amount: 10_000_000, amountLabel: "0.1억", signal: "조율중", signalTone: "amber", start: "2026-07-05", end: "2026-08-05" },

  // 진행중 (18)
  { id: "d-a1", stage: "active", name: "통합 캠페인", company: "블루마켓브랜드", kind: "통합 캠페인", amount: 450_000_000, amountLabel: "4.5억", signal: "중간보고 D-3", signalTone: "amber", start: "2026-03-01", end: "2026-08-31" },
  { id: "d-a2", stage: "active", name: "3개월 SNS 운영", company: "큐브팩토리", kind: "SNS 광고", amount: 180_000_000, amountLabel: "1.8억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-01", end: "2026-06-30" },
  { id: "d-a3", stage: "active", name: "퍼포먼스 광고 운영", company: "타이거인사이트", kind: "퍼포먼스", amount: 70_000_000, amountLabel: "0.7억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-10", end: "2026-07-10" },
  { id: "d-a4", stage: "active", name: "콘텐츠 시리즈 운영", company: "키즈브릿지", kind: "콘텐츠 패키지", amount: 50_000_000, amountLabel: "0.5억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-15", end: "2026-07-15" },
  { id: "d-a5", stage: "active", name: "교육 캠페인 통합", company: "에듀파트너스", kind: "통합 캠페인", amount: 60_000_000, amountLabel: "0.6억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-20", end: "2026-07-20" },
  { id: "d-a6", stage: "active", name: "이커머스 광고 운영", company: "새벽장터솔루션", kind: "퍼포먼스", amount: 40_000_000, amountLabel: "0.4억", signal: "주의", signalTone: "amber", start: "2026-04-25", end: "2026-06-25" },
  { id: "d-a7", stage: "active", name: "신학기 SNS 캠페인", company: "스마트북스", kind: "SNS 광고", amount: 30_000_000, amountLabel: "0.3억", signal: "정상 진행", signalTone: "emerald", start: "2026-03-15", end: "2026-05-31" },
  { id: "d-a8", stage: "active", name: "여름 시즌 콘텐츠", company: "썸머라이프", kind: "콘텐츠 패키지", amount: 25_000_000, amountLabel: "0.25억", signal: "정상 진행", signalTone: "emerald", start: "2026-05-01", end: "2026-07-31" },
  { id: "d-a9", stage: "active", name: "분기 통합 캠페인", company: "비비드미디어", kind: "통합 캠페인", amount: 90_000_000, amountLabel: "0.9억", signal: "보고 D-5", signalTone: "amber", start: "2026-03-20", end: "2026-06-20" },
  { id: "d-a10", stage: "active", name: "유튜브 운영 분기", company: "라이트하우스", kind: "콘텐츠 패키지", amount: 35_000_000, amountLabel: "0.35억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-01", end: "2026-06-30" },
  { id: "d-a11", stage: "active", name: "리타게팅 광고", company: "퀵스토어", kind: "퍼포먼스", amount: 20_000_000, amountLabel: "0.2억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-15", end: "2026-06-15" },
  { id: "d-a12", stage: "active", name: "브랜드 홍보 SNS", company: "꿈드림컴퍼니", kind: "SNS 광고", amount: 45_000_000, amountLabel: "0.45억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-20", end: "2026-07-20" },
  { id: "d-a13", stage: "active", name: "교육 영상 시리즈", company: "프렌즈에듀", kind: "콘텐츠 패키지", amount: 28_000_000, amountLabel: "0.28억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-10", end: "2026-07-10" },
  { id: "d-a14", stage: "active", name: "신규 채널 셋업", company: "노바미디어", kind: "통합 캠페인", amount: 55_000_000, amountLabel: "0.55억", signal: "주의", signalTone: "amber", start: "2026-04-05", end: "2026-07-05" },
  { id: "d-a15", stage: "active", name: "이벤트 캠페인 운영", company: "데일리픽", kind: "퍼포먼스", amount: 33_000_000, amountLabel: "0.33억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-25", end: "2026-06-25" },
  { id: "d-a16", stage: "active", name: "공식 채널 운영", company: "글로우비즈", kind: "SNS 광고", amount: 38_000_000, amountLabel: "0.38억", signal: "정상 진행", signalTone: "emerald", start: "2026-05-01", end: "2026-07-31" },
  { id: "d-a17", stage: "active", name: "런칭 통합 캠페인", company: "위즈덤소프트", kind: "통합 캠페인", amount: 75_000_000, amountLabel: "0.75억", signal: "정상 진행", signalTone: "emerald", start: "2026-04-15", end: "2026-07-15" },
  { id: "d-a18", stage: "active", name: "구독 서비스 광고", company: "포커스플랜", kind: "퍼포먼스", amount: 18_000_000, amountLabel: "0.18억", signal: "정상 진행", signalTone: "emerald", start: "2026-05-05", end: "2026-07-05" },

  // 완료 (12)
  { id: "d-d1", stage: "done", name: "출판 마케팅", company: "갈매기북스", kind: "통합 캠페인", amount: 120_000_000, amountLabel: "1.2억", signal: "갱신 D-22", signalTone: "amber", start: "2025-09-01", end: "2026-02-28" },
  { id: "d-d2", stage: "done", name: "겨울 시즌 캠페인", company: "윈터홈", kind: "SNS 광고", amount: 100_000_000, amountLabel: "1.0억", signal: "갱신 검토", signalTone: "amber", start: "2025-11-01", end: "2026-02-28" },
  { id: "d-d3", stage: "done", name: "신년 프로모션", company: "해피기프트", kind: "퍼포먼스", amount: 85_000_000, amountLabel: "0.85억", signal: "완료", signalTone: "slate", start: "2025-12-01", end: "2026-01-31" },
  { id: "d-d4", stage: "done", name: "연간 콘텐츠 운영", company: "에버그린미디어", kind: "콘텐츠 패키지", amount: 240_000_000, amountLabel: "2.4억", signal: "갱신 D-10", signalTone: "amber", start: "2025-04-01", end: "2026-03-31" },
  { id: "d-d5", stage: "done", name: "상반기 통합", company: "썬라이즈컴퍼니", kind: "통합 캠페인", amount: 150_000_000, amountLabel: "1.5억", signal: "완료", signalTone: "slate", start: "2025-10-01", end: "2026-03-31" },
  { id: "d-d6", stage: "done", name: "브랜드 인지도 캠페인", company: "메이플샵", kind: "SNS 광고", amount: 90_000_000, amountLabel: "0.9억", signal: "완료", signalTone: "slate", start: "2025-09-15", end: "2026-02-15" },
  { id: "d-d7", stage: "done", name: "신제품 런칭 캠페인", company: "프레쉬테이블", kind: "통합 캠페인", amount: 130_000_000, amountLabel: "1.3억", signal: "갱신 검토", signalTone: "amber", start: "2025-08-01", end: "2026-01-31" },
  { id: "d-d8", stage: "done", name: "퍼포먼스 분기 운영", company: "벨로시티미디어", kind: "퍼포먼스", amount: 75_000_000, amountLabel: "0.75억", signal: "완료", signalTone: "slate", start: "2025-12-15", end: "2026-03-15" },
  { id: "d-d9", stage: "done", name: "콘텐츠 라이브러리 구축", company: "스토리허브", kind: "콘텐츠 패키지", amount: 110_000_000, amountLabel: "1.1억", signal: "완료", signalTone: "slate", start: "2025-09-01", end: "2026-02-28" },
  { id: "d-d10", stage: "done", name: "교육 시즌 광고", company: "러닝패스", kind: "SNS 광고", amount: 70_000_000, amountLabel: "0.7억", signal: "갱신 D-30", signalTone: "amber", start: "2025-10-15", end: "2026-03-15" },
  { id: "d-d11", stage: "done", name: "오프닝 통합 패키지", company: "어반스페이스", kind: "통합 캠페인", amount: 165_000_000, amountLabel: "1.65억", signal: "완료", signalTone: "slate", start: "2025-08-15", end: "2026-02-15" },
  { id: "d-d12", stage: "done", name: "연말 시즌 광고", company: "골든타임", kind: "퍼포먼스", amount: 115_000_000, amountLabel: "1.15억", signal: "완료", signalTone: "slate", start: "2025-11-15", end: "2026-02-15" },
];

function formatAmount(total: number) {
  const eok = total / 100_000_000;
  return `${eok.toFixed(eok >= 10 ? 0 : 1)}억`;
}

const STAGE_LABEL: Record<Stage, string> = {
  proposal: "제안중",
  negotiation: "협상중",
  active: "진행중",
  done: "완료",
};

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>(INITIAL_DEALS);
  const [view, setView] = useState<"board" | "table">("board");
  const [openNew, setOpenNew] = useState(false);
  const [openCardId, setOpenCardId] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<Stage | null>(null);

  const grouped = useMemo(() => {
    const map: Record<Stage, Deal[]> = { proposal: [], negotiation: [], active: [], done: [] };
    for (const d of deals) map[d.stage].push(d);
    return map;
  }, [deals]);

  const openDeal = openCardId ? deals.find((d) => d.id === openCardId) : null;

  function handleDrop(stage: Stage) {
    if (!dragId) return;
    setDeals((prev) => prev.map((d) => (d.id === dragId ? { ...d, stage } : d)));
    setDragId(null);
    setDragOver(null);
  }

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">딜</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 rounded-md text-xs p-0.5">
            <button
              onClick={() => setView("board")}
              className={view === "board" ? "px-3 py-1 bg-white shadow-sm rounded" : "px-3 py-1 text-slate-500"}
            >
              보드
            </button>
            <button
              onClick={() => setView("table")}
              className={view === "table" ? "px-3 py-1 bg-white shadow-sm rounded" : "px-3 py-1 text-slate-500"}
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
        {view === "board" ? (
          <div className="grid grid-cols-4 gap-4 items-start">
            {STAGES.map((s) => {
              const cards = grouped[s.key];
              const sum = cards.reduce((acc, c) => acc + c.amount, 0);
              return (
                <Column
                  key={s.key}
                  stage={s.key}
                  title={s.title}
                  tone={s.tone}
                  count={cards.length}
                  sum={formatAmount(sum)}
                  cards={cards}
                  isDragOver={dragOver === s.key}
                  onCardClick={(id) => setOpenCardId(id)}
                  onDragStart={(id) => setDragId(id)}
                  onDragEnd={() => {
                    setDragId(null);
                    setDragOver(null);
                  }}
                  onDragEnter={() => setDragOver(s.key)}
                  onDrop={() => handleDrop(s.key)}
                />
              );
            })}
          </div>
        ) : (
          <DealsTable
            deals={deals}
            onRowClick={(id) => setOpenCardId(id)}
            onStageChange={(id, stage) => setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, stage } : d)))}
          />
        )}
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
              <option>(주)다온소프트</option>
              <option>블루마켓브랜드</option>
              <option>청솔스쿨</option>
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
        open={!!openDeal}
        onClose={() => setOpenCardId(null)}
        title="딜 상세"
        width={520}
        footer={
          <>
            <button onClick={() => setOpenCardId(null)} className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50">닫기</button>
            <Link href="/companies/c1" className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
              기업 상세 →
            </Link>
          </>
        }
      >
        {openDeal && (
          <div className="space-y-4">
            <div>
              <div className="text-base font-bold text-slate-900">{openDeal.name}</div>
              <div className="text-sm text-slate-500">
                <Link href="/companies/c1" className="hover:underline">{openDeal.company}</Link> · {openDeal.kind}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div><div className="text-xs text-slate-500">금액</div><div className="font-medium">{openDeal.amountLabel}원</div></div>
              <div><div className="text-xs text-slate-500">시작</div><div className="font-medium">{openDeal.start}</div></div>
              <div><div className="text-xs text-slate-500">종료</div><div className="font-medium">{openDeal.end}</div></div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">상태 변경</div>
              <select
                value={openDeal.stage}
                onChange={(e) => {
                  const next = e.target.value as Stage;
                  setDeals((prev) => prev.map((d) => (d.id === openDeal.id ? { ...d, stage: next } : d)));
                }}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              >
                <option value="proposal">제안중</option>
                <option value="negotiation">협상중</option>
                <option value="active">진행중</option>
                <option value="done">완료</option>
              </select>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded p-3 text-xs text-slate-700">
              <span className="font-semibold text-amber-900">AI 분석</span>
              <span className="text-slate-500"> · </span>
              {openDeal.signal} 상태입니다. 후속 액션을 권장드립니다.
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

function Column({
  stage,
  title,
  count,
  sum,
  tone,
  cards,
  isDragOver,
  onCardClick,
  onDragStart,
  onDragEnd,
  onDragEnter,
  onDrop,
}: {
  stage: Stage;
  title: string;
  count: number;
  sum: string;
  tone: "amber" | "cyan" | "blue" | "slate";
  cards: Deal[];
  isDragOver: boolean;
  onCardClick: (id: string) => void;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
  onDragEnter: () => void;
  onDrop: () => void;
}) {
  const cls = {
    amber: { bg: "bg-amber-50 border-amber-200", title: "text-amber-900", sub: "text-amber-700", drop: "ring-amber-400" },
    cyan: { bg: "bg-cyan-50 border-cyan-200", title: "text-cyan-900", sub: "text-cyan-700", drop: "ring-cyan-400" },
    blue: { bg: "bg-blue-50 border-blue-200", title: "text-blue-900", sub: "text-blue-700", drop: "ring-blue-400" },
    slate: { bg: "bg-slate-100 border-slate-300", title: "text-slate-700", sub: "text-slate-600", drop: "ring-slate-400" },
  }[tone];
  return (
    <div
      onDragEnter={(e) => {
        e.preventDefault();
        onDragEnter();
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
      }}
      onDrop={(e) => {
        e.preventDefault();
        onDrop();
      }}
      className={`${cls.bg} border rounded-2xl p-4 transition shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${isDragOver ? `ring-2 ${cls.drop}` : ""}`}
      data-stage={stage}
    >
      <div className="flex justify-between items-center mb-3">
        <div className={`font-semibold text-[11px] uppercase tracking-[0.08em] ${cls.title}`}>{title}</div>
        <span className={`text-xs tabular-nums ${cls.sub}`}>{count} · {sum}</span>
      </div>
      <div className="space-y-2">
        {cards.map((c) => (
          <div
            key={c.id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.effectAllowed = "move";
              e.dataTransfer.setData("text/plain", c.id);
              onDragStart(c.id);
            }}
            onDragEnd={onDragEnd}
            onClick={() => onCardClick(c.id)}
            className="bg-white border border-slate-200/70 rounded-xl p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_12px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 transition-all duration-200 cursor-grab active:cursor-grabbing select-none"
          >
            <div className="font-medium text-sm text-slate-900 leading-snug">{c.name}</div>
            <div className="text-xs text-slate-500 mt-0.5">{c.company}</div>
            <div className="flex justify-between items-center mt-2.5">
              <span className="text-sm font-bold text-slate-800 tabular-nums tracking-tight">{c.amountLabel}</span>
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
          </div>
        ))}
        {cards.length === 0 && (
          <div className="text-center text-xs text-slate-400 py-6 border border-dashed border-slate-300 rounded-xl">여기로 드래그</div>
        )}
      </div>
    </div>
  );
}

function DealsTable({
  deals,
  onRowClick,
  onStageChange,
}: {
  deals: Deal[];
  onRowClick: (id: string) => void;
  onStageChange: (id: string, stage: Stage) => void;
}) {
  return (
    <div className="bg-white border border-slate-200/70 rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <table className="w-full text-sm">
        <thead className="bg-slate-50/60 border-b border-slate-200/70 text-[11px] uppercase tracking-wider text-slate-500">
          <tr>
            <th className="text-left px-4 py-2 font-medium">프로젝트</th>
            <th className="text-left px-4 py-2 font-medium">기업</th>
            <th className="text-left px-4 py-2 font-medium">종류</th>
            <th className="text-right px-4 py-2 font-medium">금액</th>
            <th className="text-left px-4 py-2 font-medium">시작</th>
            <th className="text-left px-4 py-2 font-medium">종료</th>
            <th className="text-left px-4 py-2 font-medium">단계</th>
            <th className="text-left px-4 py-2 font-medium">신호</th>
          </tr>
        </thead>
        <tbody>
          {deals.map((d) => (
            <tr key={d.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
              <td className="px-4 py-2">
                <button onClick={() => onRowClick(d.id)} className="text-left font-medium text-slate-900 hover:underline">
                  {d.name}
                </button>
              </td>
              <td className="px-4 py-2 text-slate-700">{d.company}</td>
              <td className="px-4 py-2 text-slate-600">{d.kind}</td>
              <td className="px-4 py-2 text-right font-semibold text-slate-800 tabular-nums">{d.amountLabel}</td>
              <td className="px-4 py-2 text-slate-600 tabular-nums">{d.start}</td>
              <td className="px-4 py-2 text-slate-600 tabular-nums">{d.end}</td>
              <td className="px-4 py-2">
                <select
                  value={d.stage}
                  onChange={(e) => onStageChange(d.id, e.target.value as Stage)}
                  className="px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                >
                  {(Object.keys(STAGE_LABEL) as Stage[]).map((s) => (
                    <option key={s} value={s}>{STAGE_LABEL[s]}</option>
                  ))}
                </select>
              </td>
              <td className="px-4 py-2">
                <span
                  className={`text-xs ${
                    d.signalTone === "rose"
                      ? "text-rose-600"
                      : d.signalTone === "amber"
                        ? "text-amber-600"
                        : d.signalTone === "emerald"
                          ? "text-emerald-600"
                          : "text-slate-600"
                  }`}
                >
                  {d.signal}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
