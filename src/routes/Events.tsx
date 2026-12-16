import { A } from '@solidjs/router'
import { ArrowUpRight, CalendarDays, MapPin, Sparkles, Users } from 'lucide-solid'
import { For, Show, createMemo, createSignal } from 'solid-js'
import { events } from '../lib/data'
import { EventCard } from '../components/EventCard'
import { LiveDot, PawMark } from '../components/Decor'

const cities = ['全部', ...Array.from(new Set(events.map((event) => event.city)))]

export default function Events() {
  const [city, setCity] = createSignal('全部')
  const filtered = createMemo(() =>
    city() === '全部' ? events : events.filter((event) => event.city === city()),
  )
  const featured = () => events[0]

  return (
    <div class="animate-fade">
      <section class="px-4 pt-5">
        <p class="flex items-center gap-2 text-[8.5px] font-semibold tracking-[0.24em] text-muted">
          <LiveDot tone="clay" />
          EVENT CALENDAR
        </p>
        <h1 class="mt-2.5 text-[32px] font-semibold leading-[1.06] tracking-[-0.04em]">
          下一场，
          <br />
          去哪里<span class="text-clay">？</span>
        </h1>
        <p class="mt-2.5 max-w-[250px] text-[10.5px] leading-relaxed text-muted">
          从冬日的灯串到夏天的海风。先挂一张名片，再慢慢决定。
        </p>
      </section>

      <A
        href={`/event/${featured().id}`}
        class="press group relative mx-4 mt-5 block overflow-hidden rounded-[30px] bg-ink shadow-soft"
      >
        <img
          src="/art/event-winter.svg"
          alt="冬日兽聚夜晚的灯串与雪地"
          class="h-[290px] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
        <span class="absolute inset-0 bg-gradient-to-t from-[#1d181f] via-[#1d181f]/35 to-transparent" />
        <span class="absolute inset-0 bg-gradient-to-r from-[#1d181f]/45 to-transparent" />

        <span class="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-[8.5px] font-semibold tracking-[0.14em] text-white/90 backdrop-blur">
          <Sparkles size={10} stroke-width={2} />
          本周精选 · EDITOR'S PICK
        </span>

        <div class="absolute inset-x-0 bottom-0 p-4 text-white">
          <div class="flex flex-wrap items-center gap-1.5 text-[9px]">
            <span class="rounded-full bg-white/15 px-2 py-1 backdrop-blur">大型聚会</span>
            <span class="flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 backdrop-blur">
              <MapPin size={9} />
              {featured().city}
            </span>
            <span class="rounded-full bg-[#e8a476] px-2 py-1 font-medium text-[#2c1c14]">
              {featured().countdown}
            </span>
          </div>
          <h2 class="mt-2.5 text-[24px] font-semibold leading-tight tracking-[-0.03em]">
            {featured().title}
          </h2>
          <div class="mt-2 flex items-center justify-between gap-3 border-t border-white/15 pt-3">
            <div class="flex items-center gap-2 text-[10px] text-white/75">
              <Users size={11} />
              共 <b class="font-semibold text-white">{featured().going}</b> 人同去
              <span class="h-2.5 w-px bg-white/20" />
              {featured().dateLabel}
            </div>
            <span class="flex items-center gap-0.5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold text-ink">
              查看详情
              <ArrowUpRight size={11} stroke-width={2.2} />
            </span>
          </div>
        </div>
      </A>

      <div class="sticky top-[58px] z-30 mt-5 border-y border-white/50 bg-cream/90 py-2.5 backdrop-blur-xl">
        <div class="flex items-center gap-2 px-4">
          <div class="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto" role="tablist" aria-label="按城市筛选">
            <For each={cities}>
              {(item) => {
                const active = () => city() === item
                return (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active()}
                    onClick={() => setCity(item)}
                    class="press shrink-0 rounded-full border px-3.5 py-2 text-[11px] font-medium transition"
                    classList={{
                      'border-ink bg-ink text-[#fdf8f1]': active(),
                      'border-white/80 bg-white/65 text-muted hover:bg-white hover:text-ink': !active(),
                    }}
                  >
                    {item}
                  </button>
                )
              }}
            </For>
          </div>
          <span class="flex shrink-0 items-center gap-1 text-[9.5px] text-muted">
            <CalendarDays size={10} />
            {filtered().length} 场
          </span>
        </div>
      </div>

      <section class="mt-4 space-y-3 px-4" aria-label="兽聚列表">
        <For each={filtered()}>
          {(event) => <EventCard event={event} full />}
        </For>
        <Show when={filtered().length === 0}>
          <div class="rounded-[26px] border border-white/80 bg-white/60 px-6 py-10 text-center text-[10.5px] text-muted">
            这座城市暂时还没有排期，去别的城市看看？
            <button
              type="button"
              onClick={() => setCity('全部')}
              class="ml-1 font-medium text-clay"
            >
              查看全部
            </button>
          </div>
        </Show>
      </section>

      <footer class="mt-7 flex flex-col items-center gap-2 px-4 pb-2 text-center">
        <span class="grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-white/55 text-clay/80">
          <PawMark size={14} />
        </span>
        <p class="text-[9.5px] text-muted">排期会持续更新 · 以主办方最终公告为准</p>
      </footer>
    </div>
  )
}
