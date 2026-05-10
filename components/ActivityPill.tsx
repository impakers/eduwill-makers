import type { ActivityType } from "@/lib/types";

const label: Record<ActivityType, string> = {
  meeting: "미팅",
  call: "통화",
  mail: "메일",
  proposal: "제안서",
  report: "보고",
};

export default function ActivityPill({ type }: { type: ActivityType }) {
  return <span className={`act-pill act-${type}`}>{label[type]}</span>;
}
