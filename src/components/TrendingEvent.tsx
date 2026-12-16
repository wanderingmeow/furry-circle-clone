import { A } from '@solidjs/router'
import { ChevronRight, Flame, MapPin } from 'lucide-solid'
import { Show } from 'solid-js'
import { eventById } from '../lib/data'
import { useApp } from '../lib/store'
import { AvatarStack } from './Avatar'

export function TrendingEvent() {
  const app = useApp()
  const event = () => eventById('industrial')!
  const checked = () => app.hasCheckedIn(event().id)
  const going = () => event().going + (checked() ? 1 : 0)
  const avatars = () => (checked() ? [...event().attendees, 'xinghuo'] : event().attendees)

  return (
    <A
      href={`/event/${event().id}`}
      class="press group relative mx-4 mt-3 block overflow-hidden rounded-[26px] border border-white/85 bg-white/80 p-4 shadow-card backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:shadow-soft"
    >
      <span class="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[#f3c99d]/35 blur-2xl" />
      <div class="relative flex items-start gap-2.5">
        <span class="grid h-9 w-9 shrink-0 place-items-center rounded-[13px] bg-gradient-to-br from-[#f6ddba] to-[#efc7a1] text-clay shadow-[0_8px_16px_-12px_rgba(120,80,40,0.65)]">
          <Flame size={17} stroke-width={1.8} />
        </span>
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <p class="text-[13px] font-semibold leading-snug">
              「{event().title}」
              <span class="font-normal text-muted">
                {' '}
                近 7 天新增 <b class="font-semibold text-clay">5</b> 位打卡
              </span>
            </p>
            <span class="mt-0.5 shrink-0 rounded-full bg-[#fbf0e4] px-2 py-1 text-[9px] font-medium text-clay/90">
              共 {going()} 人同去
            </span>
          </div>
          <div class="mt-2.5 flex items-center gap-2">
            <AvatarStack userIds={avatars()} size={23} max={5} />
            <p class="min-w-0 truncate text-[10.5px] text-muted">
              <span class="text-ink/70">01-01 · 郑州 · 知言、凯文</span> 等刚打卡
            </p>
          </div>
        </div>
      </div>

      <div class="mt-3 flex items-center justify-between rounded-2xl bg-[#fbf1e6] px-3 py-2">
        <span class="flex items-center gap-1 text-[10.5px] text-muted">
          <MapPin size={10} stroke-width={1.8} />
          {event().venue}
        </span>
        <span class="flex items-center gap-0.5 text-[10.5px] font-semibold text-clay">
          {checked() ? '已打卡 · 去打卡墙' : '去兽聚打卡墙'}
          <ChevronRight size={12} stroke-width={2} />
        </span>
      </div>

      <Show when={checked()}>
        <span class="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-[#7c9a72] shadow-[0_0_0_4px_rgba(124,154,114,0.15)]" />
      </Show>
    </A>
  )
}
