import products from '@/data/products.json'
import Link from 'next/link'

export default function Products() {
  return (
    <section className="w-full h-[80%] bg-[#36b752be] 
                        flex border-2 rounded-md items-center">

      {products.map((product) => (
        <Link
          href={`/products/${product.id}`}
          key={product.id} 
          className="flex-1 h-fit bg-[#282429ee] border-2 m-2 border-[#daceec99]
                     flex flex-col justify-center items-center rounded-sm
                     font-bold text-xl text-white
                     hover:underline"
        >
          <h2>{product.productName}</h2>
          <p>${product.price}</p>
        </Link>
      ))}

    </section>
  )
}
