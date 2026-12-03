export type PlateKind = 'gravure' | 'aquarelle';
export type PlateFocus = 'left' | 'right' | 'echo';

export interface Plate {
	src: string;
	kind: PlateKind;
	focus: PlateFocus;
}

export const plates: Record<string, Plate> = {};
