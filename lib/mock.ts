import type {
  Activity,
  Company,
  Deal,
  Member,
  NextAction,
} from "./types";

export const companies: Company[] = [
  {
    id: "c1",
    name: "(주)다온소프트",
    industry: "SaaS",
    size: "50~99명",
    source: "콜드 메일",
    status: "proposal",
    riskFlag: true,
    contactName: "박지영",
    contactTitle: "마케팅팀장",
    contactEmail: "jy.park@example.com",
    contactPhone: "010-2345-6789",
    registeredAt: "2026-02-14",
    lastActivityAt: "14일 전",
    dealCount: 1,
    dealAmountWon: 120_000_000,
  },
  {
    id: "c2",
    name: "블루마켓브랜드",
    industry: "이커머스",
    size: "100명 이상",
    source: "소개",
    status: "active",
    contactName: "김민수",
    contactTitle: "브랜드 디렉터",
    contactEmail: "minsu.kim@example.com",
    contactPhone: "010-3456-7890",
    registeredAt: "2026-01-08",
    lastActivityAt: "3일 전",
    dealCount: 2,
    dealAmountWon: 450_000_000,
  },
  {
    id: "c3",
    name: "청솔스쿨",
    industry: "교육",
    size: "50~99명",
    source: "인바운드",
    status: "proposal",
    contactName: "이수영",
    contactTitle: "마케팅 매니저",
    contactEmail: "sy.lee@example.com",
    contactPhone: "010-4567-8901",
    registeredAt: "2026-03-02",
    lastActivityAt: "6일 전",
    dealCount: 1,
    dealAmountWon: 80_000_000,
  },
  {
    id: "c4",
    name: "별빛스튜디오",
    industry: "콘텐츠",
    size: "10~49명",
    source: "전시회",
    status: "meeting",
    contactName: "정한솔",
    contactTitle: "콘텐츠 리드",
    contactEmail: "hansol@example.com",
    contactPhone: "010-5678-9012",
    registeredAt: "2026-03-15",
    lastActivityAt: "8일 전",
    dealCount: 1,
    dealAmountWon: 110_000_000,
  },
  {
    id: "c5",
    name: "푸른샐러드",
    industry: "F&B",
    size: "10~49명",
    source: "인바운드",
    status: "lead",
    contactName: "장유진",
    contactTitle: "대표",
    contactEmail: "yj.jang@example.com",
    contactPhone: "010-6789-0123",
    registeredAt: "2026-04-20",
    lastActivityAt: "오늘",
    dealCount: 0,
    dealAmountWon: 0,
  },
  {
    id: "c6",
    name: "그루카페",
    industry: "F&B",
    size: "10~49명",
    source: "소개",
    status: "contract",
    contactName: "윤소희",
    contactTitle: "마케팅 매니저",
    contactEmail: "sh.yoon@example.com",
    contactPhone: "010-7890-1234",
    registeredAt: "2026-02-25",
    lastActivityAt: "2일 전",
    dealCount: 1,
    dealAmountWon: 60_000_000,
  },
  {
    id: "c7",
    name: "갈매기북스",
    industry: "출판",
    size: "10명 미만",
    source: "콜드 메일",
    status: "done",
    contactName: "최지훈",
    contactTitle: "발행인",
    contactEmail: "jh.choi@example.com",
    contactPhone: "010-8901-2345",
    registeredAt: "2025-11-12",
    lastActivityAt: "23일 전",
    dealCount: 1,
    dealAmountWon: 120_000_000,
  },
  {
    id: "c8",
    name: "위저드에듀",
    industry: "교육",
    size: "10~49명",
    source: "콜드 메일",
    status: "proposal",
    riskFlag: true,
    contactName: "강희연",
    contactTitle: "운영팀장",
    contactEmail: "hy.kang@example.com",
    contactPhone: "010-9012-3456",
    registeredAt: "2026-03-08",
    lastActivityAt: "21일 전",
    dealCount: 1,
    dealAmountWon: 80_000_000,
  },
  {
    id: "c9",
    name: "큐브팩토리",
    industry: "이커머스",
    size: "50~99명",
    source: "소개",
    status: "active",
    contactName: "오민혁",
    contactTitle: "그로스 매니저",
    contactEmail: "mh.oh@example.com",
    contactPhone: "010-0123-4567",
    registeredAt: "2026-01-22",
    lastActivityAt: "1일 전",
    dealCount: 1,
    dealAmountWon: 180_000_000,
  },
  {
    id: "c10",
    name: "도토리스타일",
    industry: "이커머스",
    size: "100명 이상",
    source: "인바운드",
    status: "meeting",
    contactName: "서지원",
    contactTitle: "퍼포먼스 마케터",
    contactEmail: "jw.seo@example.com",
    contactPhone: "010-1112-2233",
    registeredAt: "2026-04-05",
    lastActivityAt: "4일 전",
    dealCount: 0,
    dealAmountWon: 0,
  },
  {
    id: "c11",
    name: "페이브릿지",
    industry: "금융",
    size: "100명 이상",
    source: "소개",
    status: "proposal",
    contactName: "한지민",
    contactTitle: "B2B 그로스",
    contactEmail: "jm.han@example.com",
    contactPhone: "010-2233-4455",
    registeredAt: "2026-03-22",
    lastActivityAt: "5일 전",
    dealCount: 1,
    dealAmountWon: 200_000_000,
  },
  {
    id: "c12",
    name: "새벽장터",
    industry: "이커머스",
    size: "100명 이상",
    source: "인바운드",
    status: "active",
    contactName: "조성우",
    contactTitle: "마케팅 디렉터",
    contactEmail: "sw.cho@example.com",
    contactPhone: "010-3344-5566",
    registeredAt: "2025-12-18",
    lastActivityAt: "2일 전",
    dealCount: 2,
    dealAmountWon: 320_000_000,
  },
  {
    id: "c13",
    name: "위켄드러시",
    industry: "콘텐츠",
    size: "10~49명",
    source: "전시회",
    status: "lead",
    contactName: "임아름",
    contactTitle: "파트너십 매니저",
    contactEmail: "ar.lim@example.com",
    contactPhone: "010-4455-6677",
    registeredAt: "2026-04-12",
    lastActivityAt: "어제",
    dealCount: 0,
    dealAmountWon: 0,
  },
  {
    id: "c14",
    name: "홈드림",
    industry: "이커머스",
    size: "100명 이상",
    source: "소개",
    status: "meeting",
    contactName: "박재성",
    contactTitle: "브랜드 마케터",
    contactEmail: "js.park@example.com",
    contactPhone: "010-5566-7788",
    registeredAt: "2026-03-30",
    lastActivityAt: "7일 전",
    dealCount: 1,
    dealAmountWon: 95_000_000,
  },
  {
    id: "c15",
    name: "워크라운지",
    industry: "SaaS",
    size: "50~99명",
    source: "콜드 메일",
    status: "proposal",
    riskFlag: true,
    contactName: "황민주",
    contactTitle: "사업개발 팀장",
    contactEmail: "mj.hwang@example.com",
    contactPhone: "010-6677-8899",
    registeredAt: "2026-02-28",
    lastActivityAt: "18일 전",
    dealCount: 1,
    dealAmountWon: 140_000_000,
  },
  {
    id: "c16",
    name: "트립데이즈",
    industry: "콘텐츠",
    size: "50~99명",
    source: "인바운드",
    status: "contract",
    contactName: "송태현",
    contactTitle: "프로덕트 매니저",
    contactEmail: "th.song@example.com",
    contactPhone: "010-7788-9900",
    registeredAt: "2026-01-30",
    lastActivityAt: "오늘",
    dealCount: 1,
    dealAmountWon: 75_000_000,
  },
  {
    id: "c17",
    name: "러닝베이스",
    industry: "교육",
    size: "100명 이상",
    source: "소개",
    status: "active",
    contactName: "신유라",
    contactTitle: "콘텐츠 본부장",
    contactEmail: "yr.shin@example.com",
    contactPhone: "010-8899-0011",
    registeredAt: "2025-11-25",
    lastActivityAt: "3일 전",
    dealCount: 3,
    dealAmountWon: 520_000_000,
  },
  {
    id: "c18",
    name: "룸스타일",
    industry: "이커머스",
    size: "50~99명",
    source: "콜드 메일",
    status: "done",
    contactName: "노현석",
    contactTitle: "성장 리드",
    contactEmail: "hs.no@example.com",
    contactPhone: "010-9900-1122",
    registeredAt: "2025-10-09",
    lastActivityAt: "30일 전",
    dealCount: 1,
    dealAmountWon: 90_000_000,
  },
  {
    id: "c19",
    name: "룸파인더",
    industry: "SaaS",
    size: "100명 이상",
    source: "인바운드",
    status: "lead",
    contactName: "유재훈",
    contactTitle: "B2B 마케팅",
    contactEmail: "jh.yoo@example.com",
    contactPhone: "010-1010-2020",
    registeredAt: "2026-04-25",
    lastActivityAt: "오늘",
    dealCount: 0,
    dealAmountWon: 0,
  },
  {
    id: "c20",
    name: "책나래",
    industry: "출판",
    size: "100명 이상",
    source: "전시회",
    status: "proposal",
    contactName: "백지윤",
    contactTitle: "마케팅 매니저",
    contactEmail: "jy.baek@example.com",
    contactPhone: "010-2020-3030",
    registeredAt: "2026-03-12",
    lastActivityAt: "9일 전",
    dealCount: 1,
    dealAmountWon: 100_000_000,
  },
];

