import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Trash2 } from 'lucide-react';
import { PageIntro } from '@/components/layout/PageIntro';
import { ProductCard } from '@/components/products/ProductCard';
import { productById, products } from '@/data/products';
import { useSeo } from '@/hooks/useSeo';
import { useWishlistStore } from '@/store/wishlistStore';
import { pushToast } from '@/store/toastStore';

export default function WishlistPage() {
  useSeo({
    title: 'Wishlist',
    description:
      'Pieces you have saved at Sāra Coffee Roasters. Your wishlist is stored only in this browser — no account or sign-in required.',
  });

  const ids = useWishlistStore((state) => state.ids);
  const clear = useWishlistStore((state) => state.clear);

  const saved = useMemo(
    () => ids.map((id) => productById(id)).filter((product): product is NonNullable<typeof product> => Boolean(product)),
    [ids],
  );

  const suggestions = useMemo(() => {
    const savedIds = new Set(saved.map((product) => product.id));
    return products
      .filter((product) => !savedIds.has(product.id) && product.inStock)
      .sort((a, b) => {
        const scoreA = (a.featured ? 0 : 1) + (a.badges.includes('bestseller') ? -1 : 0);
        const scoreB = (b.featured ? 0 : 1) + (b.badges.includes('bestseller') ? -1 : 0);
        return scoreA - scoreB;
      })
      .slice(0, 4);
  }, [saved]);

  return (
    <>
      <PageIntro
        eyebrow="Saved for later"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]}
        title={
          saved.length ? (
            <>
              Kept for a <em className="italic text-accent">slow morning.</em>
            </>
          ) : (
            <>
              Nothing saved <em className="italic text-accent">just yet.</em>
            </>
          )
        }
        description={
          <p>
            {saved.length
              ? `${saved.length} ${saved.length === 1 ? 'piece is' : 'pieces are'} tucked away in this browser. Your wishlist stays here between visits — no account needed.`
              : 'Tap the heart on any piece to keep it here while you browse. Your wishlist is stored in this browser only.'}
          </p>
        }
      />

      <section aria-label="Wishlist" className="pb-24 pt-10 sm:pt-12 lg:pb-32 lg:pt-14">
        <div className="wrap">
          {saved.length === 0 ? (
            <div className="flex flex-col items-center border border-line bg-surface/45 px-6 py-16 text-center sm:py-20">
              <span className="flex h-18 w-18 items-center justify-center border border-line bg-bg text-muted">
                <Heart size={27} strokeWidth={1.4} aria-hidden="true" />
              </span>
              <p className="eyebrow mt-5 text-muted">Your wishlist is empty</p>
              <h2 className="mt-3 max-w-xl font-serif text-[2.3rem] leading-[1.02] sm:text-[2.9rem]">
                Save the lots you want to <em className="italic text-accent">come back to.</em>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-[1.75] text-muted">
                Look for the heart on any product card, quick view or product page. The wishlist works like a
                bookmark — it does not reserve stock.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link to="/shop" className="btn btn-ink">
                  Explore the shop
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/shop?category=coffee" className="btn btn-outline">
                  Browse the coffee
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
                <p className="text-xs text-muted" aria-live="polite">
                  <span className="font-semibold text-fg">{String(saved.length).padStart(2, '0')}</span>{' '}
                  {saved.length === 1 ? 'saved piece' : 'saved pieces'} · prices shown as base price
                </p>
                <button
                  type="button"
                  onClick={() => {
                    clear();
                    pushToast('Wishlist cleared', {
                      description: 'All saved pieces were removed from this browser.',
                      variant: 'info',
                    });
                  }}
                  className="inline-flex min-h-11 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted transition-colors hover:text-fg"
                >
                  <Trash2 size={13} aria-hidden="true" />
                  Clear wishlist
                </button>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-11 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
                {saved.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}

          {suggestions.length > 0 && (
            <div className="mt-20 border-t border-line pt-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow text-muted">
                    {saved.length ? 'You might also like' : 'A good place to start'}
                  </p>
                  <h2 className="mt-3 font-serif text-[2.1rem] leading-[1.02] sm:text-[2.6rem]">
                    {saved.length ? (
                      <>
                        A few more for <em className="italic text-accent">the shelf.</em>
                      </>
                    ) : (
                      <>
                        Four pieces we keep <em className="italic text-accent">coming back to.</em>
                      </>
                    )}
                  </h2>
                </div>
                <Link to="/shop" className="link-line w-fit shrink-0">
                  View all fifteen
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-11 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4 xl:gap-x-6">
                {suggestions.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
