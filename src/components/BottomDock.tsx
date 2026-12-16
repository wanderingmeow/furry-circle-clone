import { A, useLocation } from '@solidjs/router'
import { CalendarDays, Compass, Sparkles, UserRound } from 'lucide-solid'
import { For } from 'solid-js'

const items = [
  { label: '兽聚', href: '/events', icon: Compass, match: (path: string) => path === '/events' || path.startsWith('/event/') },
  { label: '动态', href: '/', icon: Sparkles, match: (path: string) => path === '/' },
  { label: '星历', href: '/calendar', icon: CalendarDays, match: (path: string) => path === '/calendar' },
  {
    label: '我的',
    href: '/me',
    icon: UserRound,
    match: (path: string) => path === '/me' || path.startsWith('/u/'),
  },
]

export function BottomDock() {
  const location = useLocation()

  return (
    <nav
      class="fixed left-1/2 z-50 w-[calc(100%-1.75rem)] max-w-[424px] -translate-x-1/2"
      style={{ bottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
      aria-label="主导航"
    >
      <div class="glass flex items-stretch gap-0.5 rounded-[24px] border border-white/85 p-1.5 shadow-dock">
        <For each={items}>
          {(item) => {
            const active = () => item.match(location.pathname)
            const Icon = item.icon
            return (
              <A
                href={item.href}
                aria-current={active() ? 'page' : undefined}
                class="press relative flex flex-1 flex-col items-center justify-center gap-1 rounded-[18px] py-2 text-[9.5px] font-medium transition"
                classList={{
                  'bg-ink text-[#fdf8f1] shadow-[0_10px_20px_-14px_rgba(39,32,27,0.9)]': active(),
                  'text-muted hover:bg-white/55 hover:text-ink': !active(),
                }}
              >
                <Icon size={17} stroke-width={active() ? 2.1 : 1.75} />
                <span class="tracking-[0.04em]">{item.label}</span>
              </A>
            )
          }}
        </For>
      </div>
    </nav>
  )
}
