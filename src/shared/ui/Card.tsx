import type { PropsWithChildren } from 'react'

type CardProps = PropsWithChildren<{
  title?: string
  className?: string
}>

export const Card = ({ children, title, className }: CardProps) => (
  <article className={`card ${className ?? ''}`.trim()}>
    {title ? <h3>{title}</h3> : null}
    {children}
  </article>
)

