import { useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/client'
import { useState } from 'react'

function useProduct(productId) {
  return useQuery({
    queryKey: ['product', productId],
    queryFn: async () => (await api.get(`/getproduct/${productId}`)).data,
  })
}

function useFeedback(productId) {
  return useQuery({
    queryKey: ['feedback', productId],
    queryFn: async () => (await api.get(`/feedback/${productId}`)).data,
  })
}

function useAvg(productId) {
  return useQuery({
    queryKey: ['avg', productId],
    queryFn: async () => (await api.get(`/avgrating/${productId}`)).data,
  })
}

export default function ProductDetail() {
  const { productId } = useParams()
  const { data: product } = useProduct(productId)
  const { data: feedback } = useFeedback(productId)
  const { data: avg } = useAvg(productId)
  const qc = useQueryClient()
  const [rating, setRating] = useState(0)
  const [feedbackText, setFeedbackText] = useState('')

  const addMutation = useMutation({
    mutationFn: async () =>
      api.post(`/givefeedback/${productId}`, { rating: Number(rating), feedback: feedbackText, avgRating: 0 }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['feedback', productId] })
      qc.invalidateQueries({ queryKey: ['avg', productId] })
      setRating(0)
      setFeedbackText('')
    },
  })

  if (!product) return <div className="p-4">Loading...</div>

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-4">
      <div className="flex gap-4">
        <img src={product.productUrl} alt="" className="w-48 h-48 object-cover rounded" />
        <div>
          <h1 className="text-2xl font-semibold">{product.productName}</h1>
          <div className="text-gray-600">{product.category}</div>
          <div className="mt-2 text-lg">${product.productPrice}</div>
          <div className="mt-2">Avg rating: {avg ?? 0}</div>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="font-semibold">Feedback</h2>
        {Array.isArray(feedback) && feedback.length > 0 ? (
          <ul className="space-y-2">
            {feedback.map((f) => (
              <li key={f.feedbackId} className="border rounded p-2">
                <div className="text-sm text-gray-600">Rating: {f.rating}</div>
                <div>{f.feedback}</div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-sm text-gray-600">No feedback yet</div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          addMutation.mutate()
        }}
        className="space-y-2"
      >
        <h3 className="font-semibold">Add feedback</h3>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block text-sm">Rating</label>
            <input type="number" min="0" max="5" step="0.1" className="border rounded w-full p-2" value={rating} onChange={(e) => setRating(e.target.value)} />
          </div>
          <div className="col-span-2">
            <label className="block text-sm">Feedback</label>
            <input className="border rounded w-full p-2" value={feedbackText} onChange={(e) => setFeedbackText(e.target.value)} />
          </div>
        </div>
        <button disabled={addMutation.isLoading} className="bg-black text-white px-4 py-2 rounded">Submit</button>
      </form>
    </div>
  )
}