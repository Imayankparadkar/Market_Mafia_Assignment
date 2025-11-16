import { useState } from 'react'
import Router from 'next/router'
import Layout from '@/components/layout/Layout'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectItem } from '@/components/ui/select'

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'PARTICIPANT' })
  const setField = (k: string, v: string) => setForm({ ...form, [k]: v })

  async function submit(e: any) {
    e.preventDefault()
    const res = await fetch('/api/auth/signup', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) })
    const data = await res.json()
    if (data.token) localStorage.setItem('token', data.token)
    Router.push('/competitions')
  }

  return (
    <Layout>
      <div className="max-w-md mx-auto py-12">
        <Card>
          <h2 className="text-xl font-bold mb-4">Create an account</h2>
          <form className="space-y-4" onSubmit={submit}>
            <div><Label>Name</Label><Input value={form.name} onChange={e => setField('name', e.target.value)} /></div>
            <div><Label>Email</Label><Input value={form.email} onChange={e => setField('email', e.target.value)} /></div>
            <div><Label>Password</Label><Input type="password" value={form.password} onChange={e => setField('password', e.target.value)} /></div>
            <div><Label>Role</Label><Select value={form.role} onChange={v => setField('role', v)}><SelectItem value="PARTICIPANT">Participant</SelectItem><SelectItem value="ORGANIZER">Organizer</SelectItem></Select></div>
            <Button type="submit" className="w-full">Sign up</Button>
          </form>
        </Card>
      </div>
    </Layout>
  )
}
