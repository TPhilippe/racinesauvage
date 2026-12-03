import type { FarmValue, GalleryItem, TimelineEvent } from '../types';

export const farm = {
	tagline: 'Cultiver, récolter et transmettre au rythme de la montagne.',
	intro:
		'Sur les pentes de la Gruyère, Racine Sauvage cultive des légumes anciens, élève des abeilles et distille la gentiane des alpages. Une exploitation artisanale, biologique, tournée vers le vivant.',
	history:
		'Le projet est né d’un désir simple : travailler avec la montagne plutôt que contre elle. Semences paysannes, ruchers d’altitude, plantes sauvages comestibles — autant de gestes lents qui relient le potager, la ruche et la cuisine.',
};

export const timeline: TimelineEvent[] = [
	{
		year: '2018',
		title: 'Les premières planches',
		body: 'Un jardin de montagne, des variétés oubliées, et l’idée d’un lieu à taille humaine au-dessus de la Gruyère.',
	},
	{
		year: '2020',
		title: 'Les ruches d’alpage',
		body: 'Installation des premiers ruchers. Le miel devient le compagnon du potager : pollinisation, patience, saison.',
	},
	{
		year: '2023',
		title: 'La gentiane',
		body: 'Cueillette raisonnée et premières macérations. L’apéritif raconte les traditions alpines et l’amertume lumineuse de la plante.',
	},
	{
		year: '2025',
		title: 'Les ateliers',
		body: 'Ouvrir le lieu : cueillette sauvage, jardinage naturel, cuisine des plantes. Transmettre autant que produire.',
	},
];

export const values: FarmValue[] = [
	{
		title: 'Authenticité',
		body: 'Peu de surfaces, beaucoup d’attention. Chaque récolte, chaque pot de miel, chaque flacon porte la trace d’un geste artisanal.',
	},
	{
		title: 'Biodiversité',
		body: 'Variétés paysannes, haies, jachères fleuries, abeilles et plantes spontanées : le jardin n’est pas un décor, c’est un milieu vivant.',
	},
	{
		title: 'Terroir',
		body: 'Altitude, brumes de Gruyère, sols acides et étés courts. Nous cultivons ce que la montagne accepte de donner.',
	},
	{
		title: 'Savoir-faire',
		body: 'Semer, greffer, extraire, macérer, cuisiner. Les ateliers prolongent le travail du jardin : on apprend en faisant.',
	},
];

export const gallery: GalleryItem[] = [
	{ id: 'alpage', title: 'Alpage', caption: 'Pâturages et brume sur les crêtes de Gruyère.', tone: 'forest' },
	{ id: 'potager', title: 'Potager', caption: 'Légumes anciens en planches de montagne.', tone: 'sage' },
	{ id: 'rucher', title: 'Rucher', caption: 'Ruches d’altitude, abeilles au travail.', tone: 'brown' },
	{ id: 'gentiane', title: 'Gentiane', caption: 'Fleurs jaunes au bord des sentiers.', tone: 'beige' },
	{ id: 'recolte', title: 'Récolte', caption: 'Paniers, terre encore froide, mains nues.', tone: 'forest' },
	{ id: 'atelier', title: 'Atelier', caption: 'Cueillette et cuisine des plantes sauvages.', tone: 'sage' },
];
