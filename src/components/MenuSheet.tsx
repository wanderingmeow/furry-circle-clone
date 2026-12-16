import { Portal } from 'solid-js/web'
import { A } from '@solidjs/router'
import {
  ArrowUpRight,
  CalendarDays,
  Compass,
  Heart,
  Sparkles,
  UserRound,
  Users,
  X,
} from 'lucide-solid'
import { For, Show } from 'solid-js'
import { useApp } from '../lib/store'
import { PawMark } from './Decor'

const links = [
  { label: '兽聚日历', detail: '5 场正在报名', href: '/events', icon: Compass },
  { label: '新朋友', detail: '刚刚来了 8 位', href: '/friends', icon: Users },
  { label: '星历与彩蛋', detail: '每日更新', href: '/calendar', icon: CalendarDays },
  { label: '我的主页', detail: '收藏与打卡', href: '/me', icon: UserRound },
]

export function MenuSheet() {
  const app = useApp()

  return (
    <Portal>
      <Show when={app.menuOpen()}>
        <div
          class="fixed inset-0 z-[75] flex items-end justify-center bg-ink/30 backdrop-blur-sm"
          onClick={() => app.setMenuOpen(false)}
        >
          <div
            class="animate-slide-up w-full max-w-[480px] rounded-t-[30px] border border-white/80 bg-shell px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-2.5 shadow-soft"
            role="dialog"
            aria-label="更多菜单"
            onClick={(event) => event.stopPropagation()}
          >
            <div class="mx-auto h-1 w-9 rounded-full bg-line" />
            <header class="mt-3 flex items-center justify-between px-1">
              <div>
                <p class="text-[9px] font-semibold tracking-[0.22em] text-clay">FURRY CIRCLE</p>
                <h2 class="mt-1 text-[18px] font-semibold tracking-[-0.02em]">四处逛逛</h2>
              </div>
              <button
                type="button"
                onClick={() => app.setMenuOpen(false)}
                aria-label="关闭菜单"
                class="press grid h-8 w-8 place-items-center rounded-full bg-[#f2e8dc] text-muted transition hover:text-ink"
              >
                <X size={15} />
              </button>
            </header>

            <div class="mt-3 space-y-1.5">
              <For each={links}>
                {(link) => {
                  const Icon = link.icon
                  return (
                    <A
                      href={link.href}
                      onClick={() => app.setMenuOpen(false)}
                      class="press flex items-center gap-3 rounded-2xl border border-white/80 bg-white/55 p-2.5 transition hover:bg-white/85"
                    >
                      <span class="grid h-10 w-10 shrink-0 place-items-center rounded-[13px] bg-[#f6ece0] text-clay">
                        <Icon size={17} stroke-width={1.75} />
                      </span>
                      <span class="min-w-0 flex-1">
                        <span class="block text-[12px] font-medium">{link.label}</span>
                        <span class="mt-0.5 block text-[9.5px] text-muted">{link.detail}</span>
                      </span>
                      <ArrowUpRight size={15} class="shrink-0 text-muted/60" />
                    </A>
                  )
                }}
              </For>
            </div>

            <div class="mt-3 flex items-center justify-between rounded-2xl bg-[#f7efe4] px-3.5 py-3">
              <div class="flex items-center gap-2 text-[10px] text-muted">
                <span class="grid h-7 w-7 place-items-center rounded-full bg-white/80 text-clay">
                  <Heart size={12} stroke-width={1.8} />
                </span>
                只展示名片更新与打卡动态
              </div>
              <span class="inline-flex items-center gap-1 text-[9px] text-muted/70">
                <Sparkles size={9} /> v1.0
              </span>
            </div>

            <footer class="mt-4 flex items-center justify-center gap-1.5 text-[9px] tracking-[0.14em] text-muted/70">
              <PawMark size={11} />
              MADE FOR THE FURRY CIRCLE
            </footer>
          </div>
        </div>
      </Show>
    </Portal>
  )
}
