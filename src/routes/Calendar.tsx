import { A } from '@solidjs/router'
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Gift,
  Sparkles,
} from 'lucide-solid'
import { For, Show, createMemo, createSignal } from 'solid-js'
import { accentStyles, eventById, events, type PostImage } from '../lib/data'
import { useApp } from '../lib/store'
import { RibbonBow } from '../components/Decor'

interface MonthData {
  key: string
  label: string
  start: number
  days: number
  marks: Record<number, string>
  eggs?: number[]
}

const months: MonthData[] = [
  {
    key: '2026-12',
    label: '2026 年 12 月',
    start: 1,
    days: 31,
    marks: {
      18: 'winter-2026',
      19: 'winter-2026',
      20: 'winter-2026',
    },
    eggs: [25],
  },
  {
    key: '2027-01',
    label: '2027 年 1 月',
    start: 4,
    days: 31,
    marks: {
      1: 'industrial',
    },
  },
]

const cardFaces: PostImage[] = [
  { src: '/art/post-stamp.svg', alt: '冬兽聚限定纪念邮票卡面', label: '冬夜 · 纪念邮票' },
  { src: '/art/post-chibi.svg', alt: '白色毛绒狼的星夜设图卡面', label: '星夜 · 设图卡面' },
  { src: '/art/post-fursuit.svg', alt: '暖光房间里的兽装与折扇卡面', label: '冬日 · 片场卡面' },
]

