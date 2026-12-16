import { Portal } from 'solid-js/web'
import { ChevronLeft, ChevronRight, X } from 'lucide-solid'
import { For, Show, createEffect, onCleanup, onMount } from 'solid-js'
import { useApp } from '../lib/store'

export function Lightbox() {
  const app = useApp()
  let touchX = 0

  const current = () => app.lightbox()
  const index = () => current()?.index ?? 0
  const image = () => current()?.images[index()]
  const count = () => current()?.images.length ?? 0

  const step = (delta: number) => {
    const state = current()
    if (!state) return
    const next = (state.index + delta + state.images.length) % state.images.length
    app.setLightboxIndex(next)
  }

  const handleKey = (event: KeyboardEvent) => {
    if (!current()) return
    if (event.key === 'Escape') app.closeLightbox()
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
  }

  onMount(() => {
    window.addEventListener('keydown', handleKey)
    onCleanup(() => window.removeEventListener('keydown', handleKey))
  })

  createEffect(() => {
    if (current()) {
      const previous = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      onCleanup(() => {
        document.body.style.overflow = previous
      })
    }
  })

  return (
    <Portal>
      <Show when={current()}>
        {(state) => (
          <div
            class="animate-fade fixed inset-0 z-[80] flex flex-col bg-[#171310]/94 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label="图片预览"
            onClick={() => app.closeLightbox()}
            onTouchStart={(event) => {
              touchX = event.touches[0]?.clientX ?? 0
            }}
            onTouchEnd={(event) => {
              const endX = event.changedTouches[0]?.clientX ?? 0
              if (Math.abs(endX - touchX) > 48) step(endX < touchX ? 1 : -1)
            }}
          >
            <header class="flex items-center justify-between gap-3 px-4 pb-3 pt-[calc(1rem+env(safe-area-inset-top))] text-white/90">
              <div class="min-w-0">
                <p class="truncate text-[11.5px] font-medium">{image()?.label}</p>
                <p class="mt-0.5 text-[9.5px] tracking-[0.16em] text-white/45">
                  {index() + 1} / {count()}
                </p>
              </div>
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    step(-1)
                  }}
                  aria-label="上一张"
                  class="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 transition hover:bg-white/20"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    step(1)
                  }}
                  aria-label="下一张"
                  class="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 transition hover:bg-white/20"
                >
                  <ChevronRight size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => app.closeLightbox()}
                  aria-label="关闭"
                  class="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink transition hover:bg-white"
                >
                  <X size={17} />
                </button>
              </div>
            </header>

            <div class="flex min-h-0 flex-1 items-center justify-center px-4">
              <img
                src={image()?.src}
                alt={image()?.alt}
                class="max-h-[64vh] w-auto max-w-full rounded-[24px] object-contain shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
                onClick={(event) => event.stopPropagation()}
              />
            </div>

            <div class="flex flex-col items-center gap-4 px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-5">
              <p class="max-w-[280px] text-center text-[10.5px] leading-relaxed text-white/55">
                {image()?.alt}
              </p>
              <div class="flex items-center gap-2">
                <For each={state().images}>
                  {(item, itemIndex) => (
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        app.setLightboxIndex(itemIndex())
                      }}
                      aria-label={`查看第 ${itemIndex() + 1} 张`}
                      class="press h-12 w-12 overflow-hidden rounded-xl border transition"
                      classList={{
                        'border-white/90 opacity-100': itemIndex() === index(),
                        'border-white/10 opacity-50 hover:opacity-80': itemIndex() !== index(),
                      }}
                    >
                      <img src={item.src} alt="" class="h-full w-full object-cover" />
                    </button>
                  )}
                </For>
              </div>
            </div>
          </div>
        )}
      </Show>
    </Portal>
  )
}
