import { useEffect } from 'react'
import Router from 'next/router'

export default function Protected({ children }: { children: any }) {
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) Router.push('/login')
  }, [])
  return children
}
