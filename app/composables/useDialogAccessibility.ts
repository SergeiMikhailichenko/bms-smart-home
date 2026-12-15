export function useDialogAccessibility(isOpen: Ref<boolean>, selector: string) {
  let previousFocus: HTMLElement | null = null
  let previousOverflow = ''
  function trapFocus(event: KeyboardEvent) {
    if (event.key !== 'Tab') return
    const dialog = document.querySelector<HTMLElement>(selector)
    const elements = Array.from(dialog?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex="0"]') ?? [])
    if (!elements.length) return
    const first = elements[0]!
    const last = elements[elements.length - 1]!
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }
  watch(isOpen, async (open) => {
    if (open) {
      previousFocus = document.activeElement as HTMLElement | null
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      document.addEventListener('keydown', trapFocus)
      await nextTick()
      document.querySelector<HTMLElement>(selector)?.querySelector<HTMLElement>('button')?.focus()
    } else {
      document.removeEventListener('keydown', trapFocus)
      document.body.style.overflow = previousOverflow
      await nextTick()
      previousFocus?.focus()
    }
  })
  onUnmounted(() => {
    document.removeEventListener('keydown', trapFocus)
    if (isOpen.value) document.body.style.overflow = previousOverflow
  })
}
