import { A } from '@solidjs/router'
import { ChevronRight, Sparkles } from 'lucide-solid'
import { friends, userById } from '../lib/data'
import { AvatarStack } from './Avatar'
import { LiveDot } from './Decor'

export function NewFriendsCard() {
  const ids = friends.map((friend) => friend.userId)
  const names = friends
    .slice(0, 3)
    .map((friend) => userById(friend.userId).name)
    .join('、')

  return (
    <article class="animate-rise relative overflow-hidden rounded-[26px] border border-white/80 bg-gradient-to-br from-[#fffaf3] via-[#fdf3e8] to-[#f9e7d9] p-4 shadow-card">
      <span class="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-[#f3cda9]/40 blur-2xl" />
      <div class="relative flex items-start gap-2.5">
        <span class="grid h-9 w-9 shrink-0 place-items-center rounded-[13px] bg-white/75 text-amber shadow-[0_8px_16px_-12px_rgba(120,80,40,0.6)]">
          <Sparkles size={16} stroke-width={1.8} />
        </span>
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <div>
              <p class="text-[9px] font-semibold tracking-[0.2em] text-amber/90">NEW FRIENDS</p>
              <h3 class="mt-1 text-[13.5px] font-semibold leading-snug">
                刚刚 1 小时，迎来了 <span class="text-clay">8</span> 位新朋友
              </h3>
            </div>
            <span class="mt-0.5 shrink-0 text-[10px] text-muted">3 分钟前</span>
          </div>
          <div class="mt-2.5 flex items-center gap-2">
            <AvatarStack userIds={ids} size={25} max={5} ringClass="ring-[#fffaf3]" />
            <p class="min-w-0 truncate text-[10.5px] text-muted">
              {names} <span>等小...</span>
            </p>
          </div>
        </div>
      </div>

      <A
        href="/friends"
        class="press mt-3 flex items-center justify-between gap-2 rounded-2xl border border-white/80 bg-white/60 px-3 py-2.5 transition hover:bg-white/85"
      >
        <span class="inline-flex items-center gap-1.5 text-[10.5px] text-muted">
          <LiveDot />
          每小时更新 · 来自同城与兴趣
        </span>
        <span class="flex items-center gap-0.5 text-[10.5px] font-semibold text-clay">
          去「新朋友」刷
          <ChevronRight size={12} stroke-width={2} />
        </span>
      </A>
    </article>
  )
}
