import { For, Show, createUniqueId } from 'solid-js'
import type { AvatarVariant, FurryUser } from '../lib/data'
import { userById } from '../lib/data'

const palettes: Record<
  AvatarVariant,
  { bg1: string; bg2: string; fur: string; shade: string; inner: string; eye: string }
> = {
  wolf: {
    bg1: '#ece4d8',
    bg2: '#d8c9b7',
    fur: '#f8f3eb',
    shade: '#b9b1a6',
    inner: '#e8aca3',
    eye: '#5f83ab',
  },
  husky: {
    bg1: '#dfe8f0',
    bg2: '#c2d2e1',
    fur: '#f6f7f8',
    shade: '#41464c',
    inner: '#e8aca3',
    eye: '#7ba3c7',
  },
  fox: {
    bg1: '#f9e6d4',
    bg2: '#f1cbab',
    fur: '#e98c4f',
    shade: '#f8e6d3',
    inner: '#f4b3a6',
    eye: '#6e8b74',
  },
  cat: {
    bg1: '#f7ecdc',
    bg2: '#edd7bb',
    fur: '#e9c69d',
    shade: '#b98a5c',
    inner: '#f1b3ac',
    eye: '#6e8b74',
  },
  deer: {
    bg1: '#ece3d2',
    bg2: '#dac8ac',
    fur: '#c99a6b',
    shade: '#f5e8d6',
    inner: '#e9b2a5',
    eye: '#5f83ab',
  },
  bunny: {
    bg1: '#f5ebec',
    bg2: '#e6d7db',
    fur: '#f7f1f2',
    shade: '#d9c5cb',
    inner: '#efb6be',
    eye: '#8b7ab8',
  },
  dragon: {
    bg1: '#e1f0eb',
    bg2: '#c5dfd8',
    fur: '#8fc4b6',
    shade: '#f2e4c8',
    inner: '#e3b7a8',
    eye: '#c99243',
  },
  blackcat: {
    bg1: '#e4dfda',
    bg2: '#cbc2ba',
    fur: '#4b4541',
    shade: '#6b625c',
    inner: '#b98c86',
    eye: '#d59a4a',
  },
}

