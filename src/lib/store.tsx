import {
  createContext,
  createEffect,
  createSignal,
  onCleanup,
  useContext,
  type Accessor,
  type ParentProps,
} from 'solid-js'
import type { PostImage } from './data'

export interface ToastMessage {
  id: number
  text: string
  detail?: string
}

interface AppStore {
  favorites: Accessor<string[]>
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string, label: string) => void
  checkedIn: Accessor<string[]>
  hasCheckedIn: (eventId: string) => boolean
  toggleCheckIn: (eventId: string, title: string) => void
  followed: Accessor<string[]>
  isFollowed: (userId: string) => boolean
  toggleFollow: (userId: string, name: string) => void
  eggDismissed: Accessor<boolean>
  dismissEgg: () => void
  promoDismissed: Accessor<boolean>
  dismissPromo: () => void
  toast: Accessor<ToastMessage | null>
  showToast: (text: string, detail?: string) => void
  lightbox: Accessor<{ images: PostImage[]; index: number } | null>
  openLightbox: (images: PostImage[], index: number) => void
  closeLightbox: () => void
  setLightboxIndex: (index: number) => void
  searchOpen: Accessor<boolean>
  setSearchOpen: (open: boolean) => void
  menuOpen: Accessor<boolean>
  setMenuOpen: (open: boolean) => void
}

const AppContext = createContext<AppStore>()

function readList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : []
  } catch {
    return []
  }
}

function readFlag(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

function persist(key: string, value: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage is optional */
  }
}

export function AppProvider(props: ParentProps) {
  const [favorites, setFavorites] = createSignal<string[]>(readList('fc:favorites'))
  const [checkedIn, setCheckedIn] = createSignal<string[]>(readList('fc:checked-in'))
  const [followed, setFollowed] = createSignal<string[]>(readList('fc:followed'))
  const [eggDismissed, setEggDismissed] = createSignal(readFlag('fc:egg-dismissed'))
  const [promoDismissed, setPromoDismissed] = createSignal(readFlag('fc:promo-dismissed'))
  const [toast, setToast] = createSignal<ToastMessage | null>(null)
  const [lightbox, setLightbox] = createSignal<{ images: PostImage[]; index: number } | null>(null)
  const [searchOpen, setSearchOpen] = createSignal(false)
  const [menuOpen, setMenuOpen] = createSignal(false)
  let toastTimer: ReturnType<typeof setTimeout> | undefined
  let toastId = 0

  createEffect(() => persist('fc:favorites', favorites()))
  createEffect(() => persist('fc:checked-in', checkedIn()))
  createEffect(() => persist('fc:followed', followed()))

  createEffect(() => {
    try {
      window.localStorage.setItem('fc:egg-dismissed', eggDismissed() ? '1' : '0')
    } catch {
      /* ignore */
    }
  })

  createEffect(() => {
    try {
      window.localStorage.setItem('fc:promo-dismissed', promoDismissed() ? '1' : '0')
    } catch {
      /* ignore */
    }
  })

  const showToast = (text: string, detail?: string) => {
    toastId += 1
    setToast({ id: toastId, text, detail })
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => setToast(null), 2600)
  }

  onCleanup(() => {
    if (toastTimer) clearTimeout(toastTimer)
  })

  const store: AppStore = {
    favorites,
    isFavorite: (id) => favorites().includes(id),
    toggleFavorite: (id, label) => {
      const exists = favorites().includes(id)
      setFavorites((current) =>
        exists ? current.filter((item) => item !== id) : [...current, id],
      )
      showToast(exists ? '已取消收藏' : '已收藏', label)
    },
    checkedIn,
    hasCheckedIn: (eventId) => checkedIn().includes(eventId),
    toggleCheckIn: (eventId, title) => {
      const exists = checkedIn().includes(eventId)
      setCheckedIn((current) =>
        exists ? current.filter((item) => item !== eventId) : [...current, eventId],
      )
      showToast(exists ? '已取消打卡' : '打卡成功', exists ? title : `名片已挂上「${title}」`)
    },
    followed,
    isFollowed: (userId) => followed().includes(userId),
    toggleFollow: (userId, name) => {
      const exists = followed().includes(userId)
      setFollowed((current) =>
        exists ? current.filter((item) => item !== userId) : [...current, userId],
      )
      showToast(exists ? '已取消关注' : '已关注', name)
    },
    eggDismissed,
    dismissEgg: () => setEggDismissed(true),
    promoDismissed,
    dismissPromo: () => setPromoDismissed(true),
    toast,
    showToast,
    lightbox,
    openLightbox: (images, index) => setLightbox({ images, index }),
    closeLightbox: () => setLightbox(null),
    setLightboxIndex: (index) =>
      setLightbox((current) => (current ? { ...current, index } : current)),
    searchOpen,
    setSearchOpen,
    menuOpen,
    setMenuOpen,
  }

  return <AppContext.Provider value={store}>{props.children}</AppContext.Provider>
}

export function useApp(): AppStore {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
