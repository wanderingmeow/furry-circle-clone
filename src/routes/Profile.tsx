import { A, useParams } from '@solidjs/router'
import {
  Bookmark,
  CalendarDays,
  Check,
  ChevronRight,
  MapPin,
  Settings2,
  Share2,
  Sparkles,
  UserPlus,
} from 'lucide-solid'
import { For, Show, createMemo, createSignal } from 'solid-js'
import { events, posts, userById, type AvatarVariant } from '../lib/data'
import { useApp } from '../lib/store'
import { Avatar } from '../components/Avatar'
import { PostCard } from '../components/PostCard'
import { PawMark } from '../components/Decor'

const covers: Record<AvatarVariant, string> = {
  wolf: 'from-[#d8cabb] via-[#c4b09b] to-[#9d816d]',
  husky: 'from-[#c8d5e2] via-[#a9bdce] to-[#7c94a9]',
  fox: 'from-[#f2c8a6] via-[#e2a87e] to-[#bd7c55]',
  cat: 'from-[#efdabd] via-[#ddbf99] to-[#bc966c]',
  deer: 'from-[#dccbb2] via-[#c8ad8c] to-[#a38665]',
  bunny: 'from-[#ebdde0] via-[#d6c1c6] to-[#b29aa0]',
  dragon: 'from-[#c7dfd7] via-[#a6c9be] to-[#7ca79a]',
  blackcat: 'from-[#cec7c0] via-[#a9a19a] to-[#7b736e]',
}

type TabKey = 'posts' | 'checkins' | 'saved'

