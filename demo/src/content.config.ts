import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

// Sort by length descending so longer codes (zh-CN) match before shorter ones
const locales = [
  'en', 'ko', 'ja', 'zh-CN', 'es', 'fr', 'de', 'ar'
].sort((a, b) => b.length - a.length);
const defaultLocale = 'en';
const localeSuffixPattern = '-{locale}';

function i18nOneDirLoader() {
  return {
    name: 'i18n-one-directory-loader',
    async load(context: any) {
      const { store, logger, parseData } = context;

      const baseLoader = glob({
        pattern: '**/*.{md,mdx}',
        base: './src/content/docs'
      });

      const tempEntries: Map<string, any> = new Map();

      const tempStore = {
        set: (entry: any) => {
          tempEntries.set(entry.id, entry);
        },
        get: (id: string) => store.get(id),
        delete: (id: string) => store.delete(id),
        clear: () => store.clear(),
        has: (id: string) => store.has(id),
        keys: () => store.keys(),
        values: () => store.values(),
        entries: () => store.entries(),
      };

      await baseLoader.load({
        ...context,
        store: tempStore,
      });

      for (const [originalId, entry] of tempEntries) {
        let locale = defaultLocale;
        let baseSlug = originalId;
        const originalIdLower = originalId.toLowerCase();

        for (const loc of locales) {
          const suffix = localeSuffixPattern.replace('{locale}', loc).toLowerCase();
          if (originalIdLower.endsWith(suffix)) {
            locale = loc;
            baseSlug = originalId.slice(0, -suffix.length);
            break;
          }
        }

        const newId = `${locale}/${baseSlug}`;

        const parsedData = await parseData({
          id: newId,
          data: entry.data,
          filePath: entry.filePath,
        });

        store.set({
          id: newId,
          data: parsedData,
          body: entry.body,
          filePath: entry.filePath,
          digest: entry.digest,
          rendered: entry.rendered,
        });

        logger.debug(`Mapped ${originalId} -> ${newId}`);
      }

      logger.info(`Loaded ${store.keys().length} entries with i18n-one-directory`);
    }
  };
}

export const collections = {
  docs: defineCollection({
    loader: i18nOneDirLoader(),
    schema: docsSchema(),
  }),
};
