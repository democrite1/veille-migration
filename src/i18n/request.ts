import { getRequestConfig } from 'next-intl/server';
import { typesetAll } from '@/lib/typeset';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = requested && routing.locales.includes(requested as (typeof routing.locales)[number])
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: typesetAll((await import(`../../messages/${locale}.json`)).default, locale),
  };
});
