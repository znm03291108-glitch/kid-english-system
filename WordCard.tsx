"use client";
import { Volume2 } from "lucide-react";
import { speakEnglish } from "@/lib/speech";

export default function WordCard({ item }: { item: any }) {
  return (
    <div className="kid-card p-5">
      <div className="text-6xl mb-3">{item.emoji}</div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-3xl font-black text-slate-900">{item.word}</h3>
          <p className="text-slate-500 font-bold">{item.phonetic} · {item.meaning}</p>
        </div>
        <button onClick={() => speakEnglish(item.word)} className="kid-btn bg-orange-500 text-white">
          <Volume2 />
        </button>
      </div>
      <p className="mt-4 rounded-2xl bg-orange-50 p-3 font-bold text-slate-700">例句：{item.sentence}</p>
    </div>
  );
}
