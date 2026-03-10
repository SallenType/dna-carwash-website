import { ReactNode } from 'react'

export interface Service {
  name: string
  price: number
  duration: number
  description: string
  icon?: ReactNode
  
}
