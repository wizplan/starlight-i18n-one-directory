// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
	integrations: [
		starlight({
			title: 'i18n One Directory Demo',
			plugins: [
				starlightI18nOneDir({
					locales: [
						{ code: 'en', label: 'English' },
						{ code: 'ko', label: '한국어' },
						{ code: 'ja', label: '日本語' },
						{ code: 'zh-CN', label: '简体中文', lang: 'zh-Hans' },
						{ code: 'es', label: 'Español' },
						{ code: 'fr', label: 'Français' },
						{ code: 'de', label: 'Deutsch' },
						{ code: 'ar', label: 'العربية', dir: 'rtl' },
					],
					defaultLocale: 'en',
					autoDetect: true,
				}),
			],
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ slug: 'guides/getting-started' },
						{ slug: 'guides/advanced' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ slug: 'reference/configuration' },
						{ slug: 'reference/api' },
					],
				},
			],
		}),
	],
});
