import products from '@/data/products.json'
import { notFound } from 'next/navigation'

export default async function ProductPage({ params }) {

    const {productId} = await params;
    let _productId = Number(productId);
    const singleProductData = products.find(product => product.id === _productId);

    if (!singleProductData) notFound();

    return (
        <section className="w-full h-[80%] bg-[#36b752be] 
                            px-6 flex justify-center items-center 
                            border-2 rounded-md">

            <div className="w-[50%] h-[50%] bg-[#282429ee] 
                            flex flex-col justify-center items-center
                            text-white font-bold text-2xl 
                            rounded-sm gap-4">

                <h2>{singleProductData.productName}</h2>
                <p>${singleProductData.price}</p>

            </div>

        </section>
    );
}
