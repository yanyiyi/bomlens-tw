// Copyright 2026 SK Telecom Co., Ltd.
// SPDX-License-Identifier: Apache-2.0
//
// Two per-page fixes Starlight's config cannot express:
//   - The edit link must point at the source under docs/ (or docs-site/home/ for the
//     home pages), not at the copy in src/content/docs.
//   - og:locale uses the full locale (ko_KR, zh_TW, en_US) that link previews expect.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { LOCALES, splitRoute } from './locales.mjs';

const repo = 'https://github.com/sktelecom/bomlens/edit/main';

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const id = route.entry.id;
  const { locale, page: routePage } = splitRoute(id);
  const page = routePage || 'index';
  const suffix = locale ? `.${locale}` : '';
  const isHome = page === 'index';
  const file = isHome
    ? `docs-site/home/index${suffix}.mdx`
    : `docs/${page}${suffix}.md`;
  if (route.editUrl) route.editUrl = new URL(`${repo}/${file}`);

  for (const item of route.head) {
    if (item.tag === 'meta' && item.attrs?.property === 'og:locale') {
      item.attrs.content = LOCALES[locale as keyof typeof LOCALES]?.og ?? 'en_US';
    }
  }
});
