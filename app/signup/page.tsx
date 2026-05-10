"use client";

import Link from "next/link";
import { useState } from "react";
import Modal from "@/components/Modal";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [done, setDone] = useState(false);
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-[420px] bg-white border border-slate-200 rounded-lg shadow-sm p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2">
            <span className="w-8 h-8 bg-indigo-500 rounded-md flex items-center justify-center text-white text-sm font-black">
              M
            </span>
            <span className="text-lg font-bold text-slate-900">Makers</span>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">회원가입</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="space-y-3"
        >
          <div>
            <label className="block text-xs text-slate-600 mb-1">이름</label>
            <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">회사 이메일</label>
            <input
              type="email"
              required
              placeholder="@makers.co 만 허용"
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              회사 도메인 메일만 가입 가능. 외부 도메인은 거부됨.
            </p>
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">비밀번호 (8자 이상)</label>
            <input type="password" required minLength={8} className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">비밀번호 확인</label>
            <input type="password" required className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <label className="flex items-start gap-2 text-xs text-slate-600 pt-1">
            <input type="checkbox" required className="mt-0.5" />
            <span>이용약관과 개인정보 처리방침에 동의</span>
          </label>
          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700"
          >
            가입하기
          </button>
        </form>

        <div className="text-center mt-4 text-xs text-slate-500">
          이미 계정이 있어?{" "}
          <Link href="/login" className="hover:underline text-indigo-600">
            로그인
          </Link>
        </div>
      </div>

      <Modal
        open={done}
        onClose={() => setDone(false)}
        title="📧 확인 메일 발송"
        width={420}
        footer={
          <button
            onClick={() => router.push("/login")}
            className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            로그인 화면으로
          </button>
        }
      >
        <p className="text-sm text-slate-600">
          가입 확인 메일을 보냈어. 메일의 링크를 누른 뒤 로그인하면 돼.
        </p>
      </Modal>
    </div>
  );
}
