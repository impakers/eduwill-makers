"use client";

import Link from "next/link";
import { use, useState } from "react";
import Modal from "@/components/Modal";
import { CompanyStagePill, DealStagePill } from "@/components/StagePill";
import {
  activitiesByCompany,
  dealsByCompany,
  findCompany,
  formatWon,
} from "@/lib/mock";

const COMPANY_LABEL: Record<string, string> = {
  lead: "리드",
  meeting: "미팅",
  proposal: "제안",
  contract: "계약",
  active: "진행중",
  done: "완료",
  fail: "실패",
};

const ACT_TYPE_LABEL: Record<string, string> = {
  meeting: "미팅",
  call: "통화",
  mail: "메일",
  proposal: "제안서",
  report: "보고",
};

export default function CompanyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const company = findCompany(id);
  const [openApply, setOpenApply] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDeal, setOpenDeal] = useState(false);
  const [openAct, setOpenAct] = useState(false);
  const [openEditAi, setOpenEditAi] = useState(false);

  if (!company) {
    return (
      <div className="p-8">
        <p className="text-sm text-slate-500">기업을 찾을 수 없어.</p>
        <Link href="/companies" className="text-indigo-600 hover:underline text-sm">
          ← 목록으로
        </Link>
      </div>
    );
  }

  const cDeals = dealsByCompany(id);
  const cActs = activitiesByCompany(id);
  const totalAmount = cDeals.reduce((sum, d) => sum + d.amountWon, 0);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-800">대시보드</Link>
          <span>/</span>
          <Link href="/companies" className="hover:text-slate-800">고객 기업</Link>
          <span>/</span>
          <span className="text-slate-900 font-medium">{company.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpenEdit(true)}
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
          >
            수정
          </button>
          <button
            onClick={() => setOpenDeal(true)}
            className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            + 딜 추가
          </button>
        </div>
      </header>

      <div className="p-8 space-y-6">
        <section className="bg-white border border-slate-200 rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-slate-900">{company.name}</h2>
                <CompanyStagePill status={company.status} risk={company.riskFlag} />
                {company.riskFlag && <span className="text-xs text-slate-500">14일 무응답</span>}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-x-8 gap-y-2 text-sm">
                <Cell label="산업" value={company.industry} />
                <Cell label="규모" value={company.size} />
                <Cell label="출처" value={company.source} />
                <Cell label="등록일" value={company.registeredAt} />
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500">현재 상태</div>
              <select
                className="mt-1 px-3 py-1.5 text-sm border border-slate-300 rounded-md"
                defaultValue={company.status}
              >
                {Object.entries(COMPANY_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <hr className="my-5 border-slate-100" />

          <div className="flex items-center gap-6">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-sm font-bold">
              {company.contactName.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="text-base font-semibold text-slate-900">{company.contactName}</div>
              <div className="text-sm text-slate-600">{company.contactTitle}</div>
            </div>
            <div className="text-sm text-slate-700">{company.contactEmail}</div>
            <div className="text-sm text-slate-700">{company.contactPhone}</div>
          </div>
        </section>

        {company.riskFlag && (
          <section className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                  🤖 다음 액션 추천
                  <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-medium">
                    AI
                  </span>
                </div>
                <div className="mt-2 text-sm text-slate-800">
                  제안서 발송 후 14일째 응답 없음. 의사결정 기간이 일반적으로 7~10일임을 고려할 때{" "}
                  <span className="font-medium">4/29 안에 후속 통화</span> 권장.
                </div>
                <div className="mt-1 text-xs text-amber-700">
                  근거: activities #142 (2026-04-15 제안서 발송), 이후 활동 없음
                </div>
              </div>
              <div className="flex flex-col gap-1 ml-4">
                <button
                  onClick={() => setOpenApply(true)}
                  className="px-3 py-1.5 text-xs bg-indigo-600 text-white rounded-md whitespace-nowrap"
                >
                  활동에 추가
                </button>
                <button
                  onClick={() => setOpenEditAi(true)}
                  className="px-3 py-1.5 text-xs border border-slate-300 bg-white rounded-md whitespace-nowrap"
                >
                  수정
                </button>
                <button className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-800">무시</button>
              </div>
            </div>
          </section>
        )}

        <section className="bg-white border border-slate-200 rounded-lg">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">진행/완료 딜</h3>
            <span className="text-xs text-slate-500">
              전체 {cDeals.length}건 · 합계 {formatWon(totalAmount)}원
            </span>
          </div>
          {cDeals.length === 0 ? (
            <div className="px-5 py-6 text-sm text-slate-500 text-center">진행 중인 딜 없음</div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                <tr>
                  <th className="text-left px-4 py-2">프로젝트</th>
                  <th className="text-left px-4 py-2">종류</th>
                  <th className="text-right px-4 py-2">금액</th>
                  <th className="text-left px-4 py-2">기간</th>
                  <th className="text-left px-4 py-2">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cDeals.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50">
                    <td className="px-4 py-2 font-medium text-slate-900">{d.name}</td>
                    <td className="px-4 py-2 text-slate-600">{d.type}</td>
                    <td className="px-4 py-2 text-right text-slate-800">{formatWon(d.amountWon)}</td>
                    <td className="px-4 py-2 text-slate-600">
                      {d.startDate} ~ {d.endDate}
                    </td>
                    <td className="px-4 py-2">
                      <DealStagePill stage={d.stage} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-lg">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">활동 이력</h3>
            <button
              onClick={() => setOpenAct(true)}
              className="px-2 py-1 text-xs border border-slate-300 rounded hover:bg-slate-50"
            >
              + 활동 추가
            </button>
          </div>
          <ul className="divide-y divide-slate-100">
            {cActs.length === 0 ? (
              <li className="px-5 py-6 text-sm text-slate-500 text-center">활동 이력 없음</li>
            ) : (
              cActs.map((a) => (
                <li key={a.id} className="px-5 py-3 flex gap-4">
                  <div className="w-12 text-xs text-slate-500 pt-0.5">{a.occurredAt.slice(5, 10)}</div>
                  <div className="w-16">
                    <span className={`act-pill act-${a.type}`}>{ACT_TYPE_LABEL[a.type]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-slate-800">{a.summary}</div>
                    {a.attendees && (
                      <div className="text-xs text-slate-500">참석: {a.attendees}</div>
                    )}
                    {a.fileName && (
                      <div className="text-xs text-slate-500">파일: {a.fileName}</div>
                    )}
                    {a.nextAction && (
                      <div className="mt-1 text-xs">
                        <span className="text-slate-500">다음 액션:</span>{" "}
                        <span className="text-slate-800 font-medium">{a.nextAction}</span>
                      </div>
                    )}
                  </div>
                </li>
              ))
            )}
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
        title="기업 정보 수정"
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
                alert("수정 완료 (샘플)");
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
            <label className="block text-xs text-slate-600 mb-1">회사명</label>
            <input
              type="text"
              defaultValue={company.name}
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">담당자</label>
            <input
              type="text"
              defaultValue={company.contactName}
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">직책</label>
            <input
              type="text"
              defaultValue={company.contactTitle}
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
        </div>
      </Modal>

      <Modal
        open={openDeal}
        onClose={() => setOpenDeal(false)}
        title="+ 새 딜 추가"
        footer={
          <>
            <button
              onClick={() => setOpenDeal(false)}
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
            >
              취소
            </button>
            <button
              onClick={() => {
                setOpenDeal(false);
                alert("저장 완료 (샘플)");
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
        open={openAct}
        onClose={() => setOpenAct(false)}
        title="+ 활동 추가"
        footer={
          <>
            <button
              onClick={() => setOpenAct(false)}
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
            >
              취소
            </button>
            <button
              onClick={() => {
                setOpenAct(false);
                alert("저장 완료 (샘플)");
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
            <label className="block text-xs text-slate-600 mb-1">종류</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option>미팅</option>
              <option>통화</option>
              <option>메일</option>
              <option>제안서</option>
              <option>보고</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">요약</label>
            <textarea rows={2} className="w-full px-3 py-2 border border-slate-300 rounded-md" />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">다음 액션</label>
            <input
              type="text"
              placeholder="예: 4/30 견적 송부"
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">활동 일시</label>
            <input type="datetime-local" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
          </div>
        </div>
      </Modal>

      <Modal
        open={openEditAi}
        onClose={() => setOpenEditAi(false)}
        title="AI 추천 수정"
        footer={
          <>
            <button
              onClick={() => setOpenEditAi(false)}
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
            >
              취소
            </button>
            <button
              onClick={() => {
                setOpenEditAi(false);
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
    </>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-slate-500 text-xs">{label}</span>
      <div className="text-slate-800">{value}</div>
    </div>
  );
}
