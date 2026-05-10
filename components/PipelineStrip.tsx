import Link from "next/link";
import { pipelineCounts } from "@/lib/mock";

const STAGES: {
  key: keyof typeof pipelineCounts;
  label: string;
  bg: string;
  hover: string;
  text: string;
  num: string;
}[] = [
  { key: "lead", label: "리드", bg: "bg-indigo-50", hover: "hover:bg-indigo-100", text: "text-indigo-700", num: "text-indigo-800" },
  { key: "meeting", label: "미팅", bg: "bg-cyan-50", hover: "hover:bg-cyan-100", text: "text-cyan-700", num: "text-cyan-800" },
  { key: "proposal", label: "제안", bg: "bg-amber-50", hover: "hover:bg-amber-100", text: "text-amber-700", num: "text-amber-800" },
  { key: "contract", label: "계약", bg: "bg-emerald-50", hover: "hover:bg-emerald-100", text: "text-emerald-700", num: "text-emerald-800" },
  { key: "active", label: "진행", bg: "bg-blue-50", hover: "hover:bg-blue-100", text: "text-blue-700", num: "text-blue-800" },
  { key: "done", label: "완료", bg: "bg-slate-100", hover: "hover:bg-slate-200", text: "text-slate-600", num: "text-slate-700" },
  { key: "fail", label: "실패", bg: "bg-rose-50", hover: "hover:bg-rose-100", text: "text-rose-700", num: "text-rose-800" },
];

export default function PipelineStrip() {
  return (
    <div className="grid grid-cols-7 gap-2 text-center text-xs">
      {STAGES.map((s) => (
        <Link
          key={s.key}
          href={`/companies?stage=${s.key}`}
          className={`block ${s.bg} ${s.hover} rounded p-2`}
        >
          <div className={`text-base font-bold ${s.num}`}>{pipelineCounts[s.key]}</div>
          <div className={s.text}>{s.label}</div>
        </Link>
      ))}
    </div>
  );
}
