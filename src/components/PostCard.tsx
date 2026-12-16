import { A } from '@solidjs/router'
import { Bookmark, ChevronRight, Images, MapPin, Palette, PartyPopper, Store } from 'lucide-solid'
import { For, Show } from 'solid-js'
import { eventById, userById, type Post } from '../lib/data'
import { useApp } from '../lib/store'
import { Avatar } from './Avatar'

function KindBadge(props: { kind: Post['kind'] }) {
  const label = () =>
    props.kind === 'checkin' ? '兽聚打卡' : props.kind === 'artwork' ? '作品上新' : '开单 · 摊位'

  return (
    <span class="inline-flex items-center gap-1 rounded-full border border-line/80 bg-white/70 px-2 py-1 text-[10px] font-medium text-muted">
      <Show when={props.kind === 'checkin'}>
        <PartyPopper size={10} stroke-width={1.8} />
      </Show>
      <Show when={props.kind === 'artwork'}>
        <Palette size={10} stroke-width={1.8} />
      </Show>
      <Show when={props.kind === 'booth'}>
        <Store size={10} stroke-width={1.8} />
      </Show>
      {label()}
    </span>
  )
}

export function PostCard(props: { post: Post; index?: number }) {
  const app = useApp()
  const author = () => userById(props.post.authorId)
  const event = () => eventById(props.post.eventId)
  const favorite = () => app.isFavorite(props.post.id)
  const parts = () =>
    props.post.highlight ? props.post.text.split(props.post.highlight) : [props.post.text]
  const remaining = () => Math.max(0, (props.post.artworkCount ?? 0) - props.post.images.length)
  const single = () => props.post.images.length === 1

  return (
    <article
      class="card group/post animate-rise overflow-hidden"
      style={{ 'animation-delay': `${Math.min(props.index ?? 0, 4) * 45}ms` }}
    >
      <div class="p-4">
        <header class="flex items-start gap-2.5">
          <A href={`/u/${author().id}`} class="press shrink-0 rounded-full" aria-label={`${author().name}的主页`}>
            <Avatar user={author()} size={42} />
          </A>
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <A
                href={`/u/${author().id}`}
                class="text-[13.5px] font-semibold tracking-[-0.01em] hover:text-clay"
              >
                {author().name}
              </A>
              <span class="text-[10px] text-muted">· {author().species}</span>
              <KindBadge kind={props.post.kind} />
            </div>
            <p class="mt-1 flex flex-wrap items-center gap-x-1.5 text-[10.5px] text-muted">
              <span>{props.post.time}</span>
              <span class="h-0.5 w-0.5 rounded-full bg-muted/60" />
              <span>{author().location}</span>
              <span class="h-0.5 w-0.5 rounded-full bg-muted/60" />
              <span>{author().tone}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => app.toggleFavorite(props.post.id, props.post.text)}
            aria-label={favorite() ? '取消收藏' : '收藏这条动态'}
            aria-pressed={favorite()}
            class="press -mr-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition hover:bg-[#f6eee4] hover:text-clay"
            classList={{ 'bg-[#fbeee3] text-clay': favorite() }}
          >
            <Bookmark
              size={15}
              stroke-width={1.8}
              fill={favorite() ? 'currentColor' : 'none'}
              class="transition-transform"
              classList={{ 'scale-110': favorite() }}
            />
          </button>
        </header>

        <div class="mt-3 flex items-start gap-1.5 text-[13.5px] leading-relaxed text-ink/90">
          <span class="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f7ece0] text-clay">
            <Show when={props.post.kind === 'checkin'}>
              <PartyPopper size={11} stroke-width={1.9} />
            </Show>
            <Show when={props.post.kind === 'artwork'}>
              <Palette size={11} stroke-width={1.9} />
            </Show>
            <Show when={props.post.kind === 'booth'}>
              <Store size={11} stroke-width={1.9} />
            </Show>
          </span>
          <p class="min-w-0">
            {parts()[0]}
            <Show when={props.post.highlight}>
              <A
                href={event() ? `/event/${event()!.id}` : `/u/${author().id}`}
                class="font-semibold text-clay underline decoration-clay/25 decoration-1 underline-offset-2 transition hover:decoration-clay"
              >
                {props.post.highlight}
              </A>
            </Show>
            {parts()[1]}
          </p>
        </div>

        <div class="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span class="inline-flex items-center gap-1 rounded-full bg-[#f4eee5] px-2.5 py-1 text-[10px] font-medium text-muted">
            <Images size={11} stroke-width={1.8} />
            <Show
              when={props.post.artworkCount}
              fallback={<span>配图 {props.post.images.length} 张</span>}
            >
              {(count) => (
                <>
                  <span>
                    上新了 <b class="font-semibold text-ink/80">{count()}</b> 张稿件 / 设图
                  </span>
                </>
              )}
            </Show>
          </span>
          <Show when={event()}>
            <span class="inline-flex items-center gap-1 rounded-full bg-white/70 px-2.5 py-1 text-[10px] text-muted ring-1 ring-line/70">
              <MapPin size={10} stroke-width={1.8} />
              {event()!.dateLabel} · {event()!.city}
            </span>
          </Show>
        </div>

        <div
          class="no-scrollbar -mx-1 mt-3 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-1"
          role="list"
          aria-label="动态配图"
        >
          <For each={props.post.images}>
            {(image, index) => (
              <button
                type="button"
                role="listitem"
                onClick={() => app.openLightbox(props.post.images, index())}
                aria-label={`查看图片：${image.alt}`}
                class="group/image relative shrink-0 snap-start overflow-hidden rounded-[20px] border border-white/80 bg-[#f2e9dd] text-left shadow-[0_10px_24px_-20px_rgba(60,40,26,0.6)]"
                classList={{
                  'w-full': single(),
                  'w-[70%]': !single(),
                }}
              >
                <div class="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    class="h-full w-full object-cover transition duration-500 ease-out group-hover/image:scale-[1.035]"
                  />
                </div>
                <span class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/45 to-transparent" />
                <span class="absolute bottom-2 left-2.5 right-10 truncate text-[10px] font-medium text-white/95">
                  {image.label}
                </span>
                <Show when={index() === props.post.images.length - 1 && remaining() > 0}>
                  <span class="absolute bottom-2 right-2 rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-semibold text-ink backdrop-blur">
                    +{remaining()}
                  </span>
                </Show>
              </button>
            )}
          </For>
        </div>

        <Show when={event()}>
          {(item) => (
            <A
              href={`/event/${item().id}`}
              class="press mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[#f0dfcd] bg-[#fbf3ea] px-3 py-2.5 transition hover:bg-[#f9ede0]"
            >
              <span class="flex min-w-0 items-center gap-2">
                <span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/80 text-clay">
                  <PartyPopper size={12} stroke-width={1.9} />
                </span>
                <span class="min-w-0 truncate text-[10.5px] font-medium text-ink/80">
                  {item().title}
                  <span class="font-normal text-muted"> · {item().dateLabel} · {item().city}</span>
                </span>
              </span>
              <span class="flex shrink-0 items-center text-[10.5px] font-semibold text-clay">
                去兽聚
                <ChevronRight size={12} stroke-width={2} />
              </span>
            </A>
          )}
        </Show>
      </div>

      <footer class="flex items-center justify-between gap-2 border-t border-line/70 bg-[#fdfbf7]/70 px-4 py-2.5">
        <span class="flex min-w-0 items-center gap-1.5 text-[10.5px] text-muted">
          <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c9a72] shadow-[0_0_0_3px_rgba(124,154,114,0.14)]" />
          <span class="truncate">{props.post.status}</span>
        </span>
        <div class="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => app.toggleFavorite(props.post.id, props.post.text)}
            class="press inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition hover:bg-white"
            classList={{ 'text-clay': favorite(), 'text-muted': !favorite() }}
            aria-pressed={favorite()}
          >
            <Bookmark
              size={12}
              stroke-width={1.8}
              fill={favorite() ? 'currentColor' : 'none'}
            />
            {favorite() ? '已收藏' : '收藏'}
          </button>
          <A
            href={event() ? `/event/${event()!.id}` : `/u/${author().id}`}
            class="press inline-flex items-center gap-0.5 rounded-full bg-[#f5e9db] px-3 py-1.5 text-[11px] font-semibold text-clay transition hover:bg-[#f0dfcd]"
          >
            {event() ? '去兽聚' : '看主页'}
            <ChevronRight size={12} stroke-width={2} />
          </A>
        </div>
      </footer>
    </article>
  )
}
