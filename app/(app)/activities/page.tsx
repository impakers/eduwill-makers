"use client";

import Link from "next/link";
import { useState } from "react";
import Modal from "@/components/Modal";

export default function ActivitiesPage() {
  const [openAct, setOpenAct] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">활동</h1>
          <p className="text-xs text-slate-500">미팅·통화·메일 등 모든 접점 이력입니다.</p>
        </div>
        <button
          onClick={() => setOpenAct(true)}
          className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          + 활동 추가
        </button>
      </header>

      <div className="p-8 space-y-4">
        <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-2">
          <input
            type="text"
            placeholder="요약·기업 검색"
            className="flex-1 px-3 py-1.5 text-sm border border-slate-300 rounded-md"
          />
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>전체 종류</option>
            <option>미팅</option>
            <option>통화</option>
            <option>메일</option>
            <option>제안서</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>전체 기업</option>
            <option>(주)한빛소프트</option>
            <option>쿠팡브랜드솔루션</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>최근 30일</option>
            <option>이번 주</option>
            <option>최근 3개월</option>
          </select>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
          <div className="flex-1 text-sm text-slate-700">
            <span className="font-semibold text-amber-900">AI 인사이트</span>
            <span className="text-slate-500"> · </span>
            최근 30일 활동 142건 중{" "}
            <span className="font-bold text-rose-700">22건(15%)</span>이 '다음 액션' 미입력 상태입니다.{" "}
            <Link href="/actions#patterns" className="text-indigo-600 hover:underline">
              개선 액션 보기 →
            </Link>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg">
          <DateHeader date="2026-04-27 (오늘)" first />
          <ul className="divide-y divide-slate-100">
            <Row
              time="09:30"
              type="call"
              typeLabel="통화"
              text="한진샐러드 / 장유진 — 첫 미팅 일정 조율"
              meta="15분 · 다음 액션: 4/30 미팅 진행"
              href="/companies/c5"
            />
            <Row
              time="11:00"
              type="meeting"
              typeLabel="미팅"
              text="쿠팡브랜드솔루션 / 김민수 — 4월 캠페인 결과 공유"
              meta="45분 · 다음 액션: 4/30 중간보고 자료 송부"
              href="/companies/c2"
            />
          </ul>

          <DateHeader date="2026-04-25 (금)" />
          <ul className="divide-y divide-slate-100">
            <Row
              time="14:00"
              type="mail"
              typeLabel="메일"
              text="텀블벅스튜디오 / 정한솔 — 회의록 송부"
              metaWarn="'다음 액션' 미입력"
              href="/companies/c4"
            />
          </ul>

          <DateHeader date="2026-04-23 (수)" />
          <ul className="divide-y divide-slate-100">
            <Row
              time="15:30"
              type="meeting"
              typeLabel="미팅"
              text="(주)한빛소프트 / 박지영 — 4월 광고안 검토"
              meta="참석: 본사 영업팀 2명 · 다음 액션: 4/30 견적 송부"
              href="/companies/c1"
            />
          </ul>

          <DateHeader date="2026-04-21 (월)" />
          <ul className="divide-y divide-slate-100">
            <Row
              time="10:00"
              type="proposal"
              typeLabel="제안서"
              text="멋쟁이사자처럼 / 이수영 — 1차 제안서 발송"
              meta="파일: 멋사_제안서_v1.pdf · 다음 액션: 응답 대기"
              href="/companies/c3"
            />
            <Row
              time="16:00"
              type="call"
              typeLabel="통화"
              text="제로카페 / 윤소희 — 계약 조건 협의"
              meta="25분 · 다음 액션: 4/27 계약서 송부"
              href="/companies/c6"
            />
          </ul>

          <div className="px-5 py-3 text-center text-xs text-slate-500 border-t border-slate-100">
            … 더 보기 (총 142건)
          </div>
        </div>
      </div>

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
          <Field label="고객 기업">
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option>(주)한빛소프트</option>
              <option>쿠팡브랜드솔루션</option>
              <option>멋쟁이사자처럼</option>
            </select>
          </Field>
          <Field label="종류">
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option>미팅</option>
              <option>통화</option>
              <option>메일</option>
              <option>제안서</option>
              <option>보고</option>
            </select>
          </Field>
          <Field label="요약">
            <textarea rows={2} className="w-full px-3 py-2 border border-slate-300 rounded-md" />
          </Field>
          <Field label="다음 액션" required>
            <input
              type="text"
              placeholder="예: 4/30 견적 송부"
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </Field>
          <Field label="활동 일시">
            <input type="datetime-local" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
          </Field>
        </div>
      </Modal>
    </>
  );
}

function DateHeader({ date, first }: { date: string; first?: boolean }) {
  return (
    <div
      className={`px-5 py-3 ${first ? "" : "border-t"} border-b border-slate-100 text-xs text-slate-500 font-semibold uppercase`}
    >
      {date}
    </div>
  );
}

function Row({
  time,
  type,
  typeLabel,
  text,
  meta,
  metaWarn,
  href,
}: {
  time: string;
  type: string;
  typeLabel: string;
  text: string;
  meta?: string;
  metaWarn?: string;
  href: string;
}) {
  return (
    <li className="px-5 py-3 flex gap-4 items-start">
      <div className="w-12 text-xs text-slate-500 pt-0.5">{time}</div>
      <span className={`act-pill act-${type}`}>{typeLabel}</span>
      <div className="flex-1">
        <div className="text-sm text-slate-800">{text}</div>
        {meta && <div className="text-xs text-slate-500 mt-0.5">{meta}</div>}
        {metaWarn && <div className="text-xs text-rose-600 mt-0.5">{metaWarn}</div>}
      </div>
      <Link href={href} className="text-xs text-indigo-600">
        상세
      </Link>
    </li>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs text-slate-600 mb-1">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
    </div>
  );
}
