"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import { members } from "@/lib/mock";

export default function SettingsPage() {
  const [openInvite, setOpenInvite] = useState(false);
  const [domainOn, setDomainOn] = useState(true);
  const [rlsOn, setRlsOn] = useState(true);
  const [aiAuto, setAiAuto] = useState(true);
  const [backupAuto, setBackupAuto] = useState(true);

  return (
    <>
      <header className="bg-white border-b border-slate-200 px-8 py-3">
        <h1 className="text-lg font-semibold text-slate-900">설정</h1>
      </header>

      <div className="p-8 grid grid-cols-4 gap-6">
        <aside className="col-span-1">
          <ul className="bg-white border border-slate-200 rounded-lg overflow-hidden text-sm">
            <li>
              <a href="#workspace" className="block px-4 py-2.5 bg-indigo-50 text-indigo-700 font-medium border-l-2 border-indigo-600">
                워크스페이스
              </a>
            </li>
            <li><a href="#members" className="block px-4 py-2.5 hover:bg-slate-50">팀 멤버</a></li>
            <li><a href="#auth" className="block px-4 py-2.5 hover:bg-slate-50">인증·도메인</a></li>
            <li><a href="#ai" className="block px-4 py-2.5 hover:bg-slate-50">AI 설정</a></li>
            <li><a href="#backup" className="block px-4 py-2.5 hover:bg-slate-50">백업</a></li>
            <li><a href="#billing" className="block px-4 py-2.5 hover:bg-slate-50">요금제</a></li>
          </ul>
        </aside>

        <div className="col-span-3 space-y-6">
          <section id="workspace" className="bg-white border border-slate-200 rounded-xl p-6">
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

          <section id="members" className="bg-white border border-slate-200 rounded-xl p-6">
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
              <thead className="text-xs text-slate-500 uppercase">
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

          <section id="auth" className="bg-white border border-slate-200 rounded-xl p-6">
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

          <section id="ai" className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-sm font-bold text-slate-900 mb-4">AI 설정</h2>
            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs text-slate-600 mb-1">AI 모델</label>
                <select className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-md">
                  <option>Claude Haiku (저비용 · 권장)</option>
                  <option>Claude Sonnet (균형)</option>
                  <option>Claude Opus (고품질)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Anthropic API 키</label>
                <input
                  type="password"
                  defaultValue="sk-ant-············1234"
                  className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-md font-mono text-xs"
                />
                <div className="text-[11px] text-slate-500 mt-1">
                  환경변수로 관리됩니다. 코드에 직접 노출되지 않습니다.
                </div>
              </div>
              <hr className="border-slate-100" />
              <ToggleRow
                title="대시보드 '우선 연락 추천' 자동 새로고침"
                desc="매일 오전 8시 자동 분석합니다."
                on={aiAuto}
                onChange={setAiAuto}
              />
              <div className="bg-amber-50 border border-amber-200 rounded p-3 text-xs text-slate-700">
                <span className="font-semibold text-amber-900">이번 달 AI 사용량</span>{" "}
                <span className="font-bold">$3.42 / $20.00</span> (월 한도)
              </div>
            </div>
          </section>

          <section id="backup" className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-sm font-bold text-slate-900 mb-4">백업</h2>
            <div className="space-y-3 text-sm">
              <ToggleRow
                title="자동 주간 백업"
                desc="매주 금요일 18시, CSV 다운로드 링크를 발송해드립니다."
                on={backupAuto}
                onChange={setBackupAuto}
              />
              <div className="flex gap-2">
                <button
                  onClick={() => alert("백업 다운로드 (샘플)")}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
                >
                  지금 백업 받기
                </button>
                <button
                  onClick={() => alert("과거 백업 목록 (샘플)")}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
                >
                  과거 백업 보기
                </button>
              </div>
            </div>
          </section>

          <section id="billing" className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-sm font-bold text-slate-900 mb-4">요금제</h2>
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-indigo-900">Free 플랜</div>
                  <div className="text-xs text-indigo-700 mt-1">
                    강의 학습용입니다. 사용자 5명 / Supabase Free 한도 내에서 이용 가능합니다.
                  </div>
                </div>
                <button className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md">
                  Pro 업그레이드
                </button>
              </div>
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
