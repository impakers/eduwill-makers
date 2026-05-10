import type { CompanyStatus, DealStage } from "@/lib/types";

const companyLabel: Record<CompanyStatus, string> = {
  lead: "리드",
  meeting: "미팅",
  proposal: "제안",
  contract: "계약",
  active: "진행중",
  done: "완료",
  fail: "실패",
};

export function CompanyStagePill({
  status,
  risk,
}: {
  status: CompanyStatus;
  risk?: boolean;
}) {
  if (risk) {
    return <span className="stage-pill stage-risk">위험</span>;
  }
  return <span className={`stage-pill stage-${status}`}>{companyLabel[status]}</span>;
}

const dealLabel: Record<DealStage, string> = {
  proposal: "제안중",
  negotiation: "협상중",
  active: "진행중",
  done: "완료",
  fail: "실패",
};

export function DealStagePill({ stage }: { stage: DealStage }) {
  const cls =
    stage === "proposal"
      ? "stage-proposal"
      : stage === "negotiation"
        ? "stage-meeting"
        : stage === "active"
          ? "stage-active"
          : stage === "done"
            ? "stage-done"
            : "stage-fail";
  return <span className={`stage-pill ${cls}`}>{dealLabel[stage]}</span>;
}
