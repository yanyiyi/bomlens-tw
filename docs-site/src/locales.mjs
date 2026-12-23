// Copyright 2026 SK Telecom Co., Ltd.
// SPDX-License-Identifier: Apache-2.0
//
// The translated languages of the site. The key is both the source file suffix
// (foo.ko.md, foo.zh-TW.md) and the URL prefix (/ko/foo/, /zh-TW/foo/). English is
// the root language and has neither. A page without a translation shows the English one.
export const LOCALES = {
  ko: { label: '한국어', lang: 'ko', og: 'ko_KR' },
  'zh-TW': { label: '繁體中文', lang: 'zh-TW', og: 'zh_TW' },
};

/** Split a source path without extension: 'guides/x.ko' -> { locale: 'ko', page: 'guides/x' }. */
export function splitSource(id) {
  for (const locale of Object.keys(LOCALES)) {
    if (id.endsWith(`.${locale}`)) return { locale, page: id.slice(0, -(locale.length + 1)) };
  }
  return { locale: '', page: id };
}

/** Split a route id: 'ko/guides/x' -> { locale: 'ko', page: 'guides/x' }; a locale home has page ''. */
export function splitRoute(id) {
  for (const locale of Object.keys(LOCALES)) {
    if (id === locale) return { locale, page: '' };
    if (id.startsWith(`${locale}/`)) return { locale, page: id.slice(locale.length + 1) };
  }
  return { locale: '', page: id };
}