export function Avatar(props: { user: FurryUser; size?: number; class?: string }) {
  const uid = createUniqueId().replace(/[^a-zA-Z0-9_-]/g, '')
  const palette = () => palettes[props.user.avatar]
  const size = () => props.size ?? 40

  return (
    <svg
      width={size()}
      height={size()}
      viewBox="0 0 64 64"
      class={props.class}
      role="img"
      aria-label={`${props.user.name}的头像`}
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color={palette().bg1} />
          <stop offset="1" stop-color={palette().bg2} />
        </linearGradient>
        <clipPath id={`clip-${uid}`}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clip-path={`url(#clip-${uid})`}>
        <rect width="64" height="64" fill={`url(#bg-${uid})`} />
        <circle cx="14" cy="14" r="10" fill="#fff" opacity="0.18" />
        <circle cx="54" cy="50" r="14" fill="#fff" opacity="0.12" />

        {/* ears / horns */}
        <Show when={props.user.avatar === 'bunny'}>
          <ellipse cx="23" cy="16" rx="5.5" ry="14" fill={palette().fur} transform="rotate(-10 23 16)" />
          <ellipse cx="41" cy="16" rx="5.5" ry="14" fill={palette().fur} transform="rotate(10 41 16)" />
          <ellipse cx="23" cy="16" rx="2.6" ry="9" fill={palette().inner} transform="rotate(-10 23 16)" />
          <ellipse cx="41" cy="16" rx="2.6" ry="9" fill={palette().inner} transform="rotate(10 41 16)" />
        </Show>

        <Show when={props.user.avatar === 'deer'}>
          <path d="M22 18 L18 8 M18 12 L12 9 M42 18 L46 8 M46 12 L52 9" stroke="#9c7a53" stroke-width="2.4" stroke-linecap="round" fill="none" />
          <ellipse cx="17" cy="23" rx="7" ry="4.4" fill={palette().fur} transform="rotate(-32 17 23)" />
          <ellipse cx="47" cy="23" rx="7" ry="4.4" fill={palette().fur} transform="rotate(32 47 23)" />
          <ellipse cx="17" cy="23" rx="3.6" ry="2" fill={palette().inner} transform="rotate(-32 17 23)" />
          <ellipse cx="47" cy="23" rx="3.6" ry="2" fill={palette().inner} transform="rotate(32 47 23)" />
        </Show>

        <Show when={props.user.avatar === 'dragon'}>
          <path d="M20 20 C14 16 12 9 15 6 C18 9 20 12 23 15" fill={palette().shade} />
          <path d="M44 20 C50 16 52 9 49 6 C46 9 44 12 41 15" fill={palette().shade} />
          <path d="M18 24 L10 21 L16 30 Z" fill={palette().fur} />
          <path d="M46 24 L54 21 L48 30 Z" fill={palette().fur} />
        </Show>

        <Show when={['wolf', 'husky', 'fox', 'cat', 'blackcat'].includes(props.user.avatar)}>
          <path d="M17 24 L20 6 L30 19 Z" fill={palette().fur} />
          <path d="M47 24 L44 6 L34 19 Z" fill={palette().fur} />
          <path d="M20 20 L21.5 11 L27 19 Z" fill={palette().inner} />
          <path d="M44 20 L42.5 11 L37 19 Z" fill={palette().inner} />
        </Show>

        {/* head */}
        <ellipse cx="32" cy="35" rx="18.5" ry="16.5" fill={palette().fur} />
        <path d="M23 20 L19 27 L24 26 Z" fill={palette().fur} />
        <path d="M41 20 L45 27 L40 26 Z" fill={palette().fur} />

        {/* markings */}
        <Show when={props.user.avatar === 'wolf'}>
          <path d="M17 27 Q20 23 24 27 L24 42 Q20 45 17 40 Z" fill={palette().shade} opacity="0.75" />
          <path d="M47 27 Q44 23 40 27 L40 42 Q44 45 47 40 Z" fill={palette().shade} opacity="0.75" />
          <path d="M28 20 L32 14 L36 20 Z" fill={palette().shade} opacity="0.55" />
        </Show>
        <Show when={props.user.avatar === 'husky'}>
          <path d="M14 30 Q20 17 32 18 Q44 17 50 30 Q42 26 36 31 Q32 26 28 31 Q22 26 14 30 Z" fill={palette().shade} />
          <path d="M23 38 Q28 44 32 40 Q36 44 41 38" fill="none" stroke={palette().shade} stroke-width="1.4" opacity="0.35" />
        </Show>
        <Show when={props.user.avatar === 'fox'}>
          <path d="M18 30 Q22 23 27 28 L25 37 Q21 38 18 35 Z" fill={palette().shade} />
          <path d="M46 30 Q42 23 37 28 L39 37 Q43 38 46 35 Z" fill={palette().shade} />
          <path d="M28 45 Q32 50 36 45 Q34 41 32 41 Q30 41 28 45 Z" fill={palette().shade} />
        </Show>
        <Show when={props.user.avatar === 'cat'}>
          <path d="M29 20 L30 25 M32 19 L32 24 M35 20 L34 25" stroke={palette().shade} stroke-width="1.6" stroke-linecap="round" opacity="0.8" />
          <path d="M18 32 L22 31 M46 32 L42 31" stroke={palette().shade} stroke-width="1.5" stroke-linecap="round" opacity="0.55" />
        </Show>
        <Show when={props.user.avatar === 'deer'}>
          <path d="M32 20 Q29 27 32 32 Q35 27 32 20 Z" fill={palette().shade} />
          <ellipse cx="32" cy="41" rx="9.5" ry="7" fill={palette().shade} />
        </Show>
        <Show when={props.user.avatar === 'bunny'}>
          <ellipse cx="32" cy="41" rx="9" ry="6.5" fill="#fff" opacity="0.55" />
          <circle cx="20" cy="38" r="3.4" fill={palette().inner} opacity="0.35" />
          <circle cx="44" cy="38" r="3.4" fill={palette().inner} opacity="0.35" />
        </Show>
        <Show when={props.user.avatar === 'dragon'}>
          <path d="M26 25 L32 28 L38 25 L32 31 Z" fill={palette().shade} opacity="0.75" />
          <circle cx="19" cy="35" r="1.2" fill={palette().shade} opacity="0.7" />
          <circle cx="45" cy="35" r="1.2" fill={palette().shade} opacity="0.7" />
        </Show>
        <Show when={props.user.avatar === 'blackcat'}>
          <ellipse cx="32" cy="42" rx="9" ry="6.5" fill={palette().shade} opacity="0.8" />
          <path d="M22 25 L26 24 M42 25 L38 24" stroke={palette().shade} stroke-width="1.4" stroke-linecap="round" />
        </Show>

        {/* eyes */}
        <ellipse cx="25" cy="34" rx="2.8" ry="3.3" fill={palette().eye} />
        <ellipse cx="39" cy="34" rx="2.8" ry="3.3" fill={palette().eye} />
        <ellipse cx="25" cy="34" rx="1.2" ry="2.1" fill="#2a211c" />
        <ellipse cx="39" cy="34" rx="1.2" ry="2.1" fill="#2a211c" />
        <circle cx="26" cy="32.6" r="0.9" fill="#fff" />
        <circle cx="40" cy="32.6" r="0.9" fill="#fff" />

        {/* muzzle */}
        <ellipse cx="32" cy="42" rx="8.4" ry="6.2" fill="#fff" opacity={props.user.avatar === 'blackcat' ? '0.85' : '0.6'} />
        <path d="M29.4 39.8 Q32 41.4 34.6 39.8 Q32 43.6 29.4 39.8 Z" fill="#3c2f29" />
        <path d="M32 42 Q32 44 29.8 44.6 M32 42 Q32 44 34.2 44.6" stroke="#3c2f29" stroke-width="1.2" stroke-linecap="round" fill="none" />

        {/* blush */}
        <ellipse cx="20.5" cy="40.5" rx="3.1" ry="2" fill={palette().inner} opacity="0.45" />
        <ellipse cx="43.5" cy="40.5" rx="3.1" ry="2" fill={palette().inner} opacity="0.45" />
      </g>
    </svg>
  )
}

