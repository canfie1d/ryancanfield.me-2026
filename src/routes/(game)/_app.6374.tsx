import { lazy, Suspense } from 'react'
import { createFileRoute } from '@tanstack/react-router'

const SecretRoute = lazy(() => import('~/pages/game/SecretRoute'))

export const Route = createFileRoute('/(game)/_app/6374')({
  component: () => (
    <Suspense fallback={null}>
      <SecretRoute achievementId="number_cruncher" />
    </Suspense>
  ),
})
