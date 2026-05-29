import Link from "next/link";

export default function Header({ title = "Kid English AI" }: { title?: string }) {
  return (
    <header className="sticky top-0 z-10 bg-orange-50/90 backdrop-blur border-b border-orange-100">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-black text-orange-600">{title}</Link>
        <nav className="flex gap-2 text-sm font-bold text-slate-700 overflow-x-auto">
          <Link href="/learn" className="px-3 py-2 rounded-xl bg-white">学习</Link>
          <Link href="/read" className="px-3 py-2 rounded-xl bg-white">跟读</Link>
          <Link href="/write" className="px-3 py-2 rounded-xl bg-white">书写</Link>
          <Link href="/parent" className="px-3 py-2 rounded-xl bg-white">家长</Link>
        </nav>
      </div>
    </header>
  );
}