export const deals: Deal[] = [
  {
    id: "d1",
    companyId: "c1",
    name: "2026-04 SNS 광고 3개월",
    type: "SNS 광고",
    amountWon: 120_000_000,
    startDate: "2026-04-15",
    endDate: "2026-07-15",
    stage: "proposal",
    aiSignal: "risk",
    note: "14일 무응답",
  },
  {
    id: "d2",
    companyId: "c3",
    name: "SNS 광고 패키지",
    type: "SNS 광고",
    amountWon: 80_000_000,
    startDate: "2026-05-01",
    endDate: "2026-07-31",
    stage: "proposal",
    aiSignal: "normal",
    note: "D-1",
  },
  {
    id: "d3",
    companyId: "c8",
    name: "교육 콘텐츠 패키지",
    type: "콘텐츠 패키지",
    amountWon: 80_000_000,
    startDate: "2026-05-01",
    endDate: "2026-08-31",
    stage: "proposal",
    aiSignal: "risk",
    note: "21일 정체",
  },
  {
    id: "d4",
    companyId: "c6",
    name: "콘텐츠 마케팅 6개월",
    type: "콘텐츠 패키지",
    amountWon: 60_000_000,
    startDate: "2026-05-15",
    endDate: "2026-11-14",
    stage: "negotiation",
    aiSignal: "good",
    note: "양호",
  },
  {
    id: "d5",
    companyId: "c4",
    name: "퍼포먼스 광고",
    type: "퍼포먼스",
    amountWon: 110_000_000,
    startDate: "2026-05-01",
    endDate: "2026-08-31",
    stage: "negotiation",
    aiSignal: "normal",
    note: "보통",
  },
  {
    id: "d6",
    companyId: "c2",
    name: "통합 캠페인",
    type: "통합 캠페인",
    amountWon: 450_000_000,
    startDate: "2026-04-01",
    endDate: "2026-09-30",
    stage: "active",
    aiSignal: "normal",
    note: "중간보고 D-3",
  },
  {
    id: "d7",
    companyId: "c9",
    name: "3개월 SNS 운영",
    type: "SNS 광고",
    amountWon: 180_000_000,
    startDate: "2026-03-15",
    endDate: "2026-06-14",
    stage: "active",
    aiSignal: "good",
    note: "정상 진행",
  },
  {
    id: "d8",
    companyId: "c7",
    name: "출판 마케팅",
    type: "통합 캠페인",
    amountWon: 120_000_000,
    startDate: "2025-11-01",
    endDate: "2026-04-30",
    stage: "done",
    aiSignal: "good",
    note: "갱신 D-22",
  },
];

