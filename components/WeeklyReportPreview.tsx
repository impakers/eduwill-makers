type PipelineCellProps = {
  bg: string;
  num: string;
  lbl: string;
  value: number;
  delta?: number;
  label: string;
};

function PipelineCell({ bg, num, lbl, value, delta, label }: PipelineCellProps) {
  return (
    <div className={`${bg} rounded p-2`}>
      <div className={`font-bold ${num} text-base`}>
        {value}
        {delta !== undefined && (
          <span className="text-emerald-600 text-[10px] ml-1 font-normal">+{delta}</span>
        )}
      </div>
      <div className={`${lbl} text-[11px]`}>{label}</div>
    </div>
  );
}

export default function WeeklyReportPreview({
  periodLabel = "2026-04-21 ~ 04-27",
}: {
  periodLabel?: string;
}) {
  return (
    <article className="bg-white">
      <header className="border-b border-slate-200 pb-4 mb-5">
        <div className="text-[11px] uppercase tracking-wider text-slate-500">
          Makers — Weekly Sales Report
        </div>
        <h2 className="mt-1 text-lg font-bold text-slate-900">주간 영업 요약</h2>
        <div className="mt-1 text-xs text-slate-500">{periodLabel}</div>
      </header>

      <section className="mb-5">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          파이프라인
        </h3>
        <div className="grid grid-cols-7 gap-1 text-center">
          <PipelineCell bg="bg-indigo-50" num="text-indigo-800" lbl="text-indigo-700" value={24} label="리드" />
          <PipelineCell bg="bg-cyan-50" num="text-cyan-800" lbl="text-cyan-700" value={14} delta={2} label="미팅" />
          <PipelineCell bg="bg-amber-50" num="text-amber-800" lbl="text-amber-700" value={9} delta={1} label="제안" />
          <PipelineCell bg="bg-emerald-50" num="text-emerald-800" lbl="text-emerald-700" value={4} label="계약" />
          <PipelineCell bg="bg-blue-50" num="text-blue-800" lbl="text-blue-700" value={18} label="진행" />
          <PipelineCell bg="bg-slate-100" num="text-slate-700" lbl="text-slate-600" value={12} delta={1} label="완료" />
          <PipelineCell bg="bg-rose-50" num="text-rose-800" lbl="text-rose-700" value={3} label="실패" />
        </div>
      </section>

      <section className="mb-5">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          핵심 지표
        </h3>
        <div className="grid grid-cols-4 gap-2 text-sm">
          <div className="border border-slate-200 rounded p-3">
            <div className="text-[11px] text-slate-500">신규 리드</div>
            <div className="font-bold text-slate-900">5</div>
          </div>
          <div className="border border-slate-200 rounded p-3">
            <div className="text-[11px] text-slate-500">전환 (리드→미팅)</div>
            <div className="font-bold text-slate-900">2</div>
          </div>
          <div className="border border-slate-200 rounded p-3">
            <div className="text-[11px] text-slate-500">진행중 딜 합계</div>
            <div className="font-bold text-slate-900">
              2.4억 <span className="text-emerald-600 text-[11px] font-normal">+0.6억</span>
            </div>
          </div>
          <div className="border border-slate-200 rounded p-3">
            <div className="text-[11px] text-slate-500">마감 임박</div>
            <div className="font-bold text-slate-900">3건</div>
          </div>
        </div>
      </section>

      <section className="mb-5">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          주요 변화
        </h3>
        <table className="w-full text-sm border border-slate-200">
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-3 py-2 w-20 text-[11px] text-emerald-700 font-medium align-top">신규 계약</td>
              <td className="px-3 py-2 text-slate-700">쿠팡브랜드솔루션 4.5억 (3개월 통합 캠페인)</td>
            </tr>
            <tr>
              <td className="px-3 py-2 text-[11px] text-rose-700 font-medium align-top">위험 추가</td>
              <td className="px-3 py-2 text-slate-700">(주)한빛소프트 — 14일 무응답으로 위험 등급 진입</td>
            </tr>
            <tr>
              <td className="px-3 py-2 text-[11px] text-amber-700 font-medium align-top">단계 변경</td>
              <td className="px-3 py-2 text-slate-700">멋쟁이사자처럼 미팅 → 제안</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          다음 주 우선 액션
        </h3>
        <ol className="text-sm text-slate-700 space-y-1.5 list-decimal list-inside">
          <li>위험 기업 5곳 우선 접촉 (한빛 / 해리포터에듀 외 3곳)</li>
          <li>마감 임박 딜 3건 점검 (쿠팡 중간보고 / 멋사 컨펌 / 한빛 후속)</li>
          <li>4월 신규 리드 5곳 첫 미팅 제안</li>
        </ol>
      </section>
    </article>
  );
}
