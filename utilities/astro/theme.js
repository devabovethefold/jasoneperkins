import Alpine from 'alpinejs'
import persist from '@alpinejs/persist'

Alpine.plugin(persist)
window.Alpine = Alpine

document.addEventListener('alpine:init', () => {
  // 1. Get system default if no persisted value exists
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const defaultTheme = systemDark ? 'dark' : 'light'

  Alpine.store('theme', {
    // 2. Use Alpine.$persist to sync with localStorage automatically
    current: Alpine.$persist(defaultTheme).as('theme'),

    init() {
      this.updateAttribute()

      window
        .matchMedia('(prefers-color-scheme: dark)')
        .addEventListener('change', (e) => {
          if (!localStorage.getItem('_x_theme')) {
            this.current = e.matches ? 'dark' : 'light'
            this.updateAttribute()
          }
        })
    },

    toggle(event) {
      const next = this.current === 'light' ? 'dark' : 'light'

      if (
        !document.startViewTransition ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        this.current = next
        this.updateAttribute()
        return
      }

      // 1. Get click coordinates or fallback to center
      const x = event?.clientX ?? innerWidth / 2
      const y = event?.clientY ?? innerHeight / 2

      // 2. Math to calculate the distance to the furthest corner
      const endRadius = Math.hypot(
        Math.max(x, innerWidth - x),
        Math.max(y, innerHeight - y)
      )

      // 3. Add a class so our CSS knows to disable default Astro crossfades
      // and pass our coordinates via CSS variables
      document.documentElement.style.setProperty('--theme-x', `${x}px`)
      document.documentElement.style.setProperty('--theme-y', `${y}px`)
      document.documentElement.style.setProperty(
        '--theme-radius',
        `${endRadius}px`
      )
      document.documentElement.classList.add('theme-transition')

      const transition = document.startViewTransition(() => {
        this.current = next
        this.updateAttribute()
      })

      // Clean up the transition class when finished
      transition.finished.finally(() => {
        document.documentElement.classList.remove('theme-transition')
      })
    },

    updateAttribute() {
      document.documentElement.setAttribute('data-theme', this.current)
    }
  })
})

document.addEventListener('astro:after-swap', () => {
  const persisted = JSON.parse(localStorage.getItem('_x_theme'))
  if (persisted) {
    document.documentElement.setAttribute('data-theme', persisted)
  }
})

Alpine.start()
