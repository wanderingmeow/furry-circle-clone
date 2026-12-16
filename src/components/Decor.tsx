import { PawPrint } from 'lucide-solid'
import { Show } from 'solid-js'
import { A } from '@solidjs/router'

export function PawMark(props: { size?: number; class?: string }) {
  return (
    <PawPrint
      size={props.size ?? 18}
      stroke-width={1.9}
      class={props.class}
      aria-hidden="true"
    />
  )
}

export function Garland() {
  const dots = [
    { x: 16, color: '#e7c47f' },
    { x: 44, color: '#c9a3b8' },
    { x: 72, color: '#8fb6c9' },
    { x: 100, color: '#e3a988' },
    { x: 128, color: '#b7c4a2' },
    { x: 156, color: '#d9b7d4' },
    { x: 184, color: '#e7c47f' },
    { x: 212, color: '#9fb8d4' },
    { x: 240, color: '#e3a988' },
  ]
  return (
    <div class="pointer-events-none relative h-10 w-full" aria-hidden="true">
      <svg viewBox="0 0 256 44" preserveAspectRatio="none" class="absolute inset-x-0 top-0 h-9 w-full">
        <path
          d="M0 10 Q64 38 128 16 Q192 -6 256 14"
          fill="none"
          stroke="#d9b7a4"
          stroke-width="1.1"
          stroke-dasharray="3 4"
          opacity="0.75"
        />
        {dots.map((dot) => (
          <g>
            <circle cx={dot.x} cy={dot.x < 70 ? 19 : dot.x > 190 ? 18 : 14} r="4.6" fill={dot.color} opacity="0.28" />
            <circle cx={dot.x} cy={dot.x < 70 ? 19 : dot.x > 190 ? 18 : 14} r="2.6" fill={dot.color} />
          </g>
        ))}
      </svg>
      <div class="absolute left-1/2 top-1 -translate-x-1/2">
        <div class="flex items-center gap-1.5 rounded-full border border-white/90 bg-shell/95 px-3.5 py-1.5 shadow-[0_8px_20px_-12px_rgba(74,45,30,0.45)] backdrop-blur">
          <RibbonBow size={20} />
          <span class="text-[10px] font-semibold tracking-[0.16em] text-clay">WINTER</span>
        </div>
      </div>
    </div>
  )
}

export function RibbonBow(props: { size?: number; class?: string }) {
  return (
    <svg
      width={props.size ?? 22}
      height={props.size ?? 22}
      viewBox="0 0 32 32"
      class={props.class}
      aria-hidden="true"
    >
      <path
        d="M14.8 12.4C11.6 6.9 7.6 5.2 5.4 7.4c-2.2 2.2-.6 6.4 4.6 9.1-4.4 1-6.4 3.6-5 5.8 1.5 2.4 5.8 1.4 8.9-2.1"
        fill="#d97a55"
      />
      <path
        d="M17.2 12.4c3.2-5.5 7.2-7.2 9.4-5 2.2 2.2.6 6.4-4.6 9.1 4.4 1 6.4 3.6 5 5.8-1.5 2.4-5.8 1.4-8.9-2.1"
        fill="#e08a66"
      />
      <path d="M12 22.5 9.2 29l5.4-2.2L16 32l2-5.2 5.2 2-2.8-6.5" fill="#c96a47" opacity="0.9" />
      <rect x="13.2" y="10.8" width="5.6" height="8.4" rx="2.4" fill="#b8583a" />
      <circle cx="16" cy="15" r="1.4" fill="#f7d9c8" opacity="0.8" />
    </svg>
  )
}

export function DotDivider(props: { class?: string }) {
  return (
    <div class={`flex items-center gap-2 ${props.class ?? ''}`} aria-hidden="true">
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-line to-transparent" />
      <span class="h-1 w-1 rounded-full bg-sand" />
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-line to-transparent" />
    </div>
  )
}

export function LiveDot(props: { class?: string; tone?: 'green' | 'clay' }) {
  const color = () => (props.tone === 'clay' ? 'bg-clay' : 'bg-[#7c9a72]')
  return (
    <span class={`relative flex h-1.5 w-1.5 ${props.class ?? ''}`} aria-hidden="true">
      <span class={`absolute inline-flex h-full w-full animate-ping rounded-full ${color()} opacity-60`} />
      <span class={`relative inline-flex h-1.5 w-1.5 rounded-full ${color()}`} />
    </span>
  )
}

export function SectionHeading(props: {
  title: string
  icon?: 'spark' | 'diamond' | 'flame'
  hint?: string
  action?: { label: string; href: string }
  class?: string
}) {
  return (
    <div class={`flex items-end justify-between gap-3 px-4 ${props.class ?? ''}`}>
      <div class="flex items-center gap-2">
        <Show when={props.icon}>
          <span
            class="grid h-6 w-6 place-items-center rounded-full"
            classList={{
              'bg-[#f6e5d5] text-clay': props.icon === 'diamond',
              'bg-[#fbf0df] text-amber': props.icon === 'spark',
              'bg-[#fbe9e0] text-clay': props.icon === 'flame',
            }}
          >
            <Show when={props.icon === 'diamond'}>
              <span class="block h-2 w-2 rotate-45 rounded-[2px] bg-clay" />
            </Show>
            <Show when={props.icon === 'spark'}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6 4.6 4.6Z" />
              </svg>
            </Show>
            <Show when={props.icon === 'flame'}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M6 .8c1.6 2.2.5 3.3 1.7 4.4.5.4 1 .9 1 1.9A3.7 3.7 0 0 1 6 11a3.7 3.7 0 0 1-3.7-3.8c0-1.3.7-2.2 1.4-2.9C5 3.2 5.8 2 6 .8Z" />
              </svg>
            </Show>
          </span>
        </Show>
        <h2 class="text-[16px] font-semibold tracking-[-0.01em]">{props.title}</h2>
      </div>
      <Show when={props.hint || props.action}>
        <div class="flex items-center gap-1.5 pb-0.5 text-[10.5px] text-muted">
          <Show when={props.hint}>{props.hint}</Show>
          <Show when={props.action}>
            {(action) => (
              <A href={action().href} class="font-medium text-clay transition hover:text-clay-deep">
                {action().label}
              </A>
            )}
          </Show>
        </div>
      </Show>
    </div>
  )
}
