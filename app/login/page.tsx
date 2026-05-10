"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-[400px] bg-white border border-slate-200 rounded-lg shadow-sm p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2">
            <span className="w-8 h-8 bg-indigo-500 rounded-md flex items-center justify-center text-white text-sm font-black">
              M
            </span>
            <span className="text-lg font-bold text-slate-900">Makers</span>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">Marketing CRM</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/");
          }}
          className="space-y-3"
        >
          <div>
            <label className="block text-xs text-slate-600 mb-1">회사 이메일</label>
            <input
              type="email"
              required
              placeholder="name@makers.co"
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">비밀번호</label>
            <input
              type="password"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700"
          >
            로그인
          </button>
        </form>

        <div className="flex justify-between mt-4 text-xs text-slate-500">
          <button onClick={() => alert("비밀번호 재설정 메일 발송 (샘플)")} className="hover:underline">
            비밀번호 찾기
          </button>
          <Link href="/signup" className="hover:underline text-indigo-600">
            회원가입
          </Link>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed">
          @makers.co 도메인이 아닌 메일은 가입 거부.
        </div>
      </div>
    </div>
  );
}
