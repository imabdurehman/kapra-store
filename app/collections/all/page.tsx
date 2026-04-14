import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCollection } from "@/lib/shopify";

export default async function AllProductsPage() {
  let products: any[] = [];
  try {
    const collection = await getCollection("all");
    products = collection?.products?.edges?.map((e: any) => e.node) ?? [];
  } catch (e) {
    console.log("Shopify not connected");
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="px-6 md:px-12 py-12">
          <div className="mb-12 border-b border-zinc-800 pb-8">
            <p className="text-xs tracking-[0.25em] uppercase text-zinc-500 mb-2">Collection</p>
            <h1 className="text-4xl md:text-6xl font-bold uppercase">All Products</h1>
          </div>

          {products.length === 0 ? (
            <div className="border border-zinc-800 p-12 text-center">
              <p className="text-zinc-500 text-sm">No products yet. Add them in Shopify admin.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product: any) => (
                <a key={product.id} href={`/products/${product.handle}`} className="group block">
                  <div className="relative aspect-[3/4] bg-zinc-900 overflow-hidden mb-3">
                    {product.featuredImage ? (
                      <img
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText ?? product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-zinc-800" />
                    )}
                    {!product.availableForSale && (
                      <div className="absolute top-3 left-3 bg-black/80 text-white text-xs px-3 py-1 tracking-widest uppercase">
                        Sold out
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-white">{product.title}</p>
                  <p className="text-sm text-zinc-400 mt-1">
                    Rs.{parseFloat(product.priceRange.minVariantPrice.amount).toLocaleString()}
                  </p>
                </a>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}