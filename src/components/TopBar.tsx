import { A, useLocation, useNavigate } from '@solidjs/router'
import { MoreHorizontal, Search, ArrowLeft } from 'lucide-solid'
import { PawMark } from './Decor'
import { useApp } from '../lib/store'

function pageTitle(path: string): string {
  if (path === '/events') return '兽聚日历'
  if (path.startsWith('/event/')) return '兽聚详情'
  if (path.startsWith('/u/')) return '同好主页'
  if (path === '/friends') return '新朋友'
  if (path === '/calendar') return '星历'
  if (path === '/me') return '我的'
  return '页面未找到'
}

export function TopBar() {
  const location = useLocation()
  const navigate = useNavigate()
  const app = useApp()
  const isHome = () => location.pathname === '/'

  const goBack = () => {
    if (window.history.length > 1) navigate(-1)
    else navigate('/')
  }

  return (
    <header class="glass sticky top-0 z-40 border-b border-white/60 lg:rounded-t-[40px]">
      <div class="relative flex h-[58px] items-center justify-between px-4">
        {isHome() ? (
          <A href="/" class="flex items-center gap-2.5" aria-label="Furry Circle 首页">
            <span class="grid h-9 w-9 place-items-center rounded-[13px] bg-gradient-to-br from-clay to-clay-deep text-white shadow-[0_8px_18px_-8px_rgba(169,82,47,0.7)]">
              <PawMark size={18} />
            </span>
            <span class="leading-none">
              <span class="block text-[13px] font-semibold tracking-[0.01em]">Furry Circle</span>
              <span class="mt-1 block text-[8.5px] font-medium tracking-[0.26em] text-muted">
                兽圈动态
              </span>
            </span>
          </A>
        ) : (
          <>
            <button
              type="button"
              onClick={goBack}
              aria-label="返回"
              class="press grid h-9 w-9 place-items-center rounded-full border border-white/80 bg-white/70 text-ink shadow-[0_6px_16px_-12px_rgba(74,45,30,0.5)] hover:bg-white"
            >
              <ArrowLeft size={17} stroke-width={1.8} />
            </button>
            <h1 class="absolute left-1/2 -translate-x-1/2 text-[13.5px] font-semibold tracking-[0.02em]">
              {pageTitle(location.pathname)}
            </h1>
          </>
        )}

        <div class="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => app.setSearchOpen(true)}
            aria-label="搜索"
            class="press grid h-9 w-9 place-items-center rounded-full border border-white/80 bg-white/70 text-ink shadow-[0_6px_16px_-12px_rgba(74,45,30,0.5)] hover:bg-white"
          >
            <Search size={16} stroke-width={1.8} />
          </button>
          <button
            type="button"
            onClick={() => app.setMenuOpen(true)}
            aria-label="更多"
            class="press grid h-9 w-9 place-items-center rounded-full border border-white/80 bg-white/70 text-ink shadow-[0_6px_16px_-12px_rgba(74,45,30,0.5)] hover:bg-white"
          >
            <MoreHorizontal size={17} stroke-width={1.8} />
          </button>
        </div>
      </div>
    </header>
  )
}
