import { A } from '@solidjs/router'
import { ArrowRight, Bookmark, Info, RefreshCw, Sparkles, X } from 'lucide-solid'
import { For, Show, createMemo, createSignal, onCleanup } from 'solid-js'
import { events, filterOptions, posts, type FilterKey } from '../lib/data'
import { useApp } from '../lib/store'
import { PostCard } from '../components/PostCard'
import { EventCard } from '../components/EventCard'
import { TrendingEvent } from '../components/TrendingEvent'
import { NewFriendsCard } from '../components/NewFriendsCard'
import { SectionHeading, Garland, RibbonBow, PawMark, LiveDot } from '../components/Decor'

export default function Home() {
  const app = useApp()
  const [filter, setFilter] = createSignal<FilterKey>('all')
  const [refreshing, setRefreshing] = createSignal(false)
  let refreshTimer: ReturnType<typeof setTimeout> | undefined

  const now = new Date()
  const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const weekday = weekdays[now.getDay()]
  const monthDay = `${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`
  const month = now.getMonth() + 1
  const day = now.getDate()

  const visiblePosts = createMemo(() => {
    const current = filter()
    if (current === 'saved') return posts.filter((post) => app.isFavorite(post.id))
    if (current === 'all') return posts
    return posts.filter((post) => post.kind === current)
  })

  const refresh = () => {
    if (refreshing()) return
    setRefreshing(true)
    refreshTimer = setTimeout(() => {
      setRefreshing(false)
      app.showToast('动态已刷新', '刚刚同步了 8 条名片更新')
    }, 800)
  }

  onCleanup(() => {
    if (refreshTimer) clearTimeout(refreshTimer)
  })

  return (
    <div class="animate-fade">
      {/* hero */}
      <section class="px-4 pt-5">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <p class="flex items-center gap-2 text-[9px] font-semibold tracking-[0.24em] text-muted">
              <LiveDot />
              {weekday} · {monthDay}
              <span class="h-2.5 w-px bg-line" />
              WINTER 2026
            </p>
            <h1 class="mt-2.5 text-[38px] font-semibold leading-[0.98] tracking-[-0.045em]">
              最新动态<span class="text-clay">.</span>
            </h1>
            <p class="mt-2.5 max-w-[245px] text-[11px] leading-relaxed text-muted">
              同好们的打卡、上新与营业中。
              <br />
              只收录名片与兽聚的真实动向。
            </p>
          </div>

          <div class="shrink-0 rounded-[20px] border border-white/80 bg-white/55 px-3 py-2.5 text-right shadow-[0_12px_28px_-24px_rgba(74,45,30,0.6)] backdrop-blur">
            <p class="text-[8.5px] font-medium tracking-[0.2em] text-muted">TODAY</p>
            <p class="mt-1 text-[18px] font-semibold leading-none tracking-[-0.04em]">
              {month}
              <span class="text-[10px] font-normal text-muted">/{day}</span>
            </p>
            <p class="mt-1.5 text-[8px] text-clay">冬 · 宜出门</p>
          </div>
        </div>
      </section>

      {/* easter egg */}
      <Show when={!app.eggDismissed()}>
        <section class="px-4 pt-1">
          <Garland />
          <div class="grain relative -mt-1 overflow-hidden rounded-[26px] border border-white/85 bg-gradient-to-br from-[#fff9f0] via-[#fdefe2] to-[#f9e0cd] p-4 shadow-card">
            <span class="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[#f2c7a4]/40 blur-2xl" />
            <span class="pointer-events-none absolute -bottom-8 left-10 h-20 w-20 rounded-full bg-[#e6b9c1]/25 blur-2xl" />

            <div class="relative flex items-start gap-3">
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-[14px] border border-white/70 bg-white/70 shadow-[0_8px_18px_-14px_rgba(120,70,45,0.6)]">
                <RibbonBow size={23} />
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5">
                  <span class="rounded-full bg-white/75 px-2 py-0.5 text-[8.5px] font-semibold tracking-[0.12em] text-clay">
                    今日彩蛋
                  </span>
                  <span class="text-[9px] tracking-[0.1em] text-muted">12/09 — 12/28</span>
                </div>
                <h2 class="mt-1.5 text-[15.5px] font-semibold tracking-[-0.01em]">
                  绕上丝带 · 圣诞树装点中
                </h2>
                <p class="mt-1 text-[11px] leading-relaxed text-muted">
                  首页标题与冬日剧情每天都在更新，12/25 当天还能拆圣诞小惊喜～
                </p>
              </div>
              <button
                type="button"
                onClick={() => app.dismissEgg()}
                aria-label="关闭今日彩蛋"
                class="press -mr-1 -mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted/70 transition hover:bg-white/60 hover:text-ink"
              >
                <X size={13} stroke-width={1.9} />
              </button>
            </div>

            <div class="relative mt-3 flex items-center justify-between rounded-2xl border border-white/60 bg-white/45 px-3 py-2">
              <span class="flex items-center gap-1.5 text-[9.5px] text-muted">
                <Sparkles size={10} stroke-width={1.8} class="text-clay/70" />
                每日更新 · 已装点 6 天
              </span>
              <A
                href="/calendar"
                class="flex items-center gap-0.5 text-[10.5px] font-semibold text-clay transition hover:text-clay-deep"
              >
                去星历看看
                <ArrowRight size={11} stroke-width={2} />
              </A>
            </div>
          </div>
        </section>
      </Show>

      {/* filters */}
      <div class="sticky top-[58px] z-30 mt-4 border-y border-white/50 bg-cream/90 py-2.5 backdrop-blur-xl">
        <div class="flex items-center gap-2 px-4">
          <div
            class="no-scrollbar -my-1 flex flex-1 items-center gap-2 overflow-x-auto py-1"
            role="tablist"
            aria-label="动态筛选"
          >
            <For each={filterOptions}>
              {(option) => {
                const active = () => filter() === option.key
                return (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active()}
                    onClick={() => setFilter(option.key)}
                    class="press relative shrink-0 rounded-full border px-3.5 py-2 text-[11px] font-medium transition"
                    classList={{
                      'border-ink bg-ink text-[#fdf8f1] shadow-[0_10px_18px_-14px_rgba(39,32,27,0.9)]': active(),
                      'border-white/80 bg-white/65 text-muted hover:border-white hover:bg-white hover:text-ink':
                        !active(),
                    }}
                  >
                    {option.label}
                    <Show when={option.key === 'saved' && app.favorites().length > 0}>
                      <span
                        class="absolute -right-1 -top-1 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-clay px-0.5 text-[7.5px] font-bold text-white"
                        aria-hidden="true"
                      >
                        {app.favorites().length}
                      </span>
                    </Show>
                  </button>
                )
              }}
            </For>
          </div>
          <button
            type="button"
            onClick={refresh}
            aria-label="刷新动态"
            class="press grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/85 bg-white/70 text-muted shadow-[0_6px_16px_-12px_rgba(74,45,30,0.55)] transition hover:bg-white hover:text-clay"
          >
            <RefreshCw
              size={14}
              stroke-width={1.9}
              classList={{ 'animate-spin': refreshing() }}
            />
          </button>
        </div>
        <p class="mt-2 flex items-center gap-1.5 px-4 text-[9.5px] leading-relaxed text-muted/85">
          <Info size={9} stroke-width={1.8} class="shrink-0" />
          仅展示名片更新与打卡动态，无用户主动发帖或评论功能
        </p>
      </div>

      {/* events */}
      <section class="mt-5">
        <SectionHeading title="近期热门兽聚" icon="diamond" hint={`横滑翻票 · 共 ${events.length} 场`} />
        <div
          class="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1"
          role="list"
          aria-label="近期热门兽聚"
        >
          <For each={events}>
            {(event) => (
              <div role="listitem" class="contents">
                <EventCard event={event} />
              </div>
            )}
          </For>
          <A
            href="/events"
            class="press flex w-[31%] shrink-0 snap-start flex-col items-center justify-center gap-2 rounded-[28px] border border-dashed border-sand bg-white/35 p-3 text-center transition hover:bg-white/60"
          >
            <span class="grid h-10 w-10 place-items-center rounded-full border border-white/80 bg-white/75 text-clay">
              <ArrowRight size={16} stroke-width={1.8} />
            </span>
            <span class="text-[10px] font-medium">查看全部</span>
            <span class="text-[8.5px] text-muted">{events.length} 场正在报名</span>
          </A>
        </div>
      </section>

      <TrendingEvent />

      {/* feed */}
      <section class="mt-6">
        <SectionHeading title="新鲜动态" icon="spark" hint="LIVE · 自动更新" />
        <div class="mt-3 space-y-3 px-4">
          <For each={visiblePosts()}>
            {(post, index) => (
              <>
                <PostCard post={post} index={index()} />
                <Show when={filter() === 'all' && post.id === 'post-zhiyan'}>
                  <NewFriendsCard />
                </Show>
              </>
            )}
          </For>

          <Show when={filter() === 'saved' && visiblePosts().length === 0}>
            <div class="animate-rise flex flex-col items-center rounded-[26px] border border-white/80 bg-white/70 px-6 py-10 text-center shadow-card">
              <span class="grid h-12 w-12 place-items-center rounded-full bg-[#f6ecdf] text-clay">
                <Bookmark size={19} stroke-width={1.6} />
              </span>
              <p class="mt-3 text-[13px] font-semibold">收藏夹还是空的</p>
              <p class="mt-1 max-w-[220px] text-[10px] leading-relaxed text-muted">
                在动态的右上角或底部点一下「收藏」，就能在这里找到它。
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                class="press mt-3.5 rounded-full bg-ink px-4 py-2 text-[10.5px] font-medium text-[#fdf8f1]"
              >
                查看全部动态
              </button>
            </div>
          </Show>

          <Show when={filter() !== 'saved' && visiblePosts().length === 0}>
            <div class="rounded-[26px] border border-white/80 bg-white/60 px-6 py-10 text-center text-[10.5px] text-muted">
              这个分类暂时没有新动态，晚点再来看看。
            </div>
          </Show>
        </div>
      </section>

      <footer class="mt-6 flex flex-col items-center gap-2 px-4 pb-2 text-center">
        <span class="grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-white/55 text-clay/80">
          <PawMark size={14} />
        </span>
        <p class="text-[9.5px] tracking-[0.06em] text-muted">今天先逛到这里 · 明天见</p>
        <A
          href="/events"
          class="text-[10px] font-medium text-clay transition hover:text-clay-deep"
        >
          去兽聚日历看看 →
        </A>
      </footer>
    </div>
  )
}
