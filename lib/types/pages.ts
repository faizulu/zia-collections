export type SearchValues = Record<string, string | string[] | undefined>;

export type PageSearchProps = {
  searchParams: Promise<SearchValues>;
};

export type PageSlugProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchValues>;
};
