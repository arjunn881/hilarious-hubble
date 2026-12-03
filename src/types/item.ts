export type RuleStatus = 'ALLOWED' | 'NOT_ALLOWED' | 'RESTRICTED' | 'UNKNOWN';

export interface BaggageRule {
  status: RuleStatus;
  reason: string;
  conditions: string[];
  exceptions: string[];
}

export interface Source {
  name: string;
  url: string;
  verified: string;
  priority: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// Lightweight index metadata schema for listings, search, sitemaps, category stats
export interface TSAItemSummary {
  id: string;
  slug: string;
  name: string;
  category: string;
  aliases: string[];
  keywords: string[];
  carryOn: RuleStatus;
  checked: RuleStatus;
  lastReviewed: string;
}

// Full regulation schema for detailed item views
export interface TSAItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  aliases: string[];
  keywords: string[];
  description: string;

  /**
   * Optional per-item SEO overrides (English only).
   * When present, these replace the globally generated title / description
   * templates. Use for pages with high impression counts but low CTR that
   * target specific, high-intent queries.
   */
  seoTitle?: string;
  seoDescription?: string;

  carryOn: BaggageRule;
  checkedBag: BaggageRule;

  tsa?: {
    officialUrl: string;
    lastVerified: string;
    pageTitle: string;
  };
  faa?: {
    officialUrl: string;
    applicable: boolean;
  };

  sources: Source[];
  airlines: {
    name: string;
    status: RuleStatus;
    notes: string;
  }[];
  international: Record<string, {
    status: RuleStatus;
    reason: string;
  }>;

  travelTips: string[];
  relatedItems: string[];
  faq: FAQItem[];
  
  ruleHistory: {
    effectiveDate: string;
    change: string;
    source: string;
  }[];

  metadata: {
    lastReviewed: string;
    nextReviewDue: string;
    reviewIntervalMonths?: number;
    editor: string;
    version: string;
  };
  restrictionType?: string;
  customNote?: string;
  affiliateLinks?: {
    title: string;
    search?: string;
    url?: string;
    asin?: string;
    why: string;
    badge?: string | null;
  }[];
}
