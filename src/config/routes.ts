export const ROUTES = {
  home: '/',
  catalog: '/carrinhos',
  productDetails: '/carrinhos/:slug',
  cart: '/carrinho',
  checkout: '/checkout',
  checkoutSuccess: '/checkout/sucesso',
  howItWorks: '/como-funciona',
  about: '/sobre',
  faq: '/faq',
} as const;

export type RouteKey = keyof typeof ROUTES;

export const buildProductPath = (slug: string) => `/carrinhos/${slug}`;
