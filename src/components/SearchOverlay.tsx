import { Portal } from 'solid-js/web'
import { ArrowUpRight, CalendarDays, Search, Sparkles, X } from 'lucide-solid'
import { For, Show, createMemo, createSignal, onMount } from 'solid-js'
import { useNavigate } from '@solidjs/router'
import { events, users, type EventItem, type FurryUser } from '../lib/data'
import { useApp } from '../lib/store'
import { Avatar } from './Avatar'

const suggestions = ['冬兽聚', '上海', '设图', '新朋友']

export function SearchOverlay() {
  const app = useApp()
  const navigate = useNavigate()
  const [query, setQuery] = createSignal('')
  let inputRef: HTMLInputElement | undefined

  const normalized = () => query().trim().toLowerCase()
  const matchedEvents = createMemo(() => {
    const q = normalized()
    if (!q) return events.slice(0, 3)
    return events.filter((event) =>
      [event.title, event.city, event.venue, ...event.tags].join(' ').toLowerCase().includes(q),
    )
  })
  const matchedUsers = createMemo(() => {
    const q = normalized()
    if (!q) return ['miao', 'jiuan', 'nai'].map((id) => users[id])
    return Object.values(users).filter((user) =>
      [user.name, user.species, user.location, ...user.tags].join(' ').toLowerCase().includes(q),
    )
  })

  onMount(() => {
    setTimeout(() => inputRef?.focus(), 60)
  })

  const close = () => app.setSearchOpen(false)
  const openEvent = (event: EventItem) => {
    close()
    navigate(`/event/${event.id}`)
  }
  const openUser = (user: FurryUser) => {
    close()
    navigate(`/u/${user.id}`)
  }

  return (
    <Portal>
      <Show when={app.searchOpen()}>
        <div class="fixed inset-0 z-[75] flex flex-col bg-cream/70 backdrop-blur-md" onClick={close}>
          <div
            class="animate-slide-up mx-auto w-full max-w-[480px] px-4 pt-[calc(0.9rem+env(safe-area-inset-top))]"
            onClick={(event) => event.stopPropagation()}
          >
            <div class="overflow-hidden rounded-[28px] border border-white/85 bg-shell/95 shadow-soft backdrop-blur-2xl">
              <div class="flex items-center gap-2 border-b border-line/70 px-4 py-3">
                <Search size={17} stroke-width={1.8} class="shrink-0 text-muted" />
                <input
                  ref={inputRef}
                  value={query()}
                  onInput={(event) => setQuery(event.currentTarget.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') close()
                    if (event.key === 'Enter' && matchedEvents()[0]) openEvent(matchedEvents()[0])
                  }}
                  placeholder="搜索兽聚、城市或同好"
                  aria-label="搜索"
                  class="min-w-0 flex-1 bg-transparent text-[13px] text-ink placeholder:text-muted/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="关闭搜索"
                  class="press grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f2e8dc] text-muted transition hover:text-ink"
                >
                  <X size={14} />
                </button>
              </div>

              <div class="max-h-[64vh] overflow-y-auto p-4 pb-5">
                <div class="flex flex-wrap gap-1.5">
                  <For each={suggestions}>
                    {(suggestion) => (
                      <button
                        type="button"
                        onClick={() => setQuery(suggestion)}
                        class="press rounded-full border border-line/80 bg-white/70 px-2.5 py-1.5 text-[10px] text-muted transition hover:border-clay/30 hover:text-clay"
                      >
                        {suggestion}
                      </button>
                    )}
                  </For>
                </div>

                <section class="mt-4">
                  <div class="flex items-center justify-between">
                    <h2 class="text-[10px] font-semibold tracking-[0.18em] text-muted">
                      {normalized() ? '兽聚结果' : '近期热门兽聚'}
                    </h2>
                    <span class="text-[9px] text-muted/70">{matchedEvents().length} 场</span>
                  </div>
                  <div class="mt-2 space-y-1">
                    <For each={matchedEvents()}>
                      {(event) => (
                        <button
                          type="button"
                          onClick={() => openEvent(event)}
                          class="press flex w-full items-center gap-3 rounded-2xl p-2 text-left transition hover:bg-white/70"
                        >
                          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f5e9db] text-clay">
                            <CalendarDays size={16} stroke-width={1.8} />
                          </span>
                          <span class="min-w-0 flex-1">
                            <span class="block truncate text-[12px] font-medium">{event.title}</span>
                            <span class="mt-0.5 block text-[9.5px] text-muted">
                              {event.dateLabel} · {event.city} · {event.going} 人同去
                            </span>
                          </span>
                          <ArrowUpRight size={14} class="shrink-0 text-muted/60" />
                        </button>
                      )}
                    </For>
                    <Show when={matchedEvents().length === 0}>
                      <p class="rounded-2xl bg-white/50 px-3 py-6 text-center text-[10px] text-muted">
                        没有找到相关兽聚
                      </p>
                    </Show>
                  </div>
                </section>

                <section class="mt-4">
                  <div class="flex items-center justify-between">
                    <h2 class="text-[10px] font-semibold tracking-[0.18em] text-muted">
                      {normalized() ? '同好结果' : '可能认识'}
                    </h2>
                    <span class="inline-flex items-center gap-1 text-[9px] text-muted/70">
                      <Sparkles size={9} /> 名片
                    </span>
                  </div>
                  <div class="mt-2 grid grid-cols-2 gap-1.5">
                    <For each={matchedUsers().slice(0, 6)}>
                      {(user) => (
                        <button
                          type="button"
                          onClick={() => openUser(user)}
                          class="press flex items-center gap-2 rounded-2xl border border-white/70 bg-white/55 p-2 text-left transition hover:bg-white/85"
                        >
                          <Avatar user={user} size={32} />
                          <span class="min-w-0">
                            <span class="block truncate text-[11px] font-medium">{user.name}</span>
                            <span class="mt-0.5 block truncate text-[9px] text-muted">
                              {user.species} · {user.location}
                            </span>
                          </span>
                        </button>
                      )}
                    </For>
                  </div>
                </section>
              </div>
            </div>
            <p class="mt-3 text-center text-[9px] tracking-[0.14em] text-muted/70">
              按 ESC 关闭 · 仅搜索公开名片与兽聚
            </p>
          </div>
        </div>
      </Show>
    </Portal>
  )
}
