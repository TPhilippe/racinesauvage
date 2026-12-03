export const site = {
	name: 'Racine Sauvage',
	asciiName: 'Racine Sauvage',
	title: 'Racine Sauvage | Maraîchage bio et miel artisanal en Gruyère',
	description:
		'Racine Sauvage, exploitation artisanale en Gruyère : maraîchage biologique, légumes anciens, miel artisanal, apéritif à la gentiane et ateliers nature.',
	url: 'https://www.racinesauvage.ch',
	email: 'info@racinesauvage.ch',
	region: 'Gruyère, Fribourg, Suisse',
	street: 'Route des Echelettes 10',
	postalCode: '1654',
	place: 'Cerniat',
	valley: 'Gruyère',
	canton: 'Fribourg',
	country: 'Suisse',
};

export const keywords = [
	'maraîchage bio Gruyère',
	'légumes anciens Suisse',
	'miel artisanal Gruyère',
	'apéritif à la gentiane',
	'ateliers nature Gruyère',
	'plantes sauvages comestibles',
];

export const navigation = [
	{ href: '/', label: 'Accueil' },
	{ href: '/maraichage/', label: 'Maraîchage' },
	{ href: '/apiculture/', label: 'Apiculture' },
	{ href: '/gentiane/', label: 'Gentiane' },
	{ href: '/ateliers/', label: 'Ateliers' },
	{ href: '/evenements/', label: 'Événements' },
	{ href: '/galerie/', label: 'Galerie' },
	{ href: '/boutique/', label: 'Boutique' },
	{ href: '/a-propos/', label: 'À propos' },
	{ href: '/contact/', label: 'Contact' },
] as const;
