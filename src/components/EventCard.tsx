import { A } from '@solidjs/router'
import { ChevronRight, MapPin, Users } from 'lucide-solid'
import { accentStyles, namesOf, type EventItem } from '../lib/data'
import { AvatarStack } from './Avatar'

export function EventCard(props: { event: EventItem; class?: string; full?: boolean }) {
  const accent = () => accentStyles[props.event.accent]

  return (
    <A
      href={`/event/${props.event.id}`}
      class={`group press relative block shrink-0 snap-start overflow-hidden rounded-[28px] border border-white/80 bg-white/80 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft ${props.class ?? ''}`}
      classList={{
        'w-full': props.full,
        'w-[87%]': !props.full,
      }}
    >
      <div class={`relative overflow-hidden bg-gradient-to-br ${accent().wash} px-4 pb-4 pt-4`}>
        <span
          class="pointer-events-none absolute -right-2 -top-7 select-none text-[96px] font-semibold leading-none tracking-[-0.08em] text-ink/[0.055]"
          aria-hidden="true"
        >
          {props.event.watermark}
        </span>
        <span class={`absolute -bottom-8 -right-4 h-24 w-24 rounded-full ${accent().glow} blur-3xl`} />

        <div class="relative flex gap-3">
          <div
            class={`flex h-[68px] w-[58px] shrink-0 flex-col items-center justify-center rounded-[18px] ${accent().date} shadow-[0_10px_20px_-14px_rgba(52,34,24,0.75)]`}
          >
            <span class="text-[10px] font-medium tracking-[0.1em] opacity-80">{props.event.month}</span>
            <span class="mt-0.5 text-[19px] font-semibold leading-none tracking-[-0.03em]">
              {props.event.days}
            </span>
          </div>

          <div class="min-w-0 flex-1">
            <div class="flex items-start justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class={`inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-1 text-[10px] font-medium ${accent().text}`}>
                  <span class="h-1 w-1 rounded-full bg-current" />
                  {props.event.tags[0]}
                </span>
                <span class="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-1 text-[10px] font-medium text-muted">
                  <MapPin size={9} stroke-width={2} />
                  {props.event.city}
                </span>
              </div>
              <span class="shrink-0 rounded-full border border-white/60 bg-white/50 px-2 py-1 text-[10px] font-medium text-clay/90">
                {props.event.countdown}
              </span>
            </div>
            <h3 class="mt-2 truncate text-[18px] font-semibold tracking-[-0.02em]">
              {props.event.title}
            </h3>
            <div class="mt-1.5 flex items-center gap-2 text-[11px] text-muted">
              <span class="inline-flex items-center gap-1">
                <Users size={11} stroke-width={1.8} />
                共 <b class="font-semibold text-ink">{props.event.going}</b> 人同去
              </span>
              <span class={`rounded-full ${accent().soft} px-1.5 py-0.5 text-[10px] font-medium`}>
                +{props.event.added} 新增
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between gap-2 border-t border-dashed border-line/90 bg-white/65 px-4 py-2.5">
        <div class="flex min-w-0 items-center gap-2">
          <AvatarStack userIds={props.event.attendees} size={23} max={4} />
          <p class="min-w-0 truncate text-[10.5px] text-muted">
            <span class="text-ink/70">{namesOf(props.event.attendees.slice(0, 3))}</span>
            <span> 等已挂名片</span>
          </p>
        </div>
        <span class={`flex shrink-0 items-center gap-0.5 rounded-full ${accent().date} px-2.5 py-1.5 text-[11px] font-medium shadow-[0_6px_14px_-10px_rgba(52,34,24,0.7)]`}>
          打卡墙
          <ChevronRight size={11} stroke-width={2.2} />
        </span>
      </div>
    </A>
  )
}