export default function Profile() {
  const params = useParams()
  const app = useApp()
  const userId = () => params.id ?? 'xinghuo'
  const user = () => userById(userId())
  const isMe = () => user().id === 'xinghuo'
  const [tab, setTab] = createSignal<TabKey>(isMe() ? 'saved' : 'posts')

  const ownPosts = createMemo(() => posts.filter((post) => post.authorId === user().id))
  const savedPosts = createMemo(() => posts.filter((post) => app.isFavorite(post.id)))
  const checkedEvents = createMemo(() => {
    if (isMe()) return events.filter((event) => app.hasCheckedIn(event.id))
    return events.filter(
      (event) =>
        event.attendees.includes(user().id) ||
        event.checkins.some((checkin) => checkin.userId === user().id),
    )
  })
  const followingCount = createMemo(() =>
    isMe() ? app.followed().length : 24 + (user().since.charCodeAt(0) % 60),
  )

  const tabs = createMemo(() => {
    if (isMe()) {
      return [
        { key: 'saved' as const, label: '收藏', count: savedPosts().length },
        { key: 'checkins' as const, label: '打卡', count: checkedEvents().length },
        { key: 'posts' as const, label: '动态', count: ownPosts().length },
      ]
    }
    return [
      { key: 'posts' as const, label: '动态', count: ownPosts().length },
      { key: 'checkins' as const, label: '打卡', count: checkedEvents().length },
    ]
  })

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      app.showToast('名片链接已复制', user().name)
    } catch {
      app.showToast('分享名片', user().name)
    }
  }

  const hello = () => {
    if (!app.isFollowed(user().id)) app.toggleFollow(user().id, user().name)
    else app.showToast('已经打过招呼啦', user().name)
  }

  return (
    <div class="animate-fade">
      <section class="relative px-4 pt-4">
        <div
          class={`grain relative h-[176px] overflow-hidden rounded-[28px] bg-gradient-to-br ${covers[user().avatar]} shadow-soft`}
        >
          <span class="absolute -right-4 -top-10 select-none text-[150px] font-semibold leading-none tracking-[-0.08em] text-white/15">
            FC
          </span>
          <span class="absolute -bottom-10 -left-8 h-36 w-36 rounded-full bg-white/15 blur-2xl" />
          <span class="absolute right-10 top-8 h-16 w-16 rounded-full border border-white/25" />
          <span class="absolute right-20 top-20 h-2.5 w-2.5 rounded-full bg-white/40" />
          <button
            type="button"
            onClick={share}
            aria-label="复制名片链接"
            class="press absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
          >
            <Share2 size={13} stroke-width={1.9} />
          </button>
          <span class="absolute bottom-3 left-4 text-[8px] font-semibold tracking-[0.24em] text-white/65">
            FURRY CIRCLE · MEMBER CARD
          </span>
        </div>

        <div class="relative -mt-11 flex items-end justify-between px-2">
          <div class="rounded-full border-[3px] border-cream bg-cream p-0.5 shadow-[0_16px_30px_-20px_rgba(60,40,26,0.7)]">
            <Avatar user={user()} size={78} />
          </div>
          <div class="mb-1 flex items-center gap-1.5">
            <button
              type="button"
              onClick={share}
              aria-label="分享名片"
              class="press grid h-9 w-9 place-items-center rounded-full border border-white/85 bg-white/70 text-muted shadow-[0_6px_16px_-12px_rgba(74,45,30,0.55)] transition hover:text-ink"
            >
              <Share2 size={14} stroke-width={1.9} />
            </button>
            <Show
              when={!isMe()}
              fallback={
                <button
                  type="button"
                  onClick={() => app.showToast('名片编辑', '在正式版本中可以修改昵称与标签')}
                  class="press inline-flex items-center gap-1 rounded-full border border-white/85 bg-white/70 px-3.5 py-2 text-[10px] font-medium text-ink shadow-[0_6px_16px_-12px_rgba(74,45,30,0.55)]"
                >
                  <Settings2 size={11} stroke-width={1.9} />
                  编辑名片
                </button>
              }
            >
              <button
                type="button"
                onClick={hello}
                class="press inline-flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-[10px] font-medium text-[#fdf8f1]"
                aria-pressed={app.isFollowed(user().id)}
              >
                <Show
                  when={app.isFollowed(user().id)}
                  fallback={<UserPlus size={11} stroke-width={1.9} />}
                >
                  <Check size={11} stroke-width={2.4} />
                </Show>
                {app.isFollowed(user().id) ? '已关注' : '打招呼'}
              </button>
            </Show>
          </div>
        </div>

        <div class="mt-2.5 px-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <h1 class="text-[24px] font-semibold leading-none tracking-[-0.03em]">{user().name}</h1>
            <span class="rounded-full bg-[#f5e9db] px-2 py-0.5 text-[8.5px] font-medium text-clay">
              {user().species}
            </span>
            <Show when={isMe()}>
              <span class="rounded-full bg-[#eaf0e6] px-2 py-0.5 text-[8.5px] font-medium text-[#55735c]">
                我
              </span>
            </Show>
          </div>
          <p class="mt-2 max-w-[330px] text-[10.5px] leading-relaxed text-muted">{user().bio}</p>
          <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] text-muted">
            <span class="flex items-center gap-1">
              <MapPin size={9.5} />
              {user().location}
            </span>
            <span class="flex items-center gap-1">
              <CalendarDays size={9.5} />
              加入于 {user().since}
            </span>
            <span class="flex items-center gap-1">
              <Sparkles size={9.5} />
              {followingCount()} 位关注
            </span>
          </div>
          <div class="mt-2.5 flex flex-wrap gap-1.5">
            <For each={user().tags}>
              {(tag) => (
                <span class="rounded-full border border-white/80 bg-white/60 px-2.5 py-1 text-[8.5px] text-muted">
                  #{tag}
                </span>
              )}
            </For>
          </div>
        </div>

        <div class="mt-4 grid grid-cols-3 divide-x divide-line/70 rounded-[22px] border border-white/80 bg-white/60 py-3 shadow-card backdrop-blur">
          <div class="text-center">
            <p class="text-[15px] font-semibold leading-none">{ownPosts().length}</p>
            <p class="mt-1 text-[8.5px] tracking-[0.08em] text-muted">动态</p>
          </div>
          <div class="text-center">
            <p class="text-[15px] font-semibold leading-none">{checkedEvents().length}</p>
            <p class="mt-1 text-[8.5px] tracking-[0.08em] text-muted">打卡</p>
          </div>
          <div class="text-center">
            <p class="text-[15px] font-semibold leading-none">
              {isMe() ? savedPosts().length : app.followed().length}
            </p>
            <p class="mt-1 text-[8.5px] tracking-[0.08em] text-muted">{isMe() ? '收藏' : '关注中'}</p>
          </div>
        </div>
      </section>

      <div class="sticky top-[58px] z-30 mt-4 border-y border-white/50 bg-cream/90 py-2.5 backdrop-blur-xl">
        <div class="flex gap-2 px-4" role="tablist" aria-label="名片内容">
          <For each={tabs()}>
            {(item) => {
              const active = () => tab() === item.key
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={active()}
                  onClick={() => setTab(item.key)}
                  class="press flex-1 rounded-full border py-2 text-[10.5px] font-medium transition"
                  classList={{
                    'border-ink bg-ink text-[#fdf8f1]': active(),
                    'border-white/80 bg-white/65 text-muted hover:bg-white hover:text-ink': !active(),
                  }}
                >
                  {item.label}
                  <span class="ml-1 text-[8.5px] opacity-70">{item.count}</span>
                </button>
              )
            }}
          </For>
        </div>
      </div>

      <section class="mt-4 px-4">
        <Show when={tab() === 'posts'}>
          <div class="space-y-3">
            <For each={ownPosts()}>
              {(post, index) => <PostCard post={post} index={index()} />}
            </For>
            <Show when={ownPosts().length === 0}>
              <div class="flex flex-col items-center rounded-[26px] border border-white/80 bg-white/65 px-6 py-10 text-center shadow-card">
                <span class="grid h-11 w-11 place-items-center rounded-full bg-[#f6ecdf] text-clay">
                  <Sparkles size={17} stroke-width={1.7} />
                </span>
                <p class="mt-3 text-[12px] font-semibold">还没有发布过主动动态</p>
                <p class="mt-1 max-w-[240px] text-[10px] leading-relaxed text-muted">
                  这里只展示名片更新与打卡动态。去逛一圈兽聚，打卡会自动出现在这里。
                </p>
                <A
                  href="/events"
                  class="press mt-3.5 rounded-full bg-ink px-4 py-2 text-[10px] font-medium text-[#fdf8f1]"
                >
                  去逛兽聚
                </A>
              </div>
            </Show>
          </div>
        </Show>

        <Show when={tab() === 'checkins'}>
          <div class="space-y-2">
            <For each={checkedEvents()}>
              {(event) => (
                <A
                  href={`/event/${event.id}`}
                  class="press flex items-center gap-3 rounded-[22px] border border-white/80 bg-white/70 p-3 shadow-[0_10px_26px_-26px_rgba(60,40,26,0.7)] backdrop-blur transition hover:bg-white/90"
                >
                  <span class="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[15px] bg-[#f5e9db] text-clay">
                    <span class="text-[7.5px] tracking-[0.08em] opacity-80">{event.month}</span>
                    <span class="text-[12px] font-semibold leading-tight">{event.days}</span>
                  </span>
                  <span class="min-w-0 flex-1">
                    <span class="block truncate text-[11.5px] font-medium">{event.title}</span>
                    <span class="mt-1 block text-[9px] text-muted">
                      {event.city} · {event.venue}
                    </span>
                  </span>
                  <span class="flex shrink-0 items-center gap-0.5 text-[8.5px] font-medium text-clay">
                    {isMe() && app.hasCheckedIn(event.id) ? '已打卡' : '去打卡'}
                    <ChevronRight size={11} />
                  </span>
                </A>
              )}
            </For>
            <Show when={checkedEvents().length === 0}>
              <div class="flex flex-col items-center rounded-[26px] border border-white/80 bg-white/65 px-6 py-10 text-center shadow-card">
                <span class="grid h-11 w-11 place-items-center rounded-full bg-[#f6ecdf] text-clay">
                  <CalendarDays size={17} stroke-width={1.7} />
                </span>
                <p class="mt-3 text-[12px] font-semibold">还没有打卡记录</p>
                <p class="mt-1 max-w-[230px] text-[10px] leading-relaxed text-muted">
                  去一场兽聚，把名片挂上打卡墙。下一次打开这里就会亮起来。
                </p>
                <A
                  href="/events"
                  class="press mt-3.5 rounded-full bg-ink px-4 py-2 text-[10px] font-medium text-[#fdf8f1]"
                >
                  选一场兽聚
                </A>
              </div>
            </Show>
          </div>
        </Show>

        <Show when={tab() === 'saved'}>
          <div class="space-y-3">
            <For each={savedPosts()}>
              {(post, index) => <PostCard post={post} index={index()} />}
            </For>
            <Show when={savedPosts().length === 0}>
              <div class="flex flex-col items-center rounded-[26px] border border-white/80 bg-white/65 px-6 py-10 text-center shadow-card">
                <span class="grid h-11 w-11 place-items-center rounded-full bg-[#f6ecdf] text-clay">
                  <Bookmark size={17} stroke-width={1.7} />
                </span>
                <p class="mt-3 text-[12px] font-semibold">收藏夹还是空的</p>
                <p class="mt-1 max-w-[230px] text-[10px] leading-relaxed text-muted">
                  在动态右上角点一下收藏，喜欢的设图与打卡就会留在这里。
                </p>
                <A
                  href="/"
                  class="press mt-3.5 rounded-full bg-ink px-4 py-2 text-[10px] font-medium text-[#fdf8f1]"
                >
                  去动态看看
                </A>
              </div>
            </Show>
          </div>
        </Show>
      </section>

      <section class="mt-5 px-4">
        <div class="rounded-[24px] border border-white/80 bg-white/60 p-4 shadow-card backdrop-blur">
          <div class="flex items-center justify-between">
            <h2 class="text-[12px] font-semibold">名片信息</h2>
            <PawMark size={13} class="text-clay/50" />
          </div>
          <dl class="mt-3 space-y-2 text-[10px]">
            <div class="flex justify-between border-b border-dashed border-line pb-2">
              <dt class="text-muted">昵称</dt>
              <dd class="font-medium">{user().name}</dd>
            </div>
            <div class="flex justify-between border-b border-dashed border-line pb-2">
              <dt class="text-muted">物种 / 毛色</dt>
              <dd class="font-medium">
                {user().species} · {user().tone}
              </dd>
            </div>
            <div class="flex justify-between border-b border-dashed border-line pb-2">
              <dt class="text-muted">常驻城市</dt>
              <dd class="font-medium">{user().location}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-muted">加入时间</dt>
              <dd class="font-medium">{user().since}</dd>
            </div>
          </dl>
        </div>
      </section>

      <footer class="mt-6 flex flex-col items-center gap-2 px-4 pb-2 text-center">
        <p class="text-[9.5px] text-muted">名片由本人维护 · 仅展示公开信息</p>
      </footer>
    </div>
  )
}
