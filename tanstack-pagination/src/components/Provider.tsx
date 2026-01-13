'use client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, ReactNode } from 'react'

export default function Providers({ children }: { children: ReactNode }) {
  // create a single instance of QueryClient for the whole app
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}> 
      {children}
    </QueryClientProvider>
  )
}