export const activities: Activity[] = [
  {
    id: "a1",
    companyId: "c5",
    type: "call",
    summary: "푸른샐러드 / 장유진 — 첫 미팅 일정 조율",
    nextAction: "4/30 미팅",
    nextActionDue: "2026-04-30",
    occurredAt: "2026-04-27 09:30",
    durationMin: 15,
  },
  {
    id: "a2",
    companyId: "c2",
    type: "meeting",
    summary: "블루마켓브랜드 / 김민수 — 4월 캠페인 결과 공유",
    nextAction: "5월 1차 보고서 작성",
    nextActionDue: "2026-05-03",
    occurredAt: "2026-04-27 11:00",
    durationMin: 45,
    attendees: "명시연, 김운영, 김민수",
  },
  {
    id: "a3",
    companyId: "c4",
    type: "mail",
    summary: "별빛스튜디오 / 정한솔 — 회의록 송부",
    occurredAt: "2026-04-27 14:00",
  },
  {
    id: "a4",
    companyId: "c3",
    type: "proposal",
    summary: "청솔스쿨 / 이수영 — 1차 제안서 발송",
    nextAction: "응답 대기",
    occurredAt: "2026-04-26 10:00",
    fileName: "청솔_제안서_v1.pdf",
  },
  {
    id: "a5",
    companyId: "c1",
    type: "meeting",
    summary: "(주)다온소프트 / 박지영 — 4월 광고안 검토",
    nextAction: "4/30 견적 송부",
    nextActionDue: "2026-04-30",
    occurredAt: "2026-04-23 14:00",
    durationMin: 60,
  },
  {
    id: "a6",
    companyId: "c1",
    type: "proposal",
    summary: "(주)다온소프트 — 1차 제안서 발송",
    occurredAt: "2026-04-15 10:00",
    fileName: "다온소프트_4월_제안서_v1.pdf",
  },
  {
    id: "a7",
    companyId: "c1",
    type: "mail",
    summary: "(주)다온소프트 — 제안서 일정 안내",
    occurredAt: "2026-04-08 16:00",
  },
  {
    id: "a8",
    companyId: "c1",
    type: "call",
    summary: "(주)다온소프트 — 첫 미팅 일정 조율",
    nextAction: "4/8 미팅 확정",
    occurredAt: "2026-04-01 11:30",
    durationMin: 20,
  },
  {
    id: "a9",
    companyId: "c1",
    type: "mail",
    summary: "(주)다온소프트 — 콜드 메일 발송",
    occurredAt: "2026-02-14 09:00",
  },
];

