"use client";
import Header from "@/components/Header";
import { words } from "@/data/words";
import { speakEnglish } from "@/lib/speech";
import { useState } from "react";

export default function WritePage() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<null | boolean>(null);
  const item = words[index];

  function check() {
    setResult(answer.trim().toLowerCase() === item.word.toLowerCase());
  }

  function next() {
    setIndex((index + 1) % words.length);
    setAnswer("");
    setResult(null);
  }

  return (
    <main>
      <Header title="单词书写" />
      <section className="mx-auto max-w-3xl px-4 py-8">
        <div className="kid-card p-6">
          <div className="text-center">
            <div className="text-8xl">{item.emoji}</div>
            <p className="text-2xl font-black text-slate-800 mt-3">中文：{item.meaning}</p>
            <p className="font-bold text-slate-500 mt-1">听发音，然后写出英文单词</p>
            <button onClick={() => speakEnglish(item.word)} className="kid-btn bg-orange-500 text-white mt-4">播放发音</button>
          </div>
          <input value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="请输入英文单词" className="mt-6 w-full rounded-2xl border border-blue-200 p-4 text-2xl font-black outline-none focus:ring-4 focus:ring-blue-100" />
          <button onClick={check} className="kid-btn bg-blue-500 text-white w-full mt-4">检查答案</button>
          {result !== null && (
            <div className={`mt-4 rounded-3xl p-5 font-black text-center ${result ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
              {result ? "✅ 答对了！" : `❌ 再练一次，正确答案是：${item.word}`}
            </div>
          )}
          <button onClick={next} className="kid-btn bg-white text-slate-700 w-full mt-4">下一个单词</button>
        </div>
      </section>
    </main>
  );
}
