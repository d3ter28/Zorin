export type Cluster = {
  slug: string;
  name: string;
  description: string;
  postSlugs: string[];
  /** Optional page-1 intro shown below the post grid, with links to related research. */
  related?: { intro: string; links: { href: string; label: string }[] };
};

export const clusters: Cluster[] = [
  {
    slug: "price-elasticity",
    name: "Price Elasticity",
    description:
      "The core idea behind every pricing decision: how demand responds when price moves. Start here to understand elasticity.",
    postSlugs: [
      "what-does-price-elasticity-actually-mean",
      "price-elasticity-examples-by-ecommerce-category",
      "why-do-some-products-have-more-elastic-demand-than-others",
      "elastic-vs-inelastic-demand-whats-the-difference",
      "price-elasticity-of-demand-formula",
      "cross-price-elasticity-of-demand",
      "price-elasticity-of-supply",
      "how-to-calculate-price-elasticity-for-your-shopify-store",
      "how-to-calculate-price-elasticity-for-your-woocommerce-store",
      "how-to-know-if-your-prices-are-too-high-or-too-low",
      "price-increase-killed-your-sales-heres-the-real-reason",
      "how-much-should-i-trust-an-ai-pricing-recommendation",
      "do-i-need-a-data-analyst-to-price-my-products-well",
      "what-your-price-elasticity-score-actually-means",
    ],
  },
  {
    slug: "pricing-tools-and-software",
    name: "Pricing Tools & Software",
    description:
      "Comparisons and buyer's guides for pricing, repricing, and pricing-optimization apps, including where a demand-based tool fits best.",
    postSlugs: [
      "best-pricing-optimization-tools-for-shopify-stores-2026",
      "best-dynamic-pricing-software",
      "woocommerce-pricing-apps-what-to-look-for",
      "price-elasticity-vs-repricing-software",
      "pricing-intelligence-vs-pricing-analytics-software",
      "ai-pricing-software",
      "how-ai-pricing-software-handles-promotions",
      "price-optimization-tools",
      "pricing-simulation-tool",
      "competitor-price-tracking",
      "best-competitor-price-tracking-software",
      "map-pricing-software",
      "how-to-evaluate-a-shopify-pricing-app",
      "are-software-review-sites-reliable-for-pricing-tools",
      "price-management-software",
      "pricefx-alternatives",
      "prisync-review",
      "prisync-alternatives",
      "competera-review",
      "competera-alternatives",
      "omnia-retail-review",
      "symson-review",
    ],
  },
  {
    slug: "discounts-and-promotions",
    name: "Discounts & Promotions",
    description:
      "How to run a sale, price a bundle, or use dynamic pricing without quietly eating into margin you didn't mean to give up.",
    postSlugs: [
      "how-to-run-a-sale-without-wrecking-your-margin",
      "how-to-price-a-discount-without-losing-your-margin",
      "which-products-actually-deserve-a-discount",
      "loss-leader-pricing",
      "how-to-price-product-bundles-without-giving-away-your-margin",
      "dynamic-pricing-vs-sales-a-shopify-sellers-guide",
      "dynamic-pricing-vs-variable-pricing",
      "should-you-raise-prices-before-black-friday",
      "how-to-run-a-price-ab-test-the-right-way",
    ],
  },
  {
    slug: "margin-and-profit-fundamentals",
    name: "Margin & Profit Fundamentals",
    description:
      "Benchmarks and frameworks for gross margin, net margin, and where profit actually leaks out of a catalog that looks healthy on paper.",
    postSlugs: [
      "ecommerce-profit-margins-what-to-target-and-how-to-track-them",
      "ecommerce-margin-too-low",
      "margin-vs-markup",
      "how-to-know-if-your-prices-are-too-high-or-too-low",
      "how-to-raise-prices-without-losing-customers",
      "why-do-my-bestsellers-and-slow-sellers-need-different-pricing-strategies",
      "how-do-i-set-prices-for-my-whole-catalog-without-doing-it-one-by-one",
      "are-woocommerces-fees-actually-better-margin",
    ],
  },
  {
    slug: "price-sensitivity-surveys",
    name: "Price Sensitivity Surveys",
    description:
      "The Van Westendorp method: how to run a price survey, read the results, and know when survey data should, and shouldn't, be trusted over real sales data.",
    postSlugs: [
      "how-do-i-know-what-price-my-customers-are-willing-to-pay",
      "how-to-run-a-price-sensitivity-survey",
      "how-to-interpret-van-westendorp-results",
      "price-survey-vs-price-testing",
      "do-you-need-a-survey-if-you-have-sales-data",
    ],
  },
  {
    slug: "multi-channel-and-launch-pricing",
    name: "Multi-Channel & Launch Pricing",
    description:
      "Setting a price with no sales history yet, and deciding whether that price should stay the same across Shopify, Amazon, and other channels.",
    postSlugs: [
      "should-you-price-the-same-on-shopify-and-amazon",
      "do-customers-care-if-your-amazon-price-beats-your-website",
      "how-do-i-price-a-new-product-with-no-sales-history",
      "how-to-price-a-new-product-from-launch-to-end-of-life",
      "penetration-pricing",
      "how-to-raise-your-price-after-a-product-launch",
    ],
  },
  {
    slug: "pricing-fundamentals-and-strategy",
    name: "Pricing Fundamentals & Strategy",
    description:
      "Broader strategy questions: how often to review prices, whether to price above or below competitors, and the core frameworks pricing comes back to.",
    postSlugs: [
      "ecommerce-pricing-strategy-the-complete-guide",
      "pricing-analysis",
      "pricing-kpis",
      "value-based-pricing",
      "everyday-low-pricing-vs-high-low-pricing",
      "ecommerce-pricing-strategy-by-growth-stage",
      "does-charm-pricing-999-actually-work",
      "how-often-should-i-change-my-prices",
      "how-do-i-know-what-to-price-my-products",
      "competitive-pricing-strategy",
      "competitor-undercutting-your-prices",
      "segment-pricing",
      "automated-pricing-shopify",
      "is-price-anchoring-manipulative-or-just-smart-pricing",
      "price-priming",
      "prestige-pricing",
      "keystone-pricing",
      "price-lining",
    ],
  },
  {
    slug: "vertical-specific-pricing",
    name: "Vertical-Specific Pricing",
    description:
      "Pricing guidance for categories with their own quirks, apparel returns and tariffs, skincare margins, and more categories as they're added.",
    postSlugs: [
      "pricing-skincare-products-on-shopify-charging-enough",
      "how-to-price-clothing-on-shopify",
      "whats-a-good-profit-margin-for-a-supplement-brand",
    ],
    related: {
      intro:
        "The same price move plays out very differently by category. Apparel carries high gross margins but loses a big share of them to returns, since fit problems send back 20-40% of online orders. Beauty and supplements return far less, but they depend on repeat purchases, so a price that's too high costs you the reorder, not just the first sale. Electronics shoppers compare prices across stores and discount deeply at peak season, leaving thin margins. Before pricing in any of these categories, look at three numbers together: the typical margin, the typical return rate, and how price-sensitive buyers in that category are. The research below gives a sourced baseline for each, and the guides above show how to apply them to your own store.",
      links: [
        { href: "/research/profit-margins-by-product-category", label: "Gross profit margins by product category" },
        { href: "/research/return-rate-by-product-category", label: "Ecommerce return rate by product category" },
        { href: "/research/price-elasticity-by-category", label: "Price elasticity by product category" },
        { href: "/research/discount-depth-by-product-category", label: "Discount depth by product category" },
        { href: "/blog/price-elasticity-examples-by-ecommerce-category", label: "Price elasticity examples by ecommerce category" },
      ],
    },
  },
];

export function getClusterBySlug(slug: string) {
  return clusters.find((c) => c.slug === slug);
}

export function getClusterForPost(postSlug: string) {
  return clusters.find((c) => c.postSlugs.includes(postSlug));
}
