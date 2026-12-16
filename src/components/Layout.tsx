import { useLocation } from '@solidjs/router'
import { Show, createEffect, on, type ParentProps } from 'solid-js'
import { TopBar } from './TopBar'
import { BottomDock } from './BottomDock'
import { PromoCard } from './PromoCard'
import { ToastHost } from './Toast'
import { Lightbox } from './Lightbox'
import { SearchOverlay } from './SearchOverlay'
import { MenuSheet } from './MenuSheet'
import { useApp } from '../lib/store'

export default function Layout(props: ParentProps) {
  const location = useLocation()
  const app = useApp()
  const isHome = () => location.pathname === '/'

  createEffect(
    on(
      () => location.pathname,
      () => {
        window.scrollTo({ top: 0, behavior: 'auto' })
      },
    ),
  )

  return (
    <div class="relative mx-auto min-h-svh w-full max-w-[480px] bg-cream/30 lg:my-6 lg:min-h-[calc(100svh-3rem)] lg:rounded-[40px] lg:border lg:border-white/70 lg:bg-cream/50 lg:shadow-[0_40px_100px_-40px_rgba(74,45,30,0.35)]">
      <div class="pointer-events-none fixed inset-0 hidden lg:block" aria-hidden="true">
        <div class="absolute left-[4%] top-[16%] h-72 w-72 animate-float rounded-full bg-[#e7c3a6]/25 blur-3xl" />
        <div class="absolute bottom-[10%] right-[5%] h-80 w-80 rounded-full bg-[#c9d6c6]/25 blur-3xl" />
        <div class="absolute left-[5.5%] top-1/2 origin-left -translate-y-1/2 rotate-180 text-[9px] font-medium tracking-[0.5em] text-ink/20 [writing-mode:vertical-rl]">
          FURRY CIRCLE — LATEST UPDATES
        </div>
        <div class="absolute right-[5.5%] top-1/2 -translate-y-1/2 text-[9px] font-medium tracking-[0.5em] text-ink/20 [writing-mode:vertical-rl]">
          2026 · WINTER
        </div>
      </div>

      <TopBar />

      <main
        class="relative"
        classList={{
          'pb-[calc(9.5rem+env(safe-area-inset-bottom))]': isHome() && !app.promoDismissed(),
          'pb-[calc(6.2rem+env(safe-area-inset-bottom))]': !isHome() || app.promoDismissed(),
        }}
      >
        {props.children}
      </main>

      <Show when={isHome() && !app.promoDismissed()}>
        <PromoCard />
      </Show>
      <div
        class="pointer-events-none fixed bottom-0 left-1/2 z-30 h-[190px] w-full max-w-[480px] -translate-x-1/2 bg-gradient-to-t from-cream via-cream/85 to-transparent lg:h-[210px]"
        aria-hidden="true"
      />
      <BottomDock />
      <ToastHost raised={isHome() && !app.promoDismissed()} />
      <Lightbox />
      <SearchOverlay />
      <MenuSheet />
    </div>
  )
}
