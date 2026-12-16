import { Portal } from 'solid-js/web'
import { Check } from 'lucide-solid'
import { Show } from 'solid-js'
import { useApp } from '../lib/store'

export function ToastHost(props: { raised?: boolean }) {
  const app = useApp()

  return (
    <Portal>
      <div
        class="pointer-events-none fixed inset-x-0 z-[70] flex justify-center px-4 transition-[bottom]"
        classList={{
          'bottom-[calc(9.4rem+env(safe-area-inset-bottom))]': props.raised,
          'bottom-[calc(6rem+env(safe-area-inset-bottom))]': !props.raised,
        }}
      >
        <Show when={app.toast()} keyed>
          {(toast) => (
            <div
              role="status"
              aria-live="polite"
              class="animate-slide-up flex items-center gap-2.5 rounded-full border border-white/90 bg-white/90 py-2 pl-2.5 pr-4 shadow-soft backdrop-blur-xl"
            >
              <span class="grid h-6 w-6 place-items-center rounded-full bg-[#eaf0e6] text-[#63815d]">
                <Check size={13} stroke-width={2.6} />
              </span>
              <div class="min-w-0">
                <p class="text-[11.5px] font-semibold leading-tight">{toast.text}</p>
                <Show when={toast.detail}>
                  <p class="mt-0.5 max-w-[220px] truncate text-[9.5px] text-muted">{toast.detail}</p>
                </Show>
              </div>
            </div>
          )}
        </Show>
      </div>
    </Portal>
  )
}
