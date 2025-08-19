import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../api/client'

function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data } = await api.get('/allproducts')
      return data
    },
  })
}

export default function Products() {
  const { data, isLoading, error } = useProducts()

  if (isLoading) return <div className="p-4">Loading...</div>
  if (error) return <div className="p-4">Failed to load</div>

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Link to="/products/compare" className="underline">Compare</Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((p) => (
          <Link key={p.productId} to={`/products/${p.productId}`} className="border rounded p-3 hover:shadow">
            <img src={p.productUrl} alt="" className="w-full h-40 object-cover mb-2" />
            <div className="font-medium">{p.productName}</div>
            <div className="text-sm text-gray-600">{p.category}</div>
            <div className="mt-1">${p.productPrice}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}