import { medusaClient } from "../../lib/medusa"
import Image from "next/image"
import Link from "next/link"

export default async function Home() {
  // Fetch products from your Medusa backend
  const { products } = await medusaClient.products.list({ limit: 6 })

  return (
    <div className="min-h-screen p-8 font-[family-name:var(--font-geist-sans)]">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">My Medusa Store</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Welcome to our storefront powered by Medusa, the open-source e-commerce platform</p>
      </header>

      <main className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gray-100 aspect-square flex items-center justify-center">
                  {product.thumbnail ? (
                    <Image 
                      src={product.thumbnail} 
                      alt={product.title || "Product image"} 
                      width={300} 
                      height={300} 
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="text-gray-400">No image available</div>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="font-bold text-lg">{product.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {product.description || "No description available"}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">
                      ${((product.variants[0]?.prices[0]?.amount || 0) / 100).toFixed(2)}
                    </span>
                    <Link 
                      href={`/products/${product.handle}`}
                      className="rounded-full bg-black text-white px-4 py-2 text-sm hover:bg-gray-800 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border rounded-lg bg-gray-50">
            <p className="text-gray-500">No products found. Make sure your Medusa backend is running and has products.</p>
            <p className="text-sm text-gray-400 mt-2">Current backend URL: {process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"}</p>
          </div>
        )}
      </main>

      <footer className="mt-20 py-8 border-t text-center text-gray-500 text-sm">
        <p>Powered by Medusa and Next.js</p>
      </footer>
    </div>
  )
}