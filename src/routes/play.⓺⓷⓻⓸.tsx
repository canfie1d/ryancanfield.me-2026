import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/play/⓺⓷⓻⓸')({
  beforeLoad: async () => {
    // Loaded on demand. Route options ship with every page, so a static import would
    // put game state in the portfolio bundle.
    const { useUserStore } = await import('~/stores/user')
    if (typeof window !== 'undefined' && useUserStore.getState().journeyAbandoned) {
      throw redirect({ to: '/play' })
    }
    throw redirect({ to: '/play/6374' })
  },
})
