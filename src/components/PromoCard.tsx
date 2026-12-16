import { A } from '@solidjs/router'
import { ArrowUpRight, CalendarDays, X } from 'lucide-solid'
import { users } from '../lib/data'
import { useApp } from '../lib/store'
import { Avatar } from './Avatar'

export function PromoCard() {
  const app = useApp()

  return (
    <div
      class="fixed left-1/2 z-40 w-[calc(100%-1.75rem)] max-w-[424px] -translate-x-1/2 animate-slide-up"
      style={{ bottom: 'calc(5.6rem + env(safe-area-inset-bottom))' }}
    >
      <div class="relative flex items-center gap-2.5 rounded-[22px] border border-white/90 bg-[#fdfaf5]/95 p-2 pr-2.5 shadow-soft backdrop-blur-xl">
        <A
          href="/calendar"
          class="press flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl p-0.5"
        >
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-[13px] bg-gradient-to-br from-[#f2d5bd] to-[#e6b798] text-clay-deep shadow-[0_8px_16px_-12px_rgba(120,70,40,0.7)]">
            <CalendarDays size={18} stroke-width={1.8} />
          </span>
          <span class="min-w-0 flex-1">
            <span class="flex items-center gap-1.5">
              <span class="truncate text-[12px] font-semibold">首页上了「星历」新卡面</span>
              <span class="rounded-full bg-[#f7e8da] px-1.5 py-0.5 text-[8px] font-semibold text-clay">
                NEW
              </span>
            </span>
            <span class="mt-0.5 block truncate text-[10px] text-muted">
              摊位 · 动态 · 每日彩蛋都可以在星历里翻到
            </span>
          </span>
          <ArrowUpRight size={14} stroke-width={1.8} class="shrink-0 text-muted" />
        </A>

        <A href="/me" class="press relative shrink-0" aria-label="我的消息">
          <Avatar user={users.xinghuo} size={34} />
          <span class="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full border-2 border-white bg-clay px-0.5 text-[8px] font-bold text-white">
            3
          </span>
        </A>

        <button
          type="button"
          onClick={() => app.dismissPromo()}
          aria-label="关闭推广卡片"
          class="press absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full border border-white bg-[#f2e7da] text-muted shadow-sm transition hover:bg-white hover:text-ink"
        >
          <X size={10} stroke-width={2.2} />
        </button>
      </div>
    </div>
  )
}
