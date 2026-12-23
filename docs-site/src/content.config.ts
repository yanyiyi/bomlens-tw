// Copyright 2026 SK Telecom Co., Ltd.
// SPDX-License-Identifier: Apache-2.0
// foo.ko.md beside foo.md becomes the Korean page ko/foo (foo.zh-TW.md becomes
// zh-TW/foo), the layout the sources use.
import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { splitSource } from './locales.mjs';

const generateId = ({ entry }: { entry: string }) => {
  const id = entry.replace(/\.mdx?$/, '');
  const { locale, page } = splitSource(id);
  if (!locale) return id;
  // A translated home is the locale root: ko, not ko/index.
  return page === 'index' ? locale : `${locale}/${page}`;
};

export const collections = {
  docs: defineCollection({ loader: docsLoader({ generateId }), schema: docsSchema() }),
};
