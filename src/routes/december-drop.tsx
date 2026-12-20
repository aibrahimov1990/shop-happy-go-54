import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MobileLayout } from "@/components/MobileLayout";
import { ProductCard } from "@/components/ProductCard";
import { storefrontApiRequest, isKidsProduct, type ShopifyProduct } from "@/lib/shopify";
import sellierLogo from "@/assets/sellier-logo.svg";
import hero6 from "@/assets/hero-6.jpg.asset.json";

const DECEMBER_DROP_HANDLE = "december-drop";

const DECEMBER_DROP_QUERY = `
  query DecemberDropLanding($handle: String!) {
    collection(handle: $handle) {
      id
      title
      products(first: 12, sortKey: COLLECTION_DEFAULT) {
        edges {
          node {
            id
            title
            description
            handle
            vendor
            tags
            priceRange { minVariantPrice { amount currencyCode } }
            images(first: 5) { edges { node { url(transform: { preferredContentType: JPG }) altText } } }
            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  price { amount currencyCode }
                  availableForSale
                  selectedOptions { name value }
                }
              }
            }
            options { name values }
          }
        }
      }
    }
  }
`;

export const Route = createFileRoute("/december-drop")({
  head: () => ({
    meta: [
      { title: "The December Drop — Sellier Knightsbridge" },
      { name: "description", content: "Shop the December Drop at Sellier Knightsbridge." },
      { property: "og:title", content: "The December Drop — Sellier Knightsbridge" },
      { property: "og:description", content: "Shop the December Drop at Sellier Knightsbridge." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DecemberDrop,
});

function DecemberDrop() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["december-drop-landing"],
    queryFn: async () => {
      const res = await storefrontApiRequest<{
        collection: { id: string; title: string; products: { edges: ShopifyProduct[] } } | null;
      }>(DECEMBER_DROP_QUERY, { handle: DECEMBER_DROP_HANDLE });
      return res?.data?.collection ?? null;
    },
    retry: false,
  });
  const products = (data?.products.edges ?? []).filter((product) => !isKidsProduct(product));
  const isLive = !isLoading && !isError && !!data && products.length > 0;

  return (
    <MobileLayout>
      <section className="relative">
        <div className="relative aspect-[3/4] w-full bg-muted overflow-hidden">
          <img
            src={hero6.url}
            alt="Sellier Knightsbridge — The December Drop"
            width={900}
            height={1200}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-foreground/10 to-transparent" />
        </div>
        <div className="absolute bottom-8 left-0 right-0 px-6 text-background">
          <p className="text-[10px] uppercase tracking-[0.3em] mb-2 opacity-90">
            Sellier Knightsbridge
          </p>
          <h1 className="font-serif text-4xl leading-none">The December<br />Drop</h1>
          {isLive ? (
            <Link
              to="/collections/$handle"
              params={{ handle: DECEMBER_DROP_HANDLE }}
              className="inline-block mt-5 bg-background text-foreground px-6 py-3 text-[11px] uppercase tracking-[0.25em]"
            >
              Shop the Drop
            </Link>
          ) : !isLoading ? (
            <p className="mt-5 text-[11px] uppercase tracking-[0.25em]">Coming soon</p>
          ) : null}
        </div>
      </section>

      <div className="text-center py-6 px-6 border-b border-border/60">
        <img src={sellierLogo} alt="Sellier" className="h-3 w-auto mx-auto mb-2 opacity-70" />
        <h2 className="font-serif text-2xl">Buy now or cry later</h2>
      </div>

      {isLoading ? (
        <section className="px-4 py-8" aria-label="Loading December Drop products">
          <div className="grid grid-cols-2 gap-x-3 gap-y-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="aspect-[3/4] bg-muted animate-pulse" />
                <div className="h-3 bg-muted animate-pulse w-1/2" />
                <div className="h-3 bg-muted animate-pulse w-3/4" />
              </div>
            ))}
          </div>
        </section>
      ) : isLive ? (
        <section className="px-4 py-8">
          <div className="grid grid-cols-2 gap-x-3 gap-y-6">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.node.id} product={product} />
            ))}
          </div>
          <Link
            to="/collections/$handle"
            params={{ handle: DECEMBER_DROP_HANDLE }}
            className="block mt-6 w-full bg-foreground text-background px-6 py-3 text-center text-[11px] uppercase tracking-[0.25em]"
          >
            View all
          </Link>
        </section>
      ) : (
        <div className="px-6 py-8 text-center">
          <Link
            to="/collections/$handle"
            params={{ handle: "new-drops" }}
            className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
          >
            Shop New Drops →
          </Link>
        </div>
      )}
    </MobileLayout>
  );
}