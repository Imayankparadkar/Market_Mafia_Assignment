import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import Layout from '@/components/layout/Layout'
import Protected from '@/components/Protected'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function Detail() {
  const r = useRouter(); const { id } = r.query
  const [comp, setComp] = useState<any | null>(null)
  useEffect(() => { if (!id) return; fetch(`/api/competitions/${id}`).then(r => r.json()).then(setComp).catch(() => null) }, [id])

  async function registerNow() {
    const token = localStorage.getItem('token'); if (!token) { alert('login'); return }
    const idem = crypto.randomUUID()
    const res = await fetch(`/api/competitions/${id}/register`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Idempotency-Key': idem } })
    const data = await res.json(); if (data.registrationId) { alert('registered'); window.location.href = '/mailbox' } else alert(JSON.stringify(data))
  }

  if (!comp) return <Layout><div className="py-20 text-center">Loading...</div></Layout>

  return (
    <Protected>
      <Layout>
        <Card>
          <h2 className="text-2xl font-bold">{comp.title}</h2>
          <p className="mt-2 text-gray-700">{comp.description}</p>
          <div className="mt-4">Seats left: <strong>{comp.seatsLeft}</strong></div>
          <Button className="mt-6" onClick={registerNow}>Register Now</Button>
        </Card>
      </Layout>
    </Protected>
  )
}
