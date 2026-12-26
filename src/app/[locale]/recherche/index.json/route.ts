import { routing } from '@/i18n/routing';
import { searchIndex } from '@/lib/searchIndex';

// Written once at build time, like the pages: one file per language.
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  return Response.json(await searchIndex((await params).locale));
}