export const nextActions: NextAction[] = [
  {
    id: "n1",
    companyId: "c1",
    priority: "immediate",
    title: "(주)다온소프트 — 후속 통화",
    description: "제안서 발송 후 14일 무응답. 위험 단계 진입 전 마지막 시점.",
    dueLabel: "4/29까지",
    evidenceActivityId: "a6",
    evidenceLabel: "activity #142 (2026-04-15 제안서 발송)",
    status: "proposal",
  },
  {
    id: "n2",
    companyId: "c3",
    priority: "immediate",
    title: "청솔스쿨 — 견적 컨펌 메일",
    description: "오늘 마감. 컨펌 받지 못하면 다음 주로 미뤄짐.",
    dueLabel: "오늘",
    evidenceActivityId: "a4",
    evidenceLabel: "activity #138 (2026-04-26 제안서 발송)",
    status: "proposal",
  },
  {
    id: "n3",
    companyId: "c2",
    priority: "immediate",
    title: "블루마켓브랜드 — 4/30 중간 보고 자료",
    description: "진행중 딜의 중간 보고 마감 임박. 자료 송부 필요.",
    dueLabel: "4/30",
    evidenceActivityId: "a2",
    evidenceLabel: "activity #145 (2026-04-27 미팅)",
    status: "active",
  },
  {
    id: "n4",
    companyId: "c4",
    priority: "thisweek",
    title: "별빛스튜디오 — 견적 메일 발송",
    description: "미팅 1주차. 견적 단계로 넘기기 위한 후속 액션 필요.",
    dueLabel: "이번 주",
    status: "meeting",
  },
  {
    id: "n5",
    companyId: "c5",
    priority: "thisweek",
    title: "푸른샐러드 — 첫 미팅 자료 준비",
    description: "신규 리드. 4/30 미팅 확정.",
    dueLabel: "4/30",
    status: "lead",
  },
  {
    id: "n6",
    companyId: "c6",
    priority: "thisweek",
    title: "그루카페 — 계약서 검토 요청",
    description: "협상 단계 마무리. 법무 검토 후 송부.",
    dueLabel: "이번 주",
    status: "contract",
  },
  {
    id: "n7",
    companyId: "c7",
    priority: "thisweek",
    title: "갈매기북스 — 갱신 제안",
    description: "계약 종료 D-22. 갱신 가능성 점검.",
    dueLabel: "D-22",
    status: "done",
  },
];

export const members: Member[] = [
  { id: "m1", name: "명시연", email: "myeong@makers.example", role: "admin", status: "active", initial: "명" },
  { id: "m2", name: "김운영", email: "kim@makers.example", role: "member", status: "active", initial: "김" },
  { id: "m3", name: "이리드", email: "lee@makers.example", role: "member", status: "active", initial: "이" },
  { id: "m4", name: "최대표", email: "ceo@makers.example", role: "admin", status: "active", initial: "최" },
  { id: "m5", name: "정콘텐츠", email: "jung@makers.example", role: "member", status: "pending", initial: "정" },
];

export const pipelineCounts = {
  lead: 24,
  meeting: 14,
  proposal: 9,
  contract: 4,
  active: 18,
  done: 12,
  fail: 3,
};

export const pipelineDeltas = {
  lead: 0,
  meeting: 2,
  proposal: 1,
  contract: 0,
  active: 0,
  done: 1,
  fail: 0,
};

export const monthlyRevenue = [
  { month: "12월", amount: 2.1 },
  { month: "1월", amount: 2.3 },
  { month: "2월", amount: 2.7 },
  { month: "3월", amount: 2.75 },
  { month: "4월", amount: 2.4 },
  { month: "5월", amount: 2.1, current: true },
  { month: "6월", amount: 2.25, forecast: true },
  { month: "7월", amount: 2.4, forecast: true },
];

export const industryDistribution = [
  { industry: "이커머스", count: 42 },
  { industry: "SaaS", count: 23 },
  { industry: "교육", count: 15 },
  { industry: "F&B", count: 12 },
  { industry: "기타", count: 8 },
];

export const totalCompanies = 84;
export const newLeadsThisMonth = 12;
export const activeDealsCount = 18;
export const activeDealsAmountText = "2.4억";
export const riskCompaniesCount = 5;

export function findCompany(id: string): Company | undefined {
  return companies.find((c) => c.id === id);
}

export function dealsByCompany(companyId: string): Deal[] {
  return deals.filter((d) => d.companyId === companyId);
}

export function activitiesByCompany(companyId: string): Activity[] {
  return activities.filter((a) => a.companyId === companyId);
}

export function formatWon(amount: number): string {
  if (amount >= 100_000_000) {
    const eok = amount / 100_000_000;
    return eok % 1 === 0 ? `${eok}억` : `${eok.toFixed(1)}억`;
  }
  if (amount >= 10_000) {
    return `${(amount / 10_000_000).toFixed(0)}천만`;
  }
  return amount.toLocaleString("ko-KR");
}

export type PipelineSnapshot = {
  lead: number;
  meeting: number;
  proposal: number;
  contract: number;
  active: number;
  done: number;
  fail: number;
};

export type FunnelRow = {
  label: string;
  current: number;
  prev: number;
  target: number;
};

export type ChannelRow = {
  source: string;
  leads: number;
  deals: number;
  amountText: string;
  amountValue: number;
  winRatePct: number;
  trend?: "up" | "down" | "flat";
};

export type DealHighlight = {
  name: string;
  amountText: string;
  reason: string;
  meta?: string;
  daysSilent?: number;
  daysToClose?: number;
};

export type KpiMetric = {
  value: string;
  delta: string;
  tone: "good" | "warn" | "flat";
  trend?: number[];
};

