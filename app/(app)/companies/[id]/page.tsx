"use client";

import Link from "next/link";
import { Fragment, use, useState } from "react";
import Modal from "@/components/Modal";
import { CompanyStagePill, DealStagePill } from "@/components/StagePill";
import {
  activitiesByCompany,
  dealsByCompany,
  findCompany,
  formatWon,
} from "@/lib/mock";
import type { CompanyStatus } from "@/lib/types";

const FUNNEL_STAGES: { key: CompanyStatus; label: string }[] = [
  { key: "lead", label: "리드" },
  { key: "meeting", label: "미팅" },
  { key: "proposal", label: "제안" },
  { key: "contract", label: "계약" },
  { key: "active", label: "진행중" },
  { key: "done", label: "완료" },
];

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
  const [status, setStatus] = useState<CompanyStatus>(company?.status ?? "lead");

  if (!company) {
    return (
      <div className="p-8">
        <p className="text-sm text-slate-500">기업을 찾을 수 없습니다.</p>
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
          <Link href="/companies" className="hover:text-slate-800">고객</Link>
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
        <section className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-slate-900">{company.name}</h2>
                <CompanyStagePill status={status} risk={company.riskFlag} />
                {company.riskFlag && <span className="text-xs text-slate-500">14일 무응답</span>}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-x-8 gap-y-2 text-sm">
                <Cell label="산업" value={company.industry} />
                <Cell label="규모" value={company.size} />
                <Cell label="출처" value={company.source} />
                <Cell label="등록일" value={company.registeredAt} />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="text-xs text-slate-500 mb-3">현재 단계 · 클릭해서 변경</div>
            <StageFunnel current={status} onChange={setStatus} />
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
          <section className="bg-amber-50/80 border border-amber-200/70 rounded-2xl p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                  다음 액션 추천
                  <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-medium">
                    AI
                  </span>
                </div>
                <div className="mt-2 text-sm text-slate-800">
                  제안서 발송 후 14일째 응답이 없습니다. 의사결정 기간이 일반적으로 7~10일임을 고려할 때{" "}
                  <span className="font-medium">4/29 안에 후속 통화</span>를 권장드립니다.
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
              </div>
            </div>
          </section>
        )}

        <section className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">진행/완료 딜</h3>
            <span className="text-xs text-slate-500">
              전체 {cDeals.length}건 · 합계 {formatWon(totalAmount)}원
            </span>
          </div>
          {cDeals.length === 0 ? (
            <div className="px-5 py-6 text-sm text-slate-500 text-center">진행 중인 딜이 없습니다.</div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-slate-50/60 text-[11px] text-slate-500 uppercase tracking-wider">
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
                    <td className="px-4 py-2 text-right text-slate-800 tabular-nums font-semibold">{formatWon(d.amountWon)}</td>
                    <td className="px-4 py-2 text-slate-600 tabular-nums">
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

        <section className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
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
              <li className="px-5 py-6 text-sm text-slate-500 text-center">활동 이력이 없습니다.</li>
            ) : (
              cActs.map((a) => (
                <li key={a.id} className="px-5 py-3 flex gap-4">
                  <div className="w-12 text-xs text-slate-500 pt-0.5 tabular-nums">{a.occurredAt.slice(5, 10)}</div>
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
        title="활동에 추가됨"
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
        <p className="text-sm text-slate-600">activities 테이블에 '다음 액션'으로 등록되었습니다.</p>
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

function StageFunnel({
  current,
  onChange,
}: {
  current: CompanyStatus;
  onChange: (next: CompanyStatus) => void;
}) {
  const isFail = current === "fail";
  const currentIdx = FUNNEL_STAGES.findIndex((s) => s.key === current);

  return (
    <div className="flex items-start gap-3">
      <div className="flex items-start flex-1">
        {FUNNEL_STAGES.map((stage, i) => {
          const past = !isFail && i < currentIdx;
          const active = !isFail && i === currentIdx;
          const connectorActive = !isFail && i < currentIdx;

          return (
            <Fragment key={stage.key}>
              <button
                type="button"
                onClick={() => onChange(stage.key)}
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
                style={{ minWidth: 56 }}
              >
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition ${
                    active
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-md ring-4 ring-indigo-100"
                      : past
                      ? "bg-indigo-600 border-indigo-600 text-white"
                      : "bg-white border-slate-300 text-slate-400 group-hover:border-indigo-400 group-hover:text-indigo-500"
                  }`}
                >
                  {past ? "✓" : i + 1}
                </span>
                <span
                  className={`text-xs whitespace-nowrap ${
                    active
                      ? "font-semibold text-indigo-700"
                      : past
                      ? "text-slate-700"
                      : "text-slate-400"
                  }`}
                >
                  {stage.label}
                </span>
              </button>
              {i < FUNNEL_STAGES.length - 1 && (
                <div
                  className={`flex-1 h-[2px] mt-[19px] transition ${
                    connectorActive ? "bg-indigo-600" : "bg-slate-200"
                  }`}
                />
              )}
            </Fragment>
          );
        })}
      </div>
      <div className="w-px self-stretch bg-slate-200 mx-2 mt-1 mb-6" />
      <button
        type="button"
        onClick={() => onChange("fail")}
        className="flex flex-col items-center gap-1.5 group focus:outline-none"
        style={{ minWidth: 56 }}
      >
        <span
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition ${
            isFail
              ? "bg-rose-600 border-rose-600 text-white shadow-md ring-4 ring-rose-100"
              : "bg-white border-slate-300 text-slate-400 group-hover:border-rose-400 group-hover:text-rose-500"
          }`}
        >
          ✕
        </span>
        <span
          className={`text-xs whitespace-nowrap ${
            isFail ? "font-semibold text-rose-700" : "text-slate-400"
          }`}
        >
          실패
        </span>
      </button>
    </div>
  );
}