export function AvatarStack(props: {
  userIds: string[]
  size?: number
  max?: number
  class?: string
  ringClass?: string
}) {
  const size = () => props.size ?? 26
  const max = () => props.max ?? 4
  const shown = () => props.userIds.slice(0, max())
  const overflow = () => Math.max(0, props.userIds.length - max())

  return (
    <div class={`flex items-center ${props.class ?? ''}`}>
      <For each={shown()}>
        {(id, index) => (
          <div
            class={`shrink-0 overflow-hidden rounded-full ring-2 ${props.ringClass ?? 'ring-white/90'}`}
            style={{
              'margin-left': index() === 0 ? '0' : `${-size() * 0.32}px`,
              'z-index': shown().length - index(),
            }}
          >
            <Avatar user={userById(id)} size={size()} />
          </div>
        )}
      </For>
      <Show when={overflow() > 0}>
        <div
          class="grid shrink-0 place-items-center rounded-full bg-[#efe5d8] font-semibold text-muted ring-2 ring-white/90"
          style={{
            width: `${size()}px`,
            height: `${size()}px`,
            'margin-left': `${-size() * 0.32}px`,
            'font-size': `${Math.max(9, size() * 0.32)}px`,
          }}
        >
          +{overflow()}
        </div>
      </Show>
    </div>
  )
}
