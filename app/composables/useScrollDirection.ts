
export const useScrollDirection = () => {
  const isVisible = ref(true)

  let lastScrollY = 0

  const handleScroll = () => {
    const currentScrollY = window.scrollY

    // Всегда показываем Header в начале страницы
    if (currentScrollY <= 80) {
      isVisible.value = true
      lastScrollY = currentScrollY
      return
    }

    // Игнорируем небольшие колебания скролла
    const difference = currentScrollY - lastScrollY

    if (Math.abs(difference) < 5) return

    isVisible.value = difference < 0

    lastScrollY = currentScrollY
  }

  onMounted(() => {
    lastScrollY = window.scrollY

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  return {
    isVisible,
  }
}