export type WeekReport = {
  id: string;
  periodLabel: string;
  sentAt: string;
  headline: string;
  headlineTone: "win" | "warn" | "mixed";
  pipeline: PipelineSnapshot;
  pipelineDelta: Partial<PipelineSnapshot>;
  kpi: {
    newLeads: KpiMetric;
    leadToMeeting: KpiMetric;
    activeAmount: KpiMetric;
    avgDealSize: KpiMetric;
    salesVelocity: KpiMetric;
    closing: KpiMetric;
  };
  funnel: FunnelRow[];
  bottleneckNote: string;
  channels: ChannelRow[];
  winLoss: {
    wins: { name: string; note: string }[];
    risks: { name: string; note: string }[];
    moves: { name: string; note: string }[];
  };
  riskDeals: DealHighlight[];
  momentumDeals: DealHighlight[];
  nextWeekBets: { title: string; reason: string; impact: string }[];
  aiInsight: {
    paragraphs: { text: string }[];
    quickWin?: { label: string; href: string };
  };
  coachNote: string;
};

export const weeklyReports: WeekReport[] = [
  {
    id: "w-2026-04-21",
    periodLabel: "2026-04-21 ~ 04-27",
    sentAt: "2026-04-28 09:00",
    headline:
      "블루마켓 4.5억 계약 성사. 그러나 제안→계약 전환율은 7%로 3주 연속 하락 추세",
    headlineTone: "mixed",
    pipeline: { lead: 24, meeting: 14, proposal: 9, contract: 4, active: 18, done: 12, fail: 3 },
    pipelineDelta: { meeting: 1, proposal: 1, contract: 1, active: 2, done: 2 },
    kpi: {
      newLeads: { value: "5", delta: "-1 WoW", tone: "warn", trend: [3, 5, 4, 6, 7, 6, 5] },
      leadToMeeting: { value: "36%", delta: "+4%p · 목표 35%", tone: "good", trend: [25, 28, 31, 28, 32, 36] },
      activeAmount: { value: "2.4억", delta: "+0.6억 WoW", tone: "good", trend: [1.2, 1.4, 1.4, 1.6, 1.8, 2.4] },
      avgDealSize: { value: "1.4억", delta: "+30% WoW", tone: "good", trend: [0.8, 0.85, 0.9, 0.94, 1.1, 1.4] },
      salesVelocity: { value: "0.72억", delta: "+50% WoW · 주당", tone: "good", trend: [0.3, 0.35, 0.4, 0.42, 0.48, 0.72] },
      closing: { value: "3건", delta: "5/3까지 D-6", tone: "flat", trend: [1, 2, 2, 3, 4, 3] },
    },
    funnel: [
      { label: "리드 → 미팅", current: 36, prev: 32, target: 35 },
      { label: "미팅 → 제안", current: 60, prev: 62, target: 60 },
      { label: "제안 → 계약", current: 7, prev: 8, target: 15 },
    ],
    bottleneckNote:
      "제안→계약 전환율이 3주 연속 하락(11% → 8% → 7%)했습니다. 원인은 제안서 발송 후 7일 내 후속 활동률이 45%에 그치는 점에 있습니다.",
    channels: [
      { source: "소개", leads: 1, deals: 1, amountText: "4.5억", amountValue: 4.5, winRatePct: 100, trend: "up" },
      { source: "인바운드", leads: 1, deals: 0, amountText: "0", amountValue: 0, winRatePct: 0, trend: "flat" },
      { source: "전시회", leads: 1, deals: 0, amountText: "0", amountValue: 0, winRatePct: 0, trend: "up" },
      { source: "콜드 메일", leads: 2, deals: 0, amountText: "0", amountValue: 0, winRatePct: 0, trend: "down" },
    ],
    winLoss: {
      wins: [
        { name: "블루마켓브랜드", note: "4.5억 (3개월 통합 캠페인)" },
        { name: "갈매기북스", note: "갱신 협의 시작 (D-22)" },
      ],
      risks: [
        { name: "(주)다온소프트", note: "14일 무응답 → 위험 등급 진입" },
      ],
      moves: [
        { name: "청솔스쿨", note: "미팅 → 제안" },
        { name: "그루카페", note: "협상 마무리 단계" },
      ],
    },
    riskDeals: [
      { name: "(주)다온소프트", amountText: "1.2억", reason: "제안 발송 14일 무응답, 마지막 골든 윈도우", meta: "박지영 / 마케팅팀장", daysSilent: 14 },
      { name: "위저드에듀", amountText: "0.8억", reason: "28일 정체, 의사결정자 미확정", meta: "강희연 / 운영팀장", daysSilent: 28 },
      { name: "워크라운지", amountText: "1.4억", reason: "32일 정체. 사실상 동결 상태로 판단", meta: "황민주 / 사업개발팀장", daysSilent: 32 },
    ],
    momentumDeals: [
      { name: "청솔스쿨", amountText: "0.8억", reason: "미팅 → 제안 4일 만에 진전, 컨펌 임박", meta: "이수영 / 마케팅 매니저", daysToClose: 1 },
      { name: "그루카페", amountText: "0.6억", reason: "협상 5일째, 법무 검토만 남음", meta: "윤소희 / 마케팅 매니저", daysToClose: 4 },
      { name: "별빛스튜디오", amountText: "1.1억", reason: "견적 협의, 다음 주 제안 전환 가능", meta: "정한솔 / 콘텐츠 리드", daysToClose: 7 },
    ],
    nextWeekBets: [
      {
        title: "위험 기업 5곳 우선 접촉",
        reason: "다온 / 위저드에듀 외 3곳. '미팅 후 5분 룰' 적용해 후속 자동화",
        impact: "잠재 회복 1.5~2억",
      },
      {
        title: "마감 임박 딜 3건 클로징",
        reason: "블루마켓 중간보고 D-3 / 청솔 컨펌 / 다온 후속",
        impact: "0.8억 즉시 인식 + 1.2억 위험 해소",
      },
      {
        title: "4월 신규 리드 5곳 첫 미팅",
        reason: "인바운드 채널 우선. 콜드 메일은 4주 연속 ROI 0",
        impact: "5월 파이프라인 2.5억 시드",
      },
    ],
    aiInsight: {
      paragraphs: [
        {
          text:
            "이번 주 매출 2.4억 중 블루마켓 단일 딜이 47%를 차지합니다. 단일 딜 의존도가 위험 수준이며, 다음 주 다온·위저드에듀의 위험 해소가 분산의 핵심입니다.",
        },
        {
          text:
            "제안→계약 전환율 추세적 하락(11% → 8% → 7%)의 핵심 원인은 제안 후 7일 내 후속 활동률 45%입니다. 이번 주 제안 단계 9개 기업에 후속 활동을 일괄 수행하시면 1.5~2억 매출 회복이 예상됩니다.",
        },
        {
          text:
            "콜드 메일 채널은 4주 연속 ROI 0입니다. 5월부터 일시 중단하고 소개/인바운드에 리소스를 재배치하시면 동일 시간 대비 4~6배 효율이 예상됩니다.",
        },
      ],
      quickWin: { label: "'미팅 후 5분 룰' 도입", href: "/actions#patterns" },
    },
    coachNote:
      "큰 딜 한 건의 환호 뒤에 9개의 정체된 제안이 있어요. 다음 주는 새 리드보다 멈춰선 9개를 깨우는 한 주로 만드세요.",
  },
  {
    id: "w-2026-04-14",
    periodLabel: "2026-04-14 ~ 04-20",
    sentAt: "2026-04-21 09:00",
    headline:
      "제안서 5건 발송으로 파이프라인 확장. 그러나 제안 후속 활동률은 40%에 머무릅니다",
    headlineTone: "warn",
    pipeline: { lead: 22, meeting: 13, proposal: 8, contract: 3, active: 16, done: 10, fail: 3 },
    pipelineDelta: { lead: 4, meeting: 2, proposal: 1, contract: 1, active: 1, done: 1, fail: 1 },
    kpi: {
      newLeads: { value: "6", delta: "-1 WoW", tone: "flat", trend: [4, 5, 3, 5, 4, 7, 6] },
      leadToMeeting: { value: "32%", delta: "+4%p · 목표 35%", tone: "warn", trend: [22, 25, 31, 28, 32] },
      activeAmount: { value: "1.8억", delta: "+0.2억 WoW", tone: "good", trend: [1.0, 1.2, 1.4, 1.4, 1.6, 1.8] },
      avgDealSize: { value: "1.1억", delta: "+17% WoW", tone: "good", trend: [0.75, 0.8, 0.85, 0.9, 0.94, 1.1] },
      salesVelocity: { value: "0.48억", delta: "+14% WoW · 주당", tone: "good", trend: [0.28, 0.32, 0.35, 0.4, 0.42, 0.48] },
      closing: { value: "4건", delta: "4/27까지 D-5", tone: "warn", trend: [1, 2, 2, 3, 4] },
    },
    funnel: [
      { label: "리드 → 미팅", current: 32, prev: 28, target: 35 },
      { label: "미팅 → 제안", current: 62, prev: 55, target: 60 },
      { label: "제안 → 계약", current: 8, prev: 9, target: 15 },
    ],
    bottleneckNote:
      "미팅→제안 단계는 목표 초과 달성(62%)했으나, 제안 후 7일 내 후속 활동률 40%로 인해 제안 단계에 8건이 쌓이고 있습니다.",
    channels: [
      { source: "소개", leads: 1, deals: 2, amountText: "2.7억", amountValue: 2.7, winRatePct: 200, trend: "up" },
      { source: "인바운드", leads: 2, deals: 1, amountText: "1.0억", amountValue: 1.0, winRatePct: 50, trend: "flat" },
      { source: "전시회", leads: 0, deals: 0, amountText: "0", amountValue: 0, winRatePct: 0, trend: "flat" },
      { source: "콜드 메일", leads: 3, deals: 0, amountText: "0", amountValue: 0, winRatePct: 0, trend: "down" },
    ],
    winLoss: {
      wins: [
        { name: "그루카페", note: "0.6억 (협상 → 계약 전환)" },
        { name: "트립데이즈", note: "0.75억 (콘텐츠 패키지)" },
      ],
      risks: [
        { name: "위저드에듀", note: "21일 정체로 위험 등급 진입" },
        { name: "(주)다온소프트", note: "제안 발송 7일째 응답 없음 (조기 경보)" },
      ],
      moves: [
        { name: "(주)다온소프트", note: "미팅 → 제안 (1.2억)" },
        { name: "책나래", note: "미팅 → 제안 (1.0억)" },
      ],
    },
    riskDeals: [
      { name: "위저드에듀", amountText: "0.8억", reason: "21일 정체, 의사결정자 미명확", meta: "강희연 / 운영팀장", daysSilent: 21 },
      { name: "(주)다온소프트", amountText: "1.2억", reason: "제안 발송 7일째 응답 없음. 위험 진입 직전", meta: "박지영 / 마케팅팀장", daysSilent: 7 },
      { name: "워크라운지", amountText: "1.4억", reason: "25일 정체. 1주 추가 정체로 회복 가능성 급감", meta: "황민주 / 사업개발팀장", daysSilent: 25 },
    ],
    momentumDeals: [
      { name: "블루마켓브랜드", amountText: "4.5억", reason: "통합 캠페인 협상 마무리. 다음 주 클로징 예상", meta: "김민수 / 브랜드 디렉터", daysToClose: 5 },
      { name: "청솔스쿨", amountText: "0.8억", reason: "미팅 후 즉시 제안 요청. 결정 속도 빠름", meta: "이수영 / 마케팅 매니저", daysToClose: 10 },
      { name: "별빛스튜디오", amountText: "1.1억", reason: "협상 단계 진입, 견적 협의 시작", meta: "정한솔 / 콘텐츠 리드", daysToClose: 14 },
    ],
    nextWeekBets: [
      {
        title: "블루마켓 계약 클로징",
        reason: "협상 마무리 단계. 5/1 시작 일정 확정 필요",
        impact: "4.5억 인식 (월매출 단일 최대)",
      },
      {
        title: "청솔 견적 컨펌 메일",
        reason: "D-3. 컨펌 받지 못하면 다음 주로 미뤄짐",
        impact: "0.8억 단계 진전",
      },
      {
        title: "다온 후속 통화 (마지막 골든 윈도우)",
        reason: "위험 진입 직전. 14일 무응답 시 회복 확률 절반 이하로 하락",
        impact: "1.2억 위험 해소",
      },
    ],
    aiInsight: {
      paragraphs: [
        {
          text:
            "제안 단계 8개 중 후속 활동을 받은 건은 3개(40%)에 그칩니다. 제안 직후 3일 내 후속 활동을 받은 딜은 100% 계약/협상으로 진전된 반면, 미수행 딜은 모두 14일 이상 정체로 이어졌습니다.",
        },
        {
          text:
            "소개 채널 ROI는 콜드 메일 대비 12배 차이를 보입니다. 이번 주에도 소개 1건이 2.7억(블루마켓 협상 포함)을 만들었습니다. 5월 영업 자원의 60% 이상을 소개 채널에 배치하는 것을 권장합니다.",
        },
        {
          text:
            "마감 임박 4건 중 2건이 7일 이상 후속 활동이 없습니다. 자동 트리거 룰 도입 시 후속 활동률을 40% → 80%까지 끌어올릴 수 있습니다.",
        },
      ],
      quickWin: { label: "제안 후 자동 후속 트리거", href: "/actions#patterns" },
    },
    coachNote:
      "제안서를 8개 보내는 영업보다, 3개를 보내고 8번 후속하는 영업이 매출이 큽니다. 다음 주는 보내지 마시고, 보낸 것을 챙기세요.",
  },
  {
    id: "w-2026-04-07",
    periodLabel: "2026-04-07 ~ 04-13",
    sentAt: "2026-04-14 09:00",
    headline:
      "신규 리드 7건 유입으로 파이프라인 가동 시작. 채널별 ROI 격차는 4배까지 벌어짐",
    headlineTone: "win",
    pipeline: { lead: 18, meeting: 11, proposal: 7, contract: 2, active: 15, done: 9, fail: 2 },
    pipelineDelta: { lead: 3, meeting: 1, done: 1, fail: 1 },
    kpi: {
      newLeads: { value: "7", delta: "+2 WoW", tone: "good", trend: [3, 4, 5, 4, 5, 7] },
      leadToMeeting: { value: "28%", delta: "-3%p · 목표 35%", tone: "warn", trend: [35, 33, 30, 31, 28] },
      activeAmount: { value: "1.6억", delta: "+0.2억 WoW", tone: "good", trend: [1.1, 1.2, 1.3, 1.4, 1.4, 1.6] },
      avgDealSize: { value: "0.94억", delta: "전주 동일", tone: "flat", trend: [0.85, 0.88, 0.9, 0.92, 0.94, 0.94] },
      salesVelocity: { value: "0.42억", delta: "+5% WoW · 주당", tone: "flat", trend: [0.32, 0.35, 0.38, 0.4, 0.4, 0.42] },
      closing: { value: "2건", delta: "4/20까지 D-7", tone: "flat", trend: [1, 1, 2, 2, 2] },
    },
    funnel: [
      { label: "리드 → 미팅", current: 28, prev: 31, target: 35 },
      { label: "미팅 → 제안", current: 55, prev: 50, target: 60 },
      { label: "제안 → 계약", current: 9, prev: 11, target: 15 },
    ],
    bottleneckNote:
      "리드는 잘 들어오고 있으나, 첫 응답까지 평균 4.2일이 걸립니다. 업계 벤치마크 1.8일 대비 233% 길어 리드→미팅 전환율을 낮추고 있습니다.",
    channels: [
      { source: "소개", leads: 1, deals: 1, amountText: "1.8억", amountValue: 1.8, winRatePct: 100, trend: "up" },
      { source: "콜드 메일", leads: 4, deals: 1, amountText: "1.2억", amountValue: 1.2, winRatePct: 25, trend: "flat" },
      { source: "인바운드", leads: 2, deals: 1, amountText: "0.9억", amountValue: 0.9, winRatePct: 50, trend: "up" },
      { source: "전시회", leads: 0, deals: 0, amountText: "0", amountValue: 0, winRatePct: 0, trend: "flat" },
    ],
    winLoss: {
      wins: [
        { name: "큐브팩토리", note: "1.8억 (3개월 SNS 광고)" },
      ],
      risks: [
        { name: "워크라운지", note: "18일 정체로 위험 등급 진입" },
      ],
      moves: [
        { name: "페이브릿지", note: "미팅 → 제안 (2.0억)" },
        { name: "별빛스튜디오", note: "리드 → 미팅" },
        { name: "홈드림", note: "리드 → 미팅" },
      ],
    },
    riskDeals: [
      { name: "워크라운지", amountText: "1.4억", reason: "사업개발팀장 응답 지연 18일. 의사결정 라인 확인 필요", meta: "황민주 / 사업개발팀장", daysSilent: 18 },
      { name: "위저드에듀", amountText: "0.8억", reason: "의사결정 라인 변경 가능성. 14일째 응답 없음", meta: "강희연 / 운영팀장", daysSilent: 14 },
      { name: "(주)다온소프트", amountText: "1.2억", reason: "제안 발송 직전 단계, 일정 조율 답변 지연", meta: "박지영 / 마케팅팀장", daysSilent: 5 },
    ],
    momentumDeals: [
      { name: "큐브팩토리", amountText: "1.8억", reason: "컨택 후 14일 만에 계약. 인바운드+소개 콤보", meta: "오민혁 / 그로스 매니저", daysToClose: 0 },
      { name: "별빛스튜디오", amountText: "1.1억", reason: "첫 미팅 후 5일 내 견적 요청", meta: "정한솔 / 콘텐츠 리드", daysToClose: 12 },
      { name: "페이브릿지", amountText: "2.0억", reason: "미팅 → 제안 7일. 결정자 라인 명확", meta: "한지민 / B2B 그로스", daysToClose: 14 },
    ],
    nextWeekBets: [
      {
        title: "다온소프트 제안서 발송",
        reason: "미팅 이미 진행, 자료 발송만 남음. 골든 윈도우 활용",
        impact: "1.2억 단계 진전",
      },
      {
        title: "콜드 메일 발송량 30% 축소, 소개·인바운드 집중",
        reason: "소개 ROI 1.8억 vs 콜드 0.3억. 4배 차이",
        impact: "동일 시간 대비 매출 +60%",
      },
      {
        title: "워크라운지 의사결정자 우회 접촉",
        reason: "현 컨택 18일 무응답. 대체 라인 시도",
        impact: "1.4억 위험 해소 시도",
      },
    ],
    aiInsight: {
      paragraphs: [
        {
          text:
            "신규 리드 유입은 정상이나, 평균 첫 응답 시간이 4.2일로 업계 벤치마크 1.8일 대비 233% 길어요. 자동 응답 룰 도입 시 리드→미팅 전환율을 28% → 35%로 끌어올릴 수 있습니다.",
        },
        {
          text:
            "콜드 메일 ROI(0.3억/주)와 소개 ROI(1.8억/주)의 격차가 6배입니다. 다만 콜드 메일은 신규 시장 확장 채널이므로 즉시 중단보다는 ROI 측정 사이클 4주 추가 후 결정을 권장합니다.",
        },
        {
          text:
            "워크라운지·위저드에듀 두 건이 합계 2.2억 규모로 정체 상태입니다. 4월 안에 의사결정자 확인이 안 되면 5월 매출 예측에서 제외하시는 것을 권장합니다.",
        },
      ],
      quickWin: { label: "리드 첫 응답 자동화 룰", href: "/actions#patterns" },
    },
    coachNote:
      "리드를 더 늘리지 마세요. 응답을 빠르게 하세요. 4.2일은 곧 잠재 매출 0.6억의 누수입니다.",
  },
];

export function findWeekReport(id: string): WeekReport | undefined {
  return weeklyReports.find((w) => w.id === id);
}
