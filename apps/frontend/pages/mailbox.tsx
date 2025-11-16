import { useEffect, useState } from 'react'
import Layout from '@/components/layout/Layout'
import Protected from '@/components/Protected'
import { Card } from '@/components/ui/card'

export default function Mailbox() {
  const [mails, setMails] = useState([])
  useEffect(() => { const token = localStorage.getItem('token'); if (!token) return; fetch('/api/mailbox', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()).then(setMails).catch(() => setMails([])) }, [])

  return (
    <Protected>
      <Layout>
        <h1 className="text-3xl font-bold mb-6">Mailbox</h1>
        <div className="space-y-4">
          {mails.map((m: any) => (
            <Card key={m.id}>
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">{m.subject}</div>
                  <div className="text-sm text-gray-600">{m.body}</div>
                </div>
                <div className="text-xs text-gray-500">{new Date(m.sentAt).toLocaleString()}</div>
              </div>
            </Card>
          ))}
          {mails.length === 0 && <div className="text-center text-gray-500">No mails yet.</div>}
        </div>
      </Layout>
    </Protected>
  )
}
