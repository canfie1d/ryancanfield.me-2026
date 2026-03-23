import { createFileRoute, redirect } from '@tanstack/react-router'
import { useUserStore } from '~/stores/user'

export const Route = createFileRoute('/(game)/_app/⓺⓷⓻⓸')({
  beforeLoad: () => {
    if (typeof window !== 'undefined' && useUserStore.getState().journeyAbandoned) {
      throw redirect({ to: '/' })
    }
    throw redirect({ to: '/6374' })
  },
})
