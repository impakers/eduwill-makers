"use client";

import Link from "next/link";
import { useState } from "react";
import NewCompanyModal from "@/components/NewCompanyModal";
import { CompanyStagePill } from "@/components/StagePill";
import { companies, formatWon } from "@/lib/mock";

export default function CompaniesPage() {
  const [openNew, setOpenNew] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">고객</h1>
        </div>
        <button
          onClick={() => setOpenNew(true)}
          className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          + 신규 기업
        </button>
      </header>

      <div className="p-8 space-y-4">
        <div className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-4 flex items-center gap-2">
          <input
            type="text"
            placeholder="회사명·담당자 검색"
            className="flex-1 px-3 py-1.5 text-sm border border-slate-300 rounded-md"
          />
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>전체 상태</option>
            <option>리드</option>
            <option>미팅</option>
            <option>제안</option>
            <option>계약</option>
            <option>진행중</option>
            <option>완료</option>
            <option>실패</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>전체 산업</option>
            <option>SaaS</option>
            <option>이커머스</option>
            <option>교육</option>
            <option>금융</option>
            <option>F&B</option>
            <option>콘텐츠</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>전체 출처</option>
            <option>인바운드</option>
            <option>콜드 메일</option>
            <option>소개</option>
            <option>전시회</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>최근 30일</option>
            <option>최근 3개월</option>
            <option>전체</option>
          </select>
        </div>

        <div className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50/60 text-[11px] text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="text-left px-4 py-2"><input type="checkbox" /></th>
                <th className="text-left px-4 py-2">회사명</th>
                <th className="text-left px-4 py-2">담당자</th>
                <th className="text-left px-4 py-2">상태</th>
                <th className="text-left px-4 py-2">산업</th>
                <th className="text-left px-4 py-2">출처</th>
                <th className="text-right px-4 py-2">진행 딜</th>
                <th className="text-left px-4 py-2">마지막 활동</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {companies.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2"><input type="checkbox" /></td>
                  <td className="px-4 py-2 font-medium text-slate-900">
                    <Link href={`/companies/${c.id}`} className="hover:underline">{c.name}</Link>
                  </td>
                  <td className="px-4 py-2 text-slate-600">{c.contactName}</td>
                  <td className="px-4 py-2">
                    <CompanyStagePill status={c.status} risk={c.riskFlag} />
                  </td>
                  <td className="px-4 py-2 text-slate-600">{c.industry}</td>
                  <td className="px-4 py-2 text-slate-600">{c.source}</td>
                  <td className="px-4 py-2 text-right text-slate-700">
                    {c.dealCount === 0 ? "—" : `${c.dealCount} / ${formatWon(c.dealAmountWon)}`}
                  </td>
                  <td className="px-4 py-2 text-slate-500">{c.lastActivityAt}</td>
                  <td className="px-4 py-2 text-right">
                    <Link href={`/companies/${c.id}`} className="text-indigo-600 text-xs font-medium hover:underline">
                      ▶
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-4 py-3 text-xs text-slate-500 border-t border-slate-100 flex justify-between items-center">
            <span>총 84개 중 1~20 표시</span>
            <div className="flex gap-1">
              <button className="px-2 py-1 border border-slate-300 rounded">◀</button>
              <button className="px-2 py-1 border border-slate-300 rounded bg-indigo-600 text-white">1</button>
              <button className="px-2 py-1 border border-slate-300 rounded">2</button>
              <button className="px-2 py-1 border border-slate-300 rounded">3</button>
              <button className="px-2 py-1 border border-slate-300 rounded">4</button>
              <button className="px-2 py-1 border border-slate-300 rounded">5</button>
              <button className="px-2 py-1 border border-slate-300 rounded">▶</button>
            </div>
          </div>
        </div>
      </div>

      <NewCompanyModal open={openNew} onClose={() => setOpenNew(false)} />
    </>
  );
}
