"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Modal from "@/components/Modal";

type ActRow = {
  date: string;
  dateLabel: string;
  time: string;
  type: "call" | "meeting" | "mail" | "proposal" | "report";
  typeLabel: string;
  text: string;
  meta?: string;
  metaWarn?: string;
  href: string;
};

const ALL: ActRow[] = [
  { date: "2026-04-27", dateLabel: "2026-04-27 (월)", time: "09:30", type: "call", typeLabel: "통화", text: "푸른샐러드 / 장유진 — 첫 미팅 일정 조율", meta: "15분 · 다음 액션: 4/30 미팅 진행", href: "/companies/c5" },
  { date: "2026-04-27", dateLabel: "2026-04-27 (월)", time: "11:00", type: "meeting", typeLabel: "미팅", text: "블루마켓브랜드 / 김민수 — 4월 캠페인 결과 공유", meta: "45분 · 참석: 명시연, 김운영, 김민수 · 다음 액션: 4/30 중간보고 자료 송부", href: "/companies/c2" },
  { date: "2026-04-27", dateLabel: "2026-04-27 (월)", time: "14:20", type: "mail", typeLabel: "메일", text: "(주)다온소프트 / 박지영 — 견적 리마인드 메일", meta: "다음 액션: 4/29 후속 통화", href: "/companies/c1" },
  { date: "2026-04-26", dateLabel: "2026-04-26 (일)", time: "10:00", type: "proposal", typeLabel: "제안서", text: "청솔스쿨 / 이수영 — 1차 제안서 발송", meta: "파일: 청솔_제안서_v1.pdf · 다음 액션: 응답 대기", href: "/companies/c3" },
  { date: "2026-04-26", dateLabel: "2026-04-26 (일)", time: "13:30", type: "mail", typeLabel: "메일", text: "블루마켓브랜드 / 김민수 — 캠페인 보고 요약 전달", meta: "다음 액션: 4/27 미팅에서 상세 공유", href: "/companies/c2" },
  { date: "2026-04-25", dateLabel: "2026-04-25 (금)", time: "11:00", type: "call", typeLabel: "통화", text: "푸른샐러드 / 장유진 — 도입 일정 사전 점검", meta: "10분", href: "/companies/c5" },
  { date: "2026-04-25", dateLabel: "2026-04-25 (금)", time: "14:00", type: "mail", typeLabel: "메일", text: "별빛스튜디오 / 정한솔 — 회의록 송부", metaWarn: "'다음 액션' 미입력", href: "/companies/c4" },
  { date: "2026-04-25", dateLabel: "2026-04-25 (금)", time: "17:10", type: "report", typeLabel: "보고", text: "본사 영업주간보고 — 4주차 정리", meta: "내부", href: "/reports" },
  { date: "2026-04-24", dateLabel: "2026-04-24 (목)", time: "09:50", type: "mail", typeLabel: "메일", text: "그루카페 / 윤소희 — 계약서 초안 발송", meta: "다음 액션: 4/28 회신 확인", href: "/companies/c6" },
  { date: "2026-04-24", dateLabel: "2026-04-24 (목)", time: "15:00", type: "meeting", typeLabel: "미팅", text: "출판마케팅 본부 / 정유미 — 갱신 협의 1차", meta: "60분 · 다음 액션: 5/2 견적 비교안 송부", href: "/companies/c7" },
  { date: "2026-04-23", dateLabel: "2026-04-23 (수)", time: "10:30", type: "call", typeLabel: "통화", text: "청솔스쿨 / 이수영 — 제안서 사전 브리핑", meta: "20분", href: "/companies/c3" },
  { date: "2026-04-23", dateLabel: "2026-04-23 (수)", time: "15:30", type: "meeting", typeLabel: "미팅", text: "(주)다온소프트 / 박지영 — 4월 광고안 검토", meta: "60분 · 참석: 본사 영업팀 2명 · 다음 액션: 4/30 견적 송부", href: "/companies/c1" },
  { date: "2026-04-22", dateLabel: "2026-04-22 (화)", time: "11:20", type: "mail", typeLabel: "메일", text: "별빛스튜디오 / 정한솔 — 사례 자료 요청 회신", metaWarn: "'다음 액션' 미입력", href: "/companies/c4" },
  { date: "2026-04-22", dateLabel: "2026-04-22 (화)", time: "16:40", type: "call", typeLabel: "통화", text: "블루마켓브랜드 / 김민수 — 보고 일정 조율", meta: "12분 · 다음 액션: 4/27 미팅", href: "/companies/c2" },
  { date: "2026-04-21", dateLabel: "2026-04-21 (월)", time: "10:00", type: "proposal", typeLabel: "제안서", text: "청솔스쿨 / 이수영 — 1차 제안서 발송", meta: "파일: 청솔_제안서_v1.pdf · 다음 액션: 응답 대기", href: "/companies/c3" },
  { date: "2026-04-21", dateLabel: "2026-04-21 (월)", time: "13:00", type: "meeting", typeLabel: "미팅", text: "푸른샐러드 / 장유진 — 사전 인터뷰", meta: "30분", href: "/companies/c5" },
  { date: "2026-04-21", dateLabel: "2026-04-21 (월)", time: "16:00", type: "call", typeLabel: "통화", text: "그루카페 / 윤소희 — 계약 조건 협의", meta: "25분 · 다음 액션: 4/24 계약서 송부", href: "/companies/c6" },
  { date: "2026-04-18", dateLabel: "2026-04-18 (금)", time: "09:00", type: "mail", typeLabel: "메일", text: "(주)다온소프트 / 박지영 — 견적 자료 송부", meta: "파일: 다온_견적_v0.9.xlsx", href: "/companies/c1" },
  { date: "2026-04-18", dateLabel: "2026-04-18 (금)", time: "11:30", type: "meeting", typeLabel: "미팅", text: "블루마켓브랜드 / 김민수 — 캠페인 중간 점검", meta: "40분 · 다음 액션: 4/22 데이터 정리", href: "/companies/c2" },
  { date: "2026-04-18", dateLabel: "2026-04-18 (금)", time: "15:00", type: "call", typeLabel: "통화", text: "별빛스튜디오 / 정한솔 — 운영 이슈 점검", metaWarn: "'다음 액션' 미입력", href: "/companies/c4" },
  { date: "2026-04-17", dateLabel: "2026-04-17 (목)", time: "10:40", type: "proposal", typeLabel: "제안서", text: "출판마케팅 본부 / 정유미 — 갱신 제안서 초안 발송", meta: "파일: 출판_갱신_v0.3.pdf · 다음 액션: 4/24 미팅 검토", href: "/companies/c7" },
  { date: "2026-04-17", dateLabel: "2026-04-17 (목)", time: "16:20", type: "mail", typeLabel: "메일", text: "푸른샐러드 / 장유진 — 미팅 사전 안내", meta: "다음 액션: 4/21 미팅", href: "/companies/c5" },
  { date: "2026-04-16", dateLabel: "2026-04-16 (수)", time: "10:00", type: "call", typeLabel: "통화", text: "(주)다온소프트 / 박지영 — 제안서 피드백", meta: "18분", href: "/companies/c1" },
  { date: "2026-04-16", dateLabel: "2026-04-16 (수)", time: "14:00", type: "meeting", typeLabel: "미팅", text: "그루카페 / 윤소희 — 운영 시뮬레이션", meta: "50분 · 다음 액션: 4/21 통화", href: "/companies/c6" },
  { date: "2026-04-15", dateLabel: "2026-04-15 (화)", time: "10:00", type: "proposal", typeLabel: "제안서", text: "(주)다온소프트 — 1차 제안서 발송", meta: "파일: 다온소프트_4월_제안서_v1.pdf", href: "/companies/c1" },
  { date: "2026-04-15", dateLabel: "2026-04-15 (화)", time: "13:30", type: "mail", typeLabel: "메일", text: "청솔스쿨 / 이수영 — 제안 범위 확인 메일", meta: "다음 액션: 4/21 제안서 발송", href: "/companies/c3" },
  { date: "2026-04-14", dateLabel: "2026-04-14 (월)", time: "11:00", type: "call", typeLabel: "통화", text: "블루마켓브랜드 / 김민수 — 분기 KPI 공유", meta: "22분", href: "/companies/c2" },
  { date: "2026-04-14", dateLabel: "2026-04-14 (월)", time: "15:30", type: "mail", typeLabel: "메일", text: "출판마케팅 본부 / 정유미 — 갱신 자료 요청", metaWarn: "'다음 액션' 미입력", href: "/companies/c7" },
  { date: "2026-04-11", dateLabel: "2026-04-11 (금)", time: "09:30", type: "meeting", typeLabel: "미팅", text: "푸른샐러드 / 장유진 — 1차 소개 미팅", meta: "45분 · 다음 액션: 4/17 사전 안내", href: "/companies/c5" },
  { date: "2026-04-11", dateLabel: "2026-04-11 (금)", time: "14:00", type: "report", typeLabel: "보고", text: "본사 영업주간보고 — 2주차 정리", meta: "내부", href: "/reports" },
  { date: "2026-04-10", dateLabel: "2026-04-10 (목)", time: "10:00", type: "mail", typeLabel: "메일", text: "별빛스튜디오 / 정한솔 — 운영 이슈 회신 요청", metaWarn: "'다음 액션' 미입력", href: "/companies/c4" },
  { date: "2026-04-10", dateLabel: "2026-04-10 (목)", time: "13:00", type: "call", typeLabel: "통화", text: "그루카페 / 윤소희 — 도입 시기 협의", meta: "15분", href: "/companies/c6" },
  { date: "2026-04-09", dateLabel: "2026-04-09 (수)", time: "11:30", type: "meeting", typeLabel: "미팅", text: "출판마케팅 본부 / 정유미 — 갱신 사전 미팅", meta: "55분 · 다음 액션: 4/17 제안서 송부", href: "/companies/c7" },
  { date: "2026-04-08", dateLabel: "2026-04-08 (화)", time: "16:00", type: "mail", typeLabel: "메일", text: "(주)다온소프트 — 제안서 일정 안내", meta: "다음 액션: 4/15 제안서 송부", href: "/companies/c1" },
  { date: "2026-04-07", dateLabel: "2026-04-07 (월)", time: "10:00", type: "call", typeLabel: "통화", text: "청솔스쿨 / 이수영 — 첫 통화", meta: "20분 · 다음 액션: 4/15 메일", href: "/companies/c3" },
  { date: "2026-04-07", dateLabel: "2026-04-07 (월)", time: "14:30", type: "meeting", typeLabel: "미팅", text: "블루마켓브랜드 / 김민수 — 월간 정기 리뷰", meta: "60분", href: "/companies/c2" },
  { date: "2026-04-04", dateLabel: "2026-04-04 (금)", time: "09:00", type: "report", typeLabel: "보고", text: "본사 영업주간보고 — 1주차 정리", meta: "내부", href: "/reports" },
  { date: "2026-04-04", dateLabel: "2026-04-04 (금)", time: "15:00", type: "call", typeLabel: "통화", text: "별빛스튜디오 / 정한솔 — 운영 점검", metaWarn: "'다음 액션' 미입력", href: "/companies/c4" },
  { date: "2026-04-03", dateLabel: "2026-04-03 (목)", time: "13:20", type: "mail", typeLabel: "메일", text: "그루카페 / 윤소희 — 데모 영상 송부", meta: "다음 액션: 4/10 통화", href: "/companies/c6" },
  { date: "2026-04-02", dateLabel: "2026-04-02 (수)", time: "10:30", type: "meeting", typeLabel: "미팅", text: "(주)다온소프트 / 박지영 — 첫 미팅", meta: "50분 · 다음 액션: 4/8 제안서 일정 안내", href: "/companies/c1" },
  { date: "2026-04-01", dateLabel: "2026-04-01 (화)", time: "11:30", type: "call", typeLabel: "통화", text: "(주)다온소프트 — 첫 미팅 일정 조율", meta: "20분 · 다음 액션: 4/2 미팅 확정", href: "/companies/c1" },
  { date: "2026-03-28", dateLabel: "2026-03-28 (금)", time: "14:00", type: "mail", typeLabel: "메일", text: "출판마케팅 본부 / 정유미 — 갱신 사전 안내", meta: "다음 액션: 4/9 미팅", href: "/companies/c7" },
  { date: "2026-03-26", dateLabel: "2026-03-26 (수)", time: "10:00", type: "call", typeLabel: "통화", text: "블루마켓브랜드 / 김민수 — 3월 결과 사전 점검", meta: "18분", href: "/companies/c2" },
  { date: "2026-03-24", dateLabel: "2026-03-24 (월)", time: "11:30", type: "meeting", typeLabel: "미팅", text: "푸른샐러드 / 장유진 — 첫 인사 미팅", meta: "30분 · 다음 액션: 4/11 1차 소개 미팅", href: "/companies/c5" },
  { date: "2026-03-20", dateLabel: "2026-03-20 (목)", time: "15:00", type: "mail", typeLabel: "메일", text: "별빛스튜디오 / 정한솔 — 분기 점검 자료 송부", metaWarn: "'다음 액션' 미입력", href: "/companies/c4" },
  { date: "2026-03-17", dateLabel: "2026-03-17 (월)", time: "10:00", type: "report", typeLabel: "보고", text: "본사 영업월간보고 — 3월 정리", meta: "내부", href: "/reports" },
  { date: "2026-03-13", dateLabel: "2026-03-13 (목)", time: "13:30", type: "call", typeLabel: "통화", text: "그루카페 / 윤소희 — 도입 사전 통화", meta: "12분", href: "/companies/c6" },
  { date: "2026-03-06", dateLabel: "2026-03-06 (금)", time: "09:30", type: "mail", typeLabel: "메일", text: "청솔스쿨 / 이수영 — 첫 콜드 메일 회신", meta: "다음 액션: 4/7 통화", href: "/companies/c3" },
  { date: "2026-02-27", dateLabel: "2026-02-27 (금)", time: "11:00", type: "mail", typeLabel: "메일", text: "푸른샐러드 — 첫 콜드 메일 회신", meta: "다음 액션: 3/24 미팅", href: "/companies/c5" },
  { date: "2026-02-14", dateLabel: "2026-02-14 (금)", time: "09:00", type: "mail", typeLabel: "메일", text: "(주)다온소프트 — 콜드 메일 발송", meta: "다음 액션: 4/1 통화", href: "/companies/c1" },
];

