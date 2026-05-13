"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import { members } from "@/lib/mock";

export default function SettingsPage() {
  const [openInvite, setOpenInvite] = useState(false);
  const [domainOn, setDomainOn] = useState(true);
  const [rlsOn, setRlsOn] = useState(true);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3">
        <h1 className="text-lg font-semibold text-slate-900">설정</h1>
      </header>

      <div className="p-8 grid grid-cols-4 gap-6">
        <aside className="col-span-1 sticky top-8 self-start">
          <ul className="bg-white border border-slate-200/70 rounded-2xl overflow-hidden text-sm shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <li>
              <a href="#workspace" className="block px-4 py-2.5 bg-indigo-50 text-indigo-700 font-medium border-l-2 border-indigo-600">
                워크스페이스
              </a>
            </li>
            <li><a href="#members" className="block px-4 py-2.5 hover:bg-slate-50">팀 멤버</a></li>
            <li><a href="#auth" className="block px-4 py-2.5 hover:bg-slate-50">인증·도메인</a></li>
          </ul>
        </aside>

        <div className="col-span-3 space-y-6">
          <section id="workspace" className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6">
            <h2 className="text-sm font-bold text-slate-900 mb-4">워크스페이스</h2>
            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs text-slate-600 mb-1">회사명</label>
                <input
                  type="text"
                  defaultValue="Makers Inc."
                  className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">시간대</label>
                <select className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-md">
                  <option>(UTC+9) Asia/Seoul</option>
                  <option>(UTC) UTC</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">통화</label>
                <select className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-md">
                  <option>KRW (원)</option>
                  <option>USD ($)</option>
                  <option>JPY (¥)</option>
                </select>
              </div>
              <button className="mt-2 px-4 py-2 text-sm bg-indigo-600 text-white rounded-md">
                저장
              </button>
            </div>
          </section>

          <section id="members" className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-slate-900">팀 멤버</h2>
              <button
                onClick={() => setOpenInvite(true)}
                className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md"
              >
                + 멤버 초대
              </button>
            </div>
            <table className="w-full text-sm">
              <thead className="text-[11px] text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="text-left py-2">이름</th>
                  <th className="text-left py-2">이메일</th>
                  <th className="text-left py-2">역할</th>
                  <th className="text-left py-2">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {members.map((m) => (
                  <tr key={m.id}>
                    <td className="py-2 font-medium">{m.name}</td>
                    <td className="text-slate-600">{m.email}</td>
                    <td>
                      <select className="text-xs border border-slate-300 rounded px-2 py-1" defaultValue={m.role}>
                        <option value="admin">관리자</option>
                        <option value="member">멤버</option>
                      </select>
                    </td>
                    <td>
                      {m.status === "active" ? (
                        <span className="text-xs text-emerald-600">● 활성</span>
                      ) : (
                        <span className="text-xs text-amber-600">● 초대 대기</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section id="auth" className="bg-white border border-slate-200/70 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6">
            <h2 className="text-sm font-bold text-slate-900 mb-4">인증·도메인</h2>
            <div className="space-y-3 text-sm">
              <ToggleRow
                title="회사 도메인 제한"
                desc="@makers.co 으로 끝나는 이메일만 가입을 허용합니다."
                on={domainOn}
                onChange={setDomainOn}
              />
              <div>
                <label className="block text-xs text-slate-600 mb-1">허용 도메인 (쉼표로 구분)</label>
                <input
                  type="text"
                  defaultValue="makers.co"
                  className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-md"
                />
              </div>
              <hr className="border-slate-100" />
              <ToggleRow
                title="Row Level Security (RLS)"
                desc="데이터 행 단위 접근 제어. 운영 환경에서는 ON을 권장드립니다."
                on={rlsOn}
                onChange={setRlsOn}
              />
            </div>
          </section>

        </div>
      </div>

      <Modal
        open={openInvite}
        onClose={() => setOpenInvite(false)}
        title="+ 팀 멤버 초대"
        width={420}
        footer={
          <>
            <button
              onClick={() => setOpenInvite(false)}
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
            >
              취소
            </button>
            <button
              onClick={() => {
                setOpenInvite(false);
                alert("초대 메일 발송 완료 (샘플)");
              }}
              className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              초대 보내기
            </button>
          </>
        }
      >
        <div className="space-y-3 text-sm">
          <div>
            <label className="block text-xs text-slate-600 mb-1">이메일 (회사 도메인만)</label>
            <input
              type="email"
              placeholder="name@makers.co"
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">역할</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option>멤버</option>
              <option>관리자</option>
            </select>
          </div>
        </div>
      </Modal>
    </>
  );
}

function ToggleRow({
  title,
  desc,
  on,
  onChange,
}: {
  title: string;
  desc: string;
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="font-medium text-slate-900">{title}</div>
        <div className="text-xs text-slate-500 mt-0.5">{desc}</div>
      </div>
      <button
        type="button"
        aria-pressed={on}
        onClick={() => onChange(!on)}
        className={`w-9 h-5 rounded-full relative transition ${on ? "bg-indigo-600" : "bg-slate-200"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 bg-white w-4 h-4 rounded-full transition ${
            on ? "translate-x-4" : ""
          }`}
        />
      </button>
    </div>
  );
}
