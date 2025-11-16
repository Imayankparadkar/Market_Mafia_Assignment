import { useState } from 'react'
import Router from 'next/router'
import Layout from '@/components/layout/Layout'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function submit(e: any) {
    e.preventDefault()
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password }) })
    const data = await res.json()
    if (data.token) localStorage.setItem('token', data.token)
    Router.push('/competitions')
  }

  return (
    <Layout>
      <div className="max-w-md mx-auto py-12">
        <Card>
          <h2 className="text-xl font-bold mb-4">Login</h2>
          <form className="space-y-4" onSubmit={submit}>
            <div><Label>Email</Label><Input value={email} onChange={e => setEmail(e.target.value)} /></div>
            <div><Label>Password</Label><Input type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
            <Button type="submit" className="w-full">Login</Button>
          </form>
        </Card>
      </div>
    </Layout>
  )
}
