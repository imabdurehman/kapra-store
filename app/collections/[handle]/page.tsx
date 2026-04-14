// app/collections/[handle]/page.tsx — Batch/collection page
import Link from "next/link";
import Image from "next/image";
import { getCollection } from "@/lib/shopify";

type Product = {
  id: string;
  title: string;
  handle: string;
  priceRange: { minVariantPrice: { amount: string } };
  featuredImage: { url: string; altText: string } | null;
  availableForSale: boolean;
};

export default async function CollectionPage(props: {
  params: Promise<{ handle: string }>;
}) {
  const params = await props.params;
  let collection = null;
  let products: Product[] = [];
  try {
    collection = await getCollection(params.handle);
    products = collection?.products?.edges?.map((e: { node: Product }) => e.node) ?? [];
  } catch {
    // Shopify not connected yet
  }

  return (
    <main className="min-h-screen bg-black text-white pt-24">
      <div className="px-6 md:px-12 py-12">

        {/* Header */}
        <div className="mb-12 border-b border-zinc-800 pb-8">
          <p className="text-xs tracking-[0.25em] uppercase text-zinc-500 mb-2">Collection</p>
          <h1 className="text-4xl md:text-6xl font-bold uppercase">
            {collection?.title ?? params.handle.replace(/-/g, " ")}
          </h1>
          {collection?.description && (
            <p className="text-zinc-400 mt-4 max-w-lg">{collection.description}</p>
          )}
        </div>

        {/* Product grid */}
        {products.length === 0 ? (
          <div className="border border-zinc-800 p-12 text-center">
            <p className="text-zinc-500 text-sm">No products yet. Add them in Shopify admin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${product.handle}`} className="group block">
                <div className="relative aspect-[3/4] bg-zinc-900 overflow-hidden mb-3">
                  {product.featuredImage ? (
                    <Image
                      src={product.featuredImage.url}
                      alt={product.featuredImage.altText ?? product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 25vw"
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
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}