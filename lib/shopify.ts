// lib/shopify.ts — All Shopify API calls live here

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

const isConfigured = domain && token;

async function shopifyFetch(query: string, variables?: object) {
  if (!isConfigured) {
    console.log("Shopify not configured - skipping fetch");
    return null;
  }
  try {
    const res = await fetch(`https://${domain}/api/2024-01/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`Shopify error: ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (e) {
    console.log("Shopify fetch error:", e);
    return null;
  }
}

export async function getCollection(handle: string) {
  const data = await shopifyFetch(
    `query GetCollection($handle: String!) {
      collection(handle: $handle) {
        id title description
        products(first: 20) {
          edges { node {
            id title handle availableForSale
            priceRange { minVariantPrice { amount currencyCode } }
            featuredImage { url altText }
          }}
        }
      }
    }`,
    { handle },
  );
  return data?.collection || null;
}

export async function getProduct(handle: string) {
  const data = await shopifyFetch(
    `query GetProduct($handle: String!) {
      product(handle: $handle) {
        id title description availableForSale
        priceRange { minVariantPrice { amount currencyCode } }
        images(first: 6) { edges { node { url altText } } }
        variants(first: 10) { edges { node {
          id title availableForSale
          price { amount currencyCode }
        }}}
      }
    }`,
    { handle },
  );
  return data?.product || null;
}

export async function createCart() {
  const data = await shopifyFetch(
    `mutation { cartCreate { cart { id checkoutUrl } } }`,
  );
  return data?.cartCreate?.cart || null;
}

export async function addToCart(
  cartId: string,
  variantId: string,
  quantity = 1,
) {
  const data = await shopifyFetch(
    `mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          id totalQuantity checkoutUrl
          lines(first: 10) { edges { node {
            id quantity
            merchandise { ... on ProductVariant {
              id title
              product { title }
              price { amount }
            }}
          }}
        }
      }
    }`,
    { cartId, lines: [{ merchandiseId: variantId, quantity }] },
  );
  return data?.cartLinesAdd?.cart || null;
}