export default function CalendarRoute() {
  const app = useApp()
  const [monthIndex, setMonthIndex] = createSignal(0)
  const [selected, setSelected] = createSignal<string | null>('winter-2026')
  const [eggOpen, setEggOpen] = createSignal(false)
  const month = () => months[monthIndex()]
  const selectedEvent = () => {
    const id = selected()
    if (id === 'winter-2026' && monthIndex() === 1) return events[1]
    return eventById(id ?? 'winter-2026') ?? events[0]
  }

  const cells = createMemo(() => {
    const current = month()
    const list: Array<number | null> = Array.from({ length: current.start }, () => null)
    for (let day = 1; day <= current.days; day += 1) list.push(day)
    while (list.length % 7 !== 0) list.push(null)
    return list
  })

  const changeMonth = (delta: number) => {
    const next = Math.min(months.length - 1, Math.max(0, monthIndex() + delta))
    if (next === monthIndex()) return
    setMonthIndex(next)
    const firstMarked = Object.values(months[next].marks)[0] ?? null
    setSelected(firstMarked)
  }

  const openEgg = () => {
    if (eggOpen()) return
    setEggOpen(true)
    app.showToast('圣诞彩蛋已拆开', '限定「冬夜巡游」卡面已放进星历')
  }

  const accent = () => accentStyles[selectedEvent().accent]

  return (
    <div class="animate-fade">
      <section class="px-4 pt-5">
        <p class="flex items-center gap-2 text-[8.5px] font-semibold tracking-[0.24em] text-muted">
          <Sparkles size={10} class="text-clay" />
          STAR CALENDAR
        </p>
        <h1 class="mt-2.5 text-[32px] font-semibold leading-[1.04] tracking-[-0.04em]">
          星历
          <span class="text-clay">.</span>
        </h1>
        <p class="mt-2.5 max-w-[255px] text-[10.5px] leading-relaxed text-muted">
          把兽聚、摊位与彩蛋装进一个月里。首页的卡面，每天都会翻一页。
        </p>
      </section>

      {/* card faces */}
      <section class="mt-5">
        <div class="flex items-end justify-between px-4">
          <div>
            <p class="text-[8.5px] font-semibold tracking-[0.2em] text-muted">NEW CARD FACES</p>
            <h2 class="mt-1 text-[15px] font-semibold">首页上了「星历」新卡面</h2>
          </div>
          <span class="rounded-full bg-[#f7e8da] px-2 py-1 text-[8.5px] font-medium text-clay">
            限量 3 款
          </span>
        </div>
        <div class="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto px-4 pb-1">
          <For each={cardFaces}>
            {(face, index) => (
              <button
                type="button"
                onClick={() => app.openLightbox(cardFaces, index())}
                class="press group w-[43%] shrink-0 overflow-hidden rounded-[20px] border border-white/80 bg-white/70 p-1.5 text-left shadow-card"
              >
                <span class="block overflow-hidden rounded-[14px]">
                  <img
                    src={face.src}
                    alt={face.alt}
                    class="aspect-square w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </span>
                <span class="mt-1.5 flex items-center justify-between px-0.5 pb-0.5">
                  <span class="truncate text-[9px] font-medium text-ink/75">{face.label}</span>
                  <span class="ml-1 shrink-0 text-[7.5px] tracking-[0.1em] text-muted">0{index() + 1}</span>
                </span>
              </button>
            )}
          </For>
        </div>
      </section>

      {/* calendar */}
      <section class="mx-4 mt-5 overflow-hidden rounded-[28px] border border-white/85 bg-white/70 p-4 shadow-card backdrop-blur">
        <header class="flex items-center justify-between">
          <div>
            <p class="flex items-center gap-1.5 text-[9px] text-muted">
              <CalendarDays size={11} stroke-width={1.8} />
              {month().label}
            </p>
            <p class="mt-1 text-[9px] text-muted/70">点亮的日期都有兽聚或彩蛋</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              disabled={monthIndex() === 0}
              aria-label="上个月"
              class="press grid h-8 w-8 place-items-center rounded-full border border-white/80 bg-white/70 text-muted transition hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              disabled={monthIndex() === months.length - 1}
              aria-label="下个月"
              class="press grid h-8 w-8 place-items-center rounded-full border border-white/80 bg-white/70 text-muted transition hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </header>

        <div class="mt-3 grid grid-cols-7 text-center text-[8.5px] tracking-[0.08em] text-muted/70">
          <For each={['一', '二', '三', '四', '五', '六', '日']}>
            {(day) => <span class="py-1">{day}</span>}
          </For>
        </div>

        <div class="mt-1 grid grid-cols-7 gap-y-1">
          <For each={cells()}>
            {(day) => {
              const eventId = () => (day ? month().marks[day] : undefined)
              const current = () => (eventId() ? eventById(eventId()) : undefined)
              const active = () => day !== null && current()?.id === selectedEvent().id
              const isToday = () => monthIndex() === 0 && day === 16
              const isEgg = () => day !== null && !!month().eggs?.includes(day)
              return (
                <div class="flex h-10 items-center justify-center">
                  <Show
                    when={day !== null}
                    fallback={<span class="h-8 w-8" />}
                  >
                    <button
                      type="button"
                      disabled={!current() && !isEgg()}
                      onClick={() => {
                        if (eventId()) setSelected(eventId()!)
                        else if (isEgg()) openEgg()
                      }}
                      aria-label={
                        day
                          ? `${month().label}${day}日${current() ? ` · ${current()!.title}` : ''}${isEgg() && !current() ? ' · 圣诞彩蛋' : ''}`
                          : ''
                      }
                      aria-pressed={active()}
                      class="press relative grid h-8 w-8 place-items-center rounded-full text-[10.5px] transition disabled:cursor-default"
                      classList={{
                        'bg-ink text-[#fdf8f1] shadow-[0_8px_16px_-12px_rgba(39,32,27,0.9)]': active(),
                        'bg-[#f5e8db] font-semibold text-clay hover:bg-[#f0ddc9]': !!current() && !active(),
                        'bg-[#f9e7dd] font-semibold text-[#c0653f] hover:bg-[#f3d6c8]': isEgg() && !current() && !active(),
                        'text-ink/70 hover:bg-white/70': !current() && !isToday() && !isEgg(),
                        'font-semibold text-clay': isToday() && !active(),
                      }}
                    >
                      {day}
                      <Show when={current() && !active()}>
                        <span class="absolute bottom-1 h-0.5 w-0.5 rounded-full bg-clay" />
                      </Show>
                      <Show when={isEgg() && !current()}>
                        <span class="absolute bottom-1 h-0.5 w-0.5 rounded-full bg-[#c97a58]" />
                      </Show>
                      <Show when={isToday()}>
                        <span
                          class="absolute -bottom-0.5 h-0.5 w-2.5 rounded-full"
                          classList={{ 'bg-white/80': active(), 'bg-clay': !active() }}
                        />
                      </Show>
                    </button>
                  </Show>
                </div>
              )
            }}
          </For>
        </div>

        <div class={`mt-3 rounded-[20px] bg-gradient-to-br ${accent().wash} p-3`}>
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <p class="text-[8px] font-medium tracking-[0.12em] text-muted">
                {selectedEvent().dateLabel} · {selectedEvent().city}
              </p>
              <p class="mt-1 truncate text-[12px] font-semibold">{selectedEvent().title}</p>
              <p class="mt-0.5 text-[9px] text-muted">
                共 {selectedEvent().going} 人同去 · {selectedEvent().countdown}
              </p>
            </div>
            <A
              href={`/event/${selectedEvent().id}`}
              class={`press flex shrink-0 items-center gap-0.5 rounded-full ${accent().date} px-2.5 py-1.5 text-[9px] font-medium`}
            >
              去看看
              <ArrowRight size={10} />
            </A>
          </div>
        </div>
      </section>

      {/* 12/25 egg */}
      <section class="mx-4 mt-4 overflow-hidden rounded-[26px] border border-white/85 bg-gradient-to-br from-[#fff8ef] to-[#f7e2cf] p-4 shadow-card">
        <div class="flex items-start gap-3">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-[14px] border border-white/70 bg-white/70">
            <RibbonBow size={22} />
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-[8.5px] font-semibold tracking-[0.18em] text-clay">12 / 25 · SURPRISE</p>
            <h2 class="mt-1 text-[14px] font-semibold">拆一份圣诞小惊喜</h2>
            <p class="mt-1 text-[10px] leading-relaxed text-muted">
              {eggOpen()
                ? '限定「冬夜巡游」卡面已经放进你的星历，去首页换上新卡面吧。'
                : '当天会有一张不公开的冬日卡面。现在可以先把它记在日历里。'}
            </p>
            <button
              type="button"
              onClick={openEgg}
              class="press mt-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[10px] font-medium text-[#fdf8f1] transition"
              classList={{ 'bg-[#dfe9db] text-[#4f6b4a]': eggOpen() }}
            >
              <Gift size={11} stroke-width={1.9} />
              {eggOpen() ? '已拆开 · 收下卡面' : '提前拆开看看'}
            </button>
          </div>
        </div>
        <Show when={eggOpen()}>
          <div class="animate-pop mt-3 flex items-center gap-2.5 rounded-2xl bg-white/60 p-2.5">
            <img
              src="/art/post-stamp.svg"
              alt="冬夜巡游限定卡面"
              class="h-14 w-14 rounded-xl object-cover"
            />
            <div class="min-w-0 flex-1">
              <p class="text-[10px] font-semibold">冬夜巡游 · 限定卡面</p>
              <p class="mt-0.5 text-[8.5px] text-muted">编号 001 — 只属于 2026 的冬天</p>
            </div>
            <button
              type="button"
              onClick={() => app.openLightbox([cardFaces[0]], 0)}
              class="press rounded-full bg-white/80 px-2.5 py-1.5 text-[8.5px] font-medium text-clay"
            >
              查看
            </button>
          </div>
        </Show>
      </section>

      {/* month list */}
      <section class="mt-6">
        <div class="flex items-end justify-between px-4">
          <h2 class="text-[16px] font-semibold">这个月的安排</h2>
          <A href="/events" class="text-[9.5px] font-medium text-clay">
            全部兽聚 →
          </A>
        </div>
        <div class="mt-3 space-y-2 px-4">
          <For each={events.slice(0, 3)}>
            {(event) => (
              <A
                href={`/event/${event.id}`}
                class="press flex items-center gap-3 rounded-[20px] border border-white/80 bg-white/65 p-3 shadow-[0_10px_26px_-26px_rgba(60,40,26,0.7)] backdrop-blur transition hover:bg-white/85"
              >
                <span class={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-[14px] ${accentStyles[event.accent].date}`}>
                  <span class="text-[7.5px] tracking-[0.08em] opacity-80">{event.month}</span>
                  <span class="text-[11px] font-semibold leading-tight">{event.days}</span>
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-[11px] font-medium">{event.title}</span>
                  <span class="mt-0.5 block text-[9px] text-muted">
                    {event.city} · {event.venue}
                  </span>
                </span>
                <ChevronRight size={14} class="shrink-0 text-muted/60" />
              </A>
            )}
          </For>
        </div>
      </section>

      <footer class="mt-6 flex flex-col items-center gap-2 px-4 pb-2 text-center">
        <span class="grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-white/55 text-clay/80">
          <CalendarDays size={13} />
        </span>
        <p class="text-[9.5px] text-muted">星历每天 00:00 更新 · 彩蛋只在当天出现</p>
      </footer>
    </div>
  )
}
