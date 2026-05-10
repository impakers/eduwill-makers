export type CompanyStatus =
  | "lead"
  | "meeting"
  | "proposal"
  | "contract"
  | "active"
  | "done"
  | "fail";

export type DealStage =
  | "proposal"
  | "negotiation"
  | "active"
  | "done"
  | "fail";

export type ActivityType =
  | "meeting"
  | "call"
  | "mail"
  | "proposal"
  | "report";

export type Industry =
  | "SaaS"
  | "이커머스"
  | "교육"
  | "금융"
  | "F&B"
  | "콘텐츠"
  | "출판"
  | "기타";

export type CompanySize = "10명 미만" | "10~49명" | "50~99명" | "100명 이상";

export type Source = "인바운드" | "콜드 메일" | "소개" | "전시회" | "기타";

export type DealType = "SNS 광고" | "콘텐츠 패키지" | "퍼포먼스" | "통합 캠페인";

export type AiSignal = "risk" | "normal" | "good";

export type ActionPriority = "immediate" | "thisweek" | "someday";

export interface Company {
  id: string;
  name: string;
  industry: Industry;
  size: CompanySize;
  source: Source;
  status: CompanyStatus;
  riskFlag?: boolean;
  contactName: string;
  contactTitle: string;
  contactEmail: string;
  contactPhone: string;
  registeredAt: string;
  lastActivityAt: string;
  dealCount: number;
  dealAmountWon: number;
}

export interface Deal {
  id: string;
  companyId: string;
  name: string;
  type: DealType;
  amountWon: number;
  startDate: string;
  endDate: string;
  stage: DealStage;
  aiSignal?: AiSignal;
  note?: string;
}

export interface Activity {
  id: string;
  companyId: string;
  dealId?: string;
  type: ActivityType;
  summary: string;
  nextAction?: string;
  nextActionDue?: string;
  occurredAt: string;
  durationMin?: number;
  attendees?: string;
  fileName?: string;
}

export interface NextAction {
  id: string;
  companyId: string;
  priority: ActionPriority;
  title: string;
  description: string;
  dueLabel?: string;
  evidenceActivityId?: string;
  evidenceLabel?: string;
  status?: CompanyStatus;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member";
  status: "active" | "pending";
  initial: string;
}
