import { A, useParams } from '@solidjs/router'
import {
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  PartyPopper,
  Share2,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-solid'
import { For, Show, createMemo } from 'solid-js'
import { accentStyles, eventById, namesOf, userById, type Checkin } from '../lib/data'
import { useApp } from '../lib/store'
import { Avatar, AvatarStack } from '../components/Avatar'
import { PawMark } from '../components/Decor'

export default function EventDetail() {
  const params = useParams()
  const app = useApp()
  const event = () => eventById(params.id)
  const accent = () => accentStyles[event()?.accent ?? 'clay']
  const hasCover = () => event()?.id === 'winter-2026'
  const checked = () => (event() ? app.hasCheckedIn(event()!.id) : false)
  const going = () => (event() ? event()!.going + (checked() ? 1 : 0) : 0)
  const added = () => (event() ? event()!.added + (checked() ? 1 : 0) : 0)

  const wall = createMemo<Checkin[]>(() => {
    if (!event()) return []
    if (!checked()) return event()!.checkins
    return [
      { userId: 'xinghuo', time: '刚刚', note: '从「最新动态」来打卡，名片已经挂上啦。' },
      ...event()!.checkins,
    ]
  })
  const attendeeIds = createMemo(() => {
    if (!event()) return []
    return checked() ? [...event()!.attendees, 'xinghuo'] : event()!.attendees
  })

  const toggle = () => {
    if (!event()) return
    app.toggleCheckIn(event()!.id, event()!.title)
  }

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      app.showToast('链接已复制', '把它分享给同好吧')
    } catch {
      app.showToast('分享链接', window.location.href)
    }
  }

  return (
    <div class="animate-fade">
      <Show
        when={event()}
        fallback={
          <div class="flex flex-col items-center px-6 pt-24 text-center">
            <span class="grid h-14 w-14 place-items-center rounded-full bg-white/70 text-clay">
              <PawMark size={24} />
            </span>
            <h1 class="mt-4 text-[18px] font-semibold">这场兽聚暂时找不到了</h1>
            <p class="mt-1.5 text-[10.5px] text-muted">可能已经结束，或者链接有点小问题。</p>
            <A
              href="/events"
              class="press mt-4 rounded-full bg-ink px-4 py-2 text-[10.5px] font-medium text-[#fdf8f1]"
            >
              回到兽聚日历
            </A>
          </div>
        }
      >
        <>
            {/* hero */}
            <section
              class="relative mx-4 mt-4 overflow-hidden rounded-[30px] bg-ink shadow-soft"
              classList={{ 'text-white': hasCover(), 'text-ink': !hasCover() }}
            >
              <Show
                when={hasCover()}
                fallback={
                  <div class={`absolute inset-0 bg-gradient-to-br ${accent().wash}`}>
                    <span class="absolute -right-4 -top-8 select-none text-[190px] font-semibold leading-none tracking-[-0.08em] text-ink/[0.045]">
                      {event()!.watermark}
                    </span>
                    <span class={`absolute -bottom-10 -left-6 h-40 w-40 rounded-full ${accent().glow} blur-2xl`} />
                    <span class="absolute right-8 top-24 h-16 w-16 rounded-full border border-white/40" />
                    <span class="absolute right-16 top-36 h-3 w-3 rounded-full bg-white/50" />
                  </div>
                }
              >
                <img
                  src="/art/event-winter.svg"
                  alt={`${event()!.title}的冬日灯串与雪地场景`}
                  class="absolute inset-0 h-full w-full object-cover"
                />
                <span class="absolute inset-0 bg-gradient-to-t from-[#1a161d]/95 via-[#1a161d]/45 to-[#1a161d]/10" />
              </Show>

              <div class="relative flex min-h-[350px] flex-col justify-between p-4">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex flex-wrap gap-1.5">
                    <For each={event()!.tags}>
                      {(tag) => (
                        <span
                          class="rounded-full px-2 py-1 text-[9px] font-medium backdrop-blur"
                          classList={{
                            'bg-white/15 text-white/90': hasCover(),
                            'bg-white/60 text-ink/75': !hasCover(),
                          }}
                        >
                          {tag}
                        </span>
                      )}
                    </For>
                  </div>
                  <span
                    class="shrink-0 rounded-full px-2 py-1 text-[9px] font-medium backdrop-blur"
                    classList={{
                      'bg-[#e8a476] text-[#2c1c14]': hasCover(),
                      'bg-white/70 text-clay': !hasCover(),
                    }}
                  >
                    {event()!.countdown}
                  </span>
                </div>

                <div>
                  <div class="flex items-end gap-3">
                    <span
                      class={`flex h-[64px] w-[58px] shrink-0 flex-col items-center justify-center rounded-[18px] ${accent().date} text-white shadow-[0_14px_28px_-18px_rgba(0,0,0,0.75)]`}
                    >
                      <span class="text-[9px] tracking-[0.1em] opacity-80">{event()!.month}</span>
                      <span class="mt-0.5 text-[19px] font-semibold leading-none">{event()!.days}</span>
                    </span>
                    <div class="min-w-0 pb-0.5">
                      <p class="text-[9px] tracking-[0.14em] opacity-70">
                        {event()!.dateLabel} · {event()!.weekday}
                      </p>
                      <h1 class="mt-1 text-[22px] font-semibold leading-[1.1] tracking-[-0.03em]">
                        {event()!.title}
                      </h1>
                    </div>
                  </div>

                  <p class="mt-3 flex items-center gap-1.5 text-[10px] opacity-75">
                    <MapPin size={11} stroke-width={1.9} />
                    {event()!.venue}
                  </p>

                  <div
                    class="mt-3 flex items-center justify-between gap-2 border-t pt-3"
                    classList={{
                      'border-white/15': hasCover(),
                      'border-white/70': !hasCover(),
                    }}
                  >
                    <div class="flex items-center gap-2">
                      <AvatarStack
                        userIds={attendeeIds()}
                        size={25}
                        max={4}
                        ringClass={hasCover() ? 'ring-white/25' : 'ring-white/90'}
                      />
                      <p class="text-[9.5px] opacity-80">
                        共 <b class="font-semibold">{going()}</b> 人同去 · +{added()} 新增
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={share}
                      aria-label="复制分享链接"
                      class="press grid h-8 w-8 shrink-0 place-items-center rounded-full backdrop-blur transition"
                      classList={{
                        'bg-white/15 text-white hover:bg-white/25': hasCover(),
                        'bg-white/70 text-ink hover:bg-white': !hasCover(),
                      }}
                    >
                      <Share2 size={13} stroke-width={1.9} />
                    </button>
                  </div>

                  <div class="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggle}
                      class="press flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[11px] font-semibold transition"
                      classList={{
                        'bg-white text-ink hover:bg-white/90': hasCover() && !checked(),
                        'bg-[#dfe9db] text-[#4f6b4a]': checked(),
                        'bg-ink text-[#fdf8f1]': !hasCover() && !checked(),
                      }}
                    >
                      <Check size={13} stroke-width={2.4} />
                      {checked() ? '已打卡 · 名片已挂上' : '我要打卡'}
                    </button>
                    <A
                      href="#wall"
                      class="press grid h-9 w-9 place-items-center rounded-full backdrop-blur"
                      classList={{
                        'bg-white/15 text-white hover:bg-white/25': hasCover(),
                        'bg-white/70 text-ink hover:bg-white': !hasCover(),
                      }}
                      aria-label="去打卡墙"
                    >
                      <PartyPopper size={14} stroke-width={1.8} />
                    </A>
                  </div>
                </div>
              </div>
            </section>

            {/* attendee strip */}
            <section class="mx-4 mt-3 flex items-center justify-between gap-2 rounded-[22px] border border-white/80 bg-white/65 px-3.5 py-3 shadow-card backdrop-blur">
              <div class="flex min-w-0 items-center gap-2">
                <AvatarStack userIds={attendeeIds()} size={26} max={5} />
                <p class="min-w-0 truncate text-[9.5px] text-muted">
                  <span class="text-ink/75">{namesOf(event()!.attendees.slice(0, 3))}</span> 等已挂名片
                </p>
              </div>
              <A href="#wall" class="flex shrink-0 items-center text-[9.5px] font-medium text-clay">
                打卡墙
                <ChevronRight size={11} />
              </A>
            </section>

            {/* check-in wall */}
            <section id="wall" class="mt-6 scroll-mt-24">
              <div class="flex items-end justify-between px-4">
                <div>
                  <p class="text-[8.5px] font-semibold tracking-[0.22em] text-muted">CHECK-IN WALL</p>
                  <h2 class="mt-1 flex items-center gap-1.5 text-[16px] font-semibold tracking-[-0.01em]">
                    打卡墙
                    <span class="rounded-full bg-[#f5e8db] px-1.5 py-0.5 text-[8.5px] font-medium text-clay">
                      {wall().length} 条
                    </span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={toggle}
                  class="press inline-flex items-center gap-1 rounded-full border border-white/85 bg-white/70 px-3 py-1.5 text-[9.5px] font-medium text-clay"
                >
                  <PartyPopper size={11} stroke-width={1.9} />
                  {checked() ? '取消打卡' : '打个卡'}
                </button>
              </div>

              <div class="mt-3 space-y-2 px-4">
                <For each={wall()}>
                  {(entry) => {
                    const user = () => userById(entry.userId)
                    return (
                      <article class="flex gap-2.5 rounded-[22px] border border-white/80 bg-white/65 p-3 shadow-[0_10px_26px_-26px_rgba(60,40,26,0.7)] backdrop-blur transition hover:bg-white/85">
                        <A href={`/u/${user().id}`} class="press shrink-0 self-start rounded-full">
                          <Avatar user={user()} size={36} />
                        </A>
                        <div class="min-w-0 flex-1">
                          <div class="flex items-center justify-between gap-2">
                            <p class="flex min-w-0 items-center gap-1.5">
                              <A
                                href={`/u/${user().id}`}
                                class="truncate text-[11.5px] font-semibold hover:text-clay"
                              >
                                {user().name}
                              </A>
                              <span class="shrink-0 text-[9px] text-muted">{user().species}</span>
                              <Show when={entry.userId === 'xinghuo' && checked()}>
                                <span class="shrink-0 rounded-full bg-[#eaf0e6] px-1.5 py-0.5 text-[7.5px] font-medium text-[#55735c]">
                                  我
                                </span>
                              </Show>
                            </p>
                            <span class="shrink-0 text-[8.5px] text-muted/80">{entry.time}</span>
                          </div>
                          <p class="mt-1 text-[10px] leading-relaxed text-muted">{entry.note}</p>
                        </div>
                      </article>
                    )
                  }}
                </For>
              </div>
            </section>

            {/* info */}
            <section class="mt-6 px-4">
              <p class="text-[8.5px] font-semibold tracking-[0.22em] text-muted">ABOUT THE EVENT</p>
              <h2 class="mt-1 text-[16px] font-semibold tracking-[-0.01em]">活动信息</h2>

              <div class="mt-3 overflow-hidden rounded-[26px] border border-white/80 bg-white/70 shadow-card backdrop-blur">
                <div class="grid grid-cols-2 gap-px bg-line/60">
                  <div class="bg-white/70 p-3.5">
                    <p class="flex items-center gap-1 text-[8.5px] tracking-[0.08em] text-muted">
                      <CalendarDays size={10} /> 日期
                    </p>
                    <p class="mt-1.5 text-[12px] font-semibold">{event()!.dateLabel}</p>
                    <p class="mt-0.5 text-[8.5px] text-muted">{event()!.weekday}</p>
                  </div>
                  <div class="bg-white/70 p-3.5">
                    <p class="flex items-center gap-1 text-[8.5px] tracking-[0.08em] text-muted">
                      <MapPin size={10} /> 城市
                    </p>
                    <p class="mt-1.5 text-[12px] font-semibold">{event()!.city}</p>
                    <p class="mt-0.5 truncate text-[8.5px] text-muted">{event()!.venue}</p>
                  </div>
                  <div class="bg-white/70 p-3.5">
                    <p class="flex items-center gap-1 text-[8.5px] tracking-[0.08em] text-muted">
                      <Ticket size={10} /> 门票
                    </p>
                    <p class="mt-1.5 text-[12px] font-semibold">{event()!.price}</p>
                    <p class="mt-0.5 text-[8.5px] text-muted">现场验票入场</p>
                  </div>
                  <div class="bg-white/70 p-3.5">
                    <p class="flex items-center gap-1 text-[8.5px] tracking-[0.08em] text-muted">
                      <Users size={10} /> 同去
                    </p>
                    <p class="mt-1.5 text-[12px] font-semibold">{going()} 人</p>
                    <p class="mt-0.5 text-[8.5px] text-muted">本周 +{added()} 新增</p>
                  </div>
                </div>

                <div class="p-4">
                  <p class="text-[10.5px] leading-[1.8] text-muted">{event()!.description}</p>
                  <div class="mt-3 space-y-2">
                    <For each={event()!.highlights}>
                      {(highlight) => (
                        <div class="flex items-start gap-2">
                          <span class="mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-[#eaf0e6] text-[#63815d]">
                            <Check size={8} stroke-width={3} />
                          </span>
                          <span class="text-[10px] leading-relaxed text-ink/75">{highlight}</span>
                        </div>
                      )}
                    </For>
                  </div>
                </div>
              </div>
            </section>

            {/* ask-to-go */}
            <section class="mx-4 mt-4 overflow-hidden rounded-[26px] border border-white/80 bg-gradient-to-br from-[#fff9f1] to-[#f8e7d7] p-4 shadow-card">
              <div class="flex items-center gap-2 text-[10px] text-clay">
                <Sparkles size={12} />
                挂上名片，就能被同好看到
              </div>
              <p class="mt-1.5 text-[10px] leading-relaxed text-muted">
                「打卡」会出现在你的名片与最新动态里。取消打卡不会影响已经交换的联系方式。
              </p>
              <div class="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggle}
                  class="press flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ink py-2.5 text-[10.5px] font-semibold text-[#fdf8f1]"
                >
                  <Check size={12} stroke-width={2.4} />
                  {checked() ? '已打卡 · 点击取消' : '我要打卡'}
                </button>
                <A
                  href="/friends"
                  class="press rounded-full border border-white/80 bg-white/70 px-4 py-2.5 text-[10.5px] font-medium text-ink"
                >
                  找同去的人
                </A>
              </div>
              <p class="mt-2.5 flex items-center justify-center gap-1 text-[8.5px] text-muted/80">
                <Clock size={9} />
                打卡截止至 {event()!.dateLabel} 23:59
              </p>
            </section>

            <footer class="mt-6 flex flex-col items-center gap-2 px-4 pb-2 text-center">
              <span class="grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-white/55 text-clay/80">
                <PawMark size={14} />
              </span>
              <A href="/events" class="text-[9.5px] font-medium text-clay">
                看看别的兽聚 →
              </A>
            </footer>
          </>
      </Show>
    </div>
  )
}
