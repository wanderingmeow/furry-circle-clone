import { A } from '@solidjs/router'
import { ArrowRight, Check, MapPin, Sparkles, UserPlus } from 'lucide-solid'
import { For, Show, createMemo, createSignal } from 'solid-js'
import { friends, userById } from '../lib/data'
import { useApp } from '../lib/store'
import { Avatar, AvatarStack } from '../components/Avatar'
import { LiveDot } from '../components/Decor'

export default function Friends() {
  const app = useApp()
  const [filter, setFilter] = createSignal<'all' | 'local' | 'following'>('all')
  const options = [
    { key: 'all', label: '全部新朋友' },
    { key: 'local', label: '同城' },
    { key: 'following', label: '已关注' },
  ] as const

  const visible = createMemo(() => {
    if (filter() === 'local') {
      return friends.filter((friend) => userById(friend.userId).location === '上海')
    }
    if (filter() === 'following') {
      return friends.filter((friend) => app.isFollowed(friend.userId))
    }
    return friends
  })

  const followAll = () => {
    const pending = friends.filter((friend) => !app.isFollowed(friend.userId))
    if (pending.length === 0) {
      app.showToast('都已经关注过啦')
      return
    }
    pending.forEach((friend) => {
      const user = userById(friend.userId)
      app.toggleFollow(friend.userId, user.name)
    })
    app.showToast('已关注全部新朋友', `共 ${pending.length} 位`)
  }

  return (
    <div class="animate-fade">
      <section class="px-4 pt-5">
        <p class="flex items-center gap-2 text-[8.5px] font-semibold tracking-[0.24em] text-muted">
          <LiveDot tone="clay" />
          NEW FRIENDS
        </p>
        <div class="mt-2.5 flex items-start justify-between gap-3">
          <h1 class="text-[30px] font-semibold leading-[1.08] tracking-[-0.04em]">
            刚刚 1 小时，
            <br />
            迎来了 <span class="text-clay">8</span> 位新朋友
          </h1>
          <span class="mt-1 shrink-0 rounded-full bg-[#f7e8da] px-2 py-1 text-[8px] font-medium text-clay">
            刚刚更新
          </span>
        </div>
        <p class="mt-2.5 max-w-[260px] text-[10.5px] leading-relaxed text-muted">
          来自同城与兴趣的推荐。先看看名片，再决定要不要关注。
        </p>

        <div class="mt-4 flex items-center justify-between rounded-[22px] border border-white/80 bg-white/65 p-3 shadow-card backdrop-blur">
          <div class="flex items-center gap-2">
            <AvatarStack userIds={friends.map((friend) => friend.userId)} size={27} max={5} />
            <p class="text-[9.5px] text-muted">
              知言、桀默 <span class="text-muted/70">等 8 位</span>
            </p>
          </div>
          <button
            type="button"
            onClick={followAll}
            class="press inline-flex items-center gap-1 rounded-full bg-ink px-3 py-2 text-[9.5px] font-medium text-[#fdf8f1]"
          >
            <UserPlus size={11} stroke-width={1.9} />
            全部关注
          </button>
        </div>
      </section>

      <div class="sticky top-[58px] z-30 mt-4 border-y border-white/50 bg-cream/90 py-2.5 backdrop-blur-xl">
        <div class="no-scrollbar flex gap-2 overflow-x-auto px-4" role="tablist" aria-label="筛选新朋友">
          <For each={options}>
            {(option) => {
              const active = () => filter() === option.key
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={active()}
                  onClick={() => setFilter(option.key)}
                  class="press shrink-0 rounded-full border px-3.5 py-2 text-[10.5px] font-medium transition"
                  classList={{
                    'border-ink bg-ink text-[#fdf8f1]': active(),
                    'border-white/80 bg-white/65 text-muted hover:bg-white hover:text-ink': !active(),
                  }}
                >
                  {option.label}
                  <Show when={option.key === 'following' && app.followed().length > 0}>
                    <span class="ml-1 text-[8px] text-clay">{app.followed().length}</span>
                  </Show>
                </button>
              )
            }}
          </For>
          <span class="ml-auto flex shrink-0 items-center gap-1 pl-2 text-[9px] text-muted">
            <Sparkles size={10} />
            {visible().length} 位
          </span>
        </div>
      </div>

      <section class="mt-4 space-y-2.5 px-4" aria-label="新朋友列表">
        <For each={visible()}>
          {(friend, index) => {
            const user = () => userById(friend.userId)
            const followed = () => app.isFollowed(friend.userId)
            return (
              <article
                class="animate-rise flex items-start gap-3 rounded-[24px] border border-white/80 bg-white/70 p-3.5 shadow-card backdrop-blur transition duration-300 hover:bg-white/85"
                style={{ 'animation-delay': `${Math.min(index(), 5) * 40}ms` }}
              >
                <A href={`/u/${user().id}`} class="press shrink-0 rounded-full">
                  <Avatar user={user()} size={48} />
                </A>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <A
                      href={`/u/${user().id}`}
                      class="truncate text-[12.5px] font-semibold hover:text-clay"
                    >
                      {user().name}
                    </A>
                    <span class="shrink-0 text-[9px] text-muted">· {user().species}</span>
                  </div>
                  <p class="mt-0.5 flex items-center gap-1 text-[8.5px] text-muted">
                    <MapPin size={9} />
                    {user().location}
                    <span class="h-0.5 w-0.5 rounded-full bg-muted/50" />
                    {friend.time}
                  </p>
                  <p class="mt-1.5 truncate text-[10px] text-ink/70">「{friend.note}」</p>
                  <div class="mt-2 flex flex-wrap gap-1">
                    <For each={user().tags.slice(0, 2)}>
                      {(tag) => (
                        <span class="rounded-full bg-[#f6eee4] px-2 py-0.5 text-[8px] text-muted">
                          {tag}
                        </span>
                      )}
                    </For>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => app.toggleFollow(user().id, user().name)}
                  class="press mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-[9.5px] font-medium transition"
                  classList={{
                    'border-transparent bg-ink text-[#fdf8f1]': !followed(),
                    'border-[#dfe9db] bg-[#eaf0e6] text-[#55735c]': followed(),
                  }}
                  aria-pressed={followed()}
                >
                  <Show when={followed()} fallback={<UserPlus size={10} stroke-width={1.9} />}>
                    <Check size={10} stroke-width={2.4} />
                  </Show>
                  {followed() ? '已关注' : '关注'}
                </button>
              </article>
            )
          }}
        </For>

        <Show when={visible().length === 0}>
          <div class="rounded-[26px] border border-white/80 bg-white/60 px-6 py-10 text-center">
            <p class="text-[12px] font-semibold">
              {filter() === 'following' ? '还没有关注的新朋友' : '同城暂时没有新朋友'}
            </p>
            <p class="mt-1 text-[10px] text-muted">换个筛选条件，或者稍后再来看看。</p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              class="press mt-3 rounded-full bg-ink px-4 py-2 text-[10px] font-medium text-[#fdf8f1]"
            >
              查看全部
            </button>
          </div>
        </Show>
      </section>

      <section class="mx-4 mt-4 overflow-hidden rounded-[24px] border border-white/80 bg-gradient-to-br from-[#fff9f1] to-[#f8e8d8] p-4 shadow-card">
        <div class="flex items-center justify-between gap-3">
          <div>
            <p class="text-[10px] font-semibold">也想被更多同好看到？</p>
            <p class="mt-1 text-[9px] leading-relaxed text-muted">
              完善名片与兴趣标签，下一次的新朋友推荐会更准确。
            </p>
          </div>
          <A
            href="/me"
            class="press flex shrink-0 items-center gap-0.5 rounded-full bg-white/80 px-3 py-2 text-[9.5px] font-medium text-clay"
          >
            编辑名片
            <ArrowRight size={10} />
          </A>
        </div>
      </section>

      <footer class="mt-6 flex flex-col items-center gap-2 px-4 pb-2 text-center">
        <p class="text-[9.5px] text-muted">新朋友每小时更新一次</p>
      </footer>
    </div>
  )
}
