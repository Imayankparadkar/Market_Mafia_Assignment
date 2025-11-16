import { useEffect, useState } from 'react'
import Layout from '@/components/layout/Layout'
import Protected from '@/components/Protected'
import { Card } from '@/components/ui/card'

export default function Competitions() {
  const [comps, setComps] = useState([])
  useEffect(() => { fetch('/api/competitions').then(r => r.json()).then(setComps).catch(() => setComps([])) }, [])
  return (
    <Protected>
      <Layout>
        <h1 className="text-3xl font-bold mb-6">Competitions</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {comps.map((c: any) => (
            <Card key={c.id} onClick={() => window.location.href = `/competitions/${c.id}`}>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-600">{c.description}</p>
              <div className="mt-2 font-bold">Seats left: {c.seatsLeft}</div>
            </Card>
          ))}
        </div>
      </Layout>
    </Protected>
  )
}
