import { A } from '@solidjs/router'
import { PawMark } from '../components/Decor'

export default function NotFound() {
  return (
    <div class="flex min-h-[70svh] flex-col items-center justify-center px-6 text-center">
      <span class="grid h-16 w-16 place-items-center rounded-[22px] border border-white/80 bg-white/65 text-clay shadow-card">
        <PawMark size={26} />
      </span>
      <p class="mt-5 text-[9px] font-semibold tracking-[0.24em] text-muted">404 · LOST PAW</p>
      <h1 class="mt-2 text-[24px] font-semibold tracking-[-0.03em]">这条路没有毛茸茸的脚印</h1>
      <p class="mt-2 max-w-[250px] text-[10.5px] leading-relaxed text-muted">
        页面可能已经搬走，或者链接少了一截。回到动态继续逛吧。
      </p>
      <A
        href="/"
        class="press mt-5 rounded-full bg-ink px-5 py-2.5 text-[10.5px] font-medium text-[#fdf8f1]"
      >
        回到最新动态
      </A>
    </div>
  )
}
