import { medusaClient } from "@/lib/medusa"
import Image from "next/image"
import Link from "next/link"

export default async function ProductPage({ params }: { params: { handle: string } }) {
  const { handle } = params
  
  try {
    // Fetch product details
    const { product } = await medusaClient.products.retrieve(handle)
    
    if (!product) {
      return (
        <div className="container mx-auto py-12 px-4 text-center">
          <h1 className="text-3xl font-bold mb-4">Product not found</h1>
          <p className="mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <Link href="/" className="bg-black text-white px-6 py-3 rounded-full inline-block">
            Back to home
          </Link>
        </div>
      )
    }
    
    return (
      <div className="container mx-auto py-12 px-4">
        <Link href="/" className="text-gray-600 hover:text-black mb-8 inline-block">
          ← Back to products
        </Link>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-6">
          <div className="bg-gray-100 rounded-lg aspect-square flex items-center justify-center">
            {product.thumbnail ? (
              <Image 
                src={product.thumbnail} 
                alt={product.title || "Product image"} 
                width={500} 
                height={500} 
                className="object-cover w-full h-full rounded-lg"
              />
            ) : (
              <div className="text-gray-400">No image available</div>
            )}
          </div>
          
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
            <p className="text-2xl font-bold mb-6">${(product.variants[0]?.prices[0]?.amount || 0) / 100}</p>
            
            <div className="prose mb-8">
              <p>{product.description}</p>
            </div>
            
            <button className="bg-black text-white px-8 py-3 rounded-full text-lg w-full md:w-auto">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error("Error fetching product:", error)
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Error</h1>
        <p className="mb-8">There was an error loading this product. Please try again later.</p>
        <Link href="/" className="bg-black text-white px-6 py-3 rounded-full inline-block">
          Back to home
        </Link>
      </div>
    )
  }
}