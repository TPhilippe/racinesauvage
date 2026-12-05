import { navigation } from './site';

/** One image per menu page. The file lives in public/plates/. */
export const banners: Record<string, string> = {};

export interface PhotoBanner {
	src: string;
	position?: string;
	video?: string;
	poster?: string;
	/** Cream veil over the menu, from 0 to 1. */
	veil?: number;
	/** Cream veil behind the name. Falls back to `veil`. */
	nameVeil?: number;
}

/** Photographs and clips that carry the name and the menu. Ratio 3:1. */
export const photoBanners: Record<string, PhotoBanner> = {
	'/': { src: '/plates/accueil.jpg?v=2', position: 'center 42%' },
	'/a-propos/': { src: '/plates/portrait.jpg', position: 'center 64%' },
	'/apiculture/': {
		src: '/plates/abeille.jpg',
		video: '/plates/abeille.mp4?v=2',
		poster: '/plates/abeille.jpg',
		position: 'center 58%',
	},
	'/evenements/': { src: '/plates/evenement.jpg?v=2', position: 'center 36%' },
	'/maraichage/': { src: '/plates/maraichage.jpg?v=2', position: 'center 40%' },
	'/ateliers/': { src: '/plates/valeurs.jpg?v=2', position: 'center center' },
	'/gentiane/': { src: '/plates/suzette.jpg?v=3', position: 'center 58%' },
	'/contact/': { src: '/plates/contacter.jpg?v=2', position: 'center top' },
	'/galerie/': { src: '/plates/galerie.jpg', position: 'center 32%' },
	'/boutique/': { src: '/plates/boutique.jpg?v=3', position: 'center center' },
};

export function photoBannerFor(pagePath: string): PhotoBanner | undefined {
	if (photoBanners[pagePath]) return photoBanners[pagePath];
	const section = navigation.find((item) => item.href !== '/' && pagePath.startsWith(item.href));
	return section ? photoBanners[section.href] : undefined;
}

export function bannerFor(pagePath: string): string | undefined {
	if (banners[pagePath]) return banners[pagePath];
	const section = navigation.find((item) => item.href !== '/' && pagePath.startsWith(item.href));
	return section ? banners[section.href] : undefined;
}
