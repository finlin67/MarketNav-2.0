import type { ReactNode } from 'react'

type PageContainerProps = {
  children: ReactNode
  className?: string
}

export function PageContainer({ children, className = '' }: PageContainerProps) {
  return (
    <section className={`mx-auto w-full max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16 ${className}`}>
      {children}
    </section>
  )
}
