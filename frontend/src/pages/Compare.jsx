import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../api/client'

export default function Compare() {
  const [id1, setId1] = useState('')
  const [id2, setId2] = useState('')
  const [submitted, setSubmitted] = useState(null)

  const { data, isFetching } = useQuery({
    queryKey: ['compare', submitted?.id1, submitted?.id2],
    queryFn: async () => (await api.get(`/compare/${submitted.id1}/${submitted.id2}`)).data,
    enabled: !!submitted,
  })

  return (
    <div className="p-4 max-w-4xl mx-auto space-y-4">
      <h1 className="text-2xl font-semibold">Compare Products</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          setSubmitted({ id1, id2 })
        }}
        className="flex gap-2"
      >
        <input type="number" placeholder="First ID" className="border rounded p-2" value={id1} onChange={(e) => setId1(e.target.value)} />
        <input type="number" placeholder="Second ID" className="border rounded p-2" value={id2} onChange={(e) => setId2(e.target.value)} />
        <button className="bg-black text-white px-4 rounded">Compare</button>
      </form>

      {isFetching && <div>Loading...</div>}

      {Array.isArray(data) && data.length === 2 && (
        <div className="grid sm:grid-cols-2 gap-4">
          {data.map((p) => (
            <div key={p.productId} className="border rounded p-3">
              <img src={p.productUrl} alt="" className="w-full h-48 object-cover mb-2" />
              <div className="font-medium">{p.productName}</div>
              <div className="text-sm text-gray-600">{p.category}</div>
              <div className="mt-1">${p.productPrice}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}