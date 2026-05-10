"use client";

import Modal from "./Modal";

export default function NewCompanyModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="+ 신규 고객 기업 등록"
      footer={
        <>
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
          >
            취소
          </button>
          <button
            onClick={() => {
              onClose();
              alert("저장 완료 (샘플 화면 — 실제 저장은 동작하지 않음)");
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
          <label className="block text-xs text-slate-600 mb-1">
            회사명 <span className="text-rose-500">*</span>
          </label>
          <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-slate-600 mb-1">산업</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option>SaaS</option>
              <option>이커머스</option>
              <option>교육</option>
              <option>금융</option>
              <option>F&B</option>
              <option>콘텐츠</option>
              <option>기타</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">규모</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option>10명 미만</option>
              <option>10~49명</option>
              <option>50~99명</option>
              <option>100명 이상</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">출처</label>
          <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
            <option>인바운드</option>
            <option>콜드 메일</option>
            <option>소개</option>
            <option>전시회</option>
            <option>기타</option>
          </select>
        </div>
        <hr className="border-slate-100" />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-slate-600 mb-1">
              담당자명 <span className="text-rose-500">*</span>
            </label>
            <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">직책</label>
            <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
          </div>
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">이메일</label>
          <input type="email" className="w-full px-3 py-2 border border-slate-300 rounded-md" />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">현재 상태</label>
          <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
            <option>리드</option>
            <option>미팅</option>
            <option>제안</option>
            <option>계약</option>
            <option>진행중</option>
          </select>
        </div>
      </div>
    </Modal>
  );
}