const PAGE_SIZE = 20;

export default function ActivitiesPage() {
  const [openAct, setOpenAct] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const grouped = useMemo(() => {
    const slice = ALL.slice(0, visible);
    const map = new Map<string, { dateLabel: string; rows: ActRow[] }>();
    for (const r of slice) {
      const g = map.get(r.date);
      if (g) g.rows.push(r);
      else map.set(r.date, { dateLabel: r.dateLabel, rows: [r] });
    }
    return Array.from(map.values());
  }, [visible]);

  const total = ALL.length;
  const hasMore = visible < total;

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">활동</h1>
        </div>
        <button
          onClick={() => setOpenAct(true)}
          className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          + 활동 추가
        </button>
      </header>

      <div className="p-8 space-y-4">
        <div className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-4 flex items-center gap-2">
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
            <option>(주)다온소프트</option>
            <option>블루마켓브랜드</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-md">
            <option>최근 30일</option>
            <option>이번 주</option>
            <option>최근 3개월</option>
          </select>
        </div>

        <div className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          {grouped.map((g, gi) => (
            <div key={g.dateLabel}>
              <DateHeader date={g.dateLabel} first={gi === 0} />
              <ul className="divide-y divide-slate-100">
                {g.rows.map((r, i) => (
                  <Row key={`${g.dateLabel}-${i}`} {...r} />
                ))}
              </ul>
            </div>
          ))}

          <div className="px-5 py-3 text-center text-xs text-slate-500 border-t border-slate-100">
            {hasMore ? (
              <button
                onClick={() => setVisible((v) => Math.min(v + PAGE_SIZE, total))}
                className="px-3 py-1.5 border border-slate-300 rounded-md hover:bg-slate-50"
              >
                더 보기 ({visible} / {total})
              </button>
            ) : (
              <span>전체 {total}건 표시</span>
            )}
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
              <option>(주)다온소프트</option>
              <option>블루마켓브랜드</option>
              <option>청솔스쿨</option>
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
      className={`px-5 py-3 ${first ? "" : "border-t"} border-b border-slate-100 text-[11px] text-slate-500 font-semibold uppercase tracking-wider tabular-nums`}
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
      <div className="w-12 text-xs text-slate-500 pt-0.5 tabular-nums">{time}</div>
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
