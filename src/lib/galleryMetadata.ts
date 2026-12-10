import { remotePhotos } from './remotePhotos';
import people from '../data/people.json';

export type GalleryFileOverride = {
	title?: string;
	caption?: string;
	tags?: string[];
	keywords?: string[];
	people?: string[];
};

export type StructuredGalleryTags = {
	album?: Record<string, unknown>;
	defaults?: GalleryFileOverride & Record<string, unknown>;
	captions?: Record<string, string>;
	overrides?: Record<string, GalleryFileOverride>;
	highlights?: string[];
};

export type LegacyGalleryTags = Record<string, string[]>;
export type GalleryTagsFile = LegacyGalleryTags | StructuredGalleryTags;

const structuredKeys = new Set(['album', 'defaults', 'captions', 'overrides', 'highlights']);

function isStructuredGalleryTags(value: GalleryTagsFile): value is StructuredGalleryTags {
	return Object.keys(value).some((key) => structuredKeys.has(key));
}

function stringList(value: unknown): string[] {
	if (!Array.isArray(value)) return [];
	return value
		.filter((item): item is string => typeof item === 'string')
		.map((item) => item.trim())
		.filter(Boolean);
}

function unique(values: string[]) {
	return [...new Set(values)];
}

export function getGalleryFileMetadata(tagsFile: GalleryTagsFile | undefined, filename: string) {
	if (!tagsFile) return { caption: undefined, tags: [] as string[] };

	if (!isStructuredGalleryTags(tagsFile)) {
		return {
			caption: undefined,
			tags: stringList(tagsFile[filename]),
		};
	}

	const defaults = tagsFile.defaults ?? {};
	const override = tagsFile.overrides?.[filename] ?? {};
	const caption = override.caption ?? tagsFile.captions?.[filename] ?? override.title;
	const tags = unique([
		...stringList(defaults.tags),
		...stringList(defaults.keywords),
		...stringList(override.tags),
		...stringList(override.keywords),
		...stringList(override.people),
	]);

	return { caption, tags };
}

const MINOR_WORDS = new Set(['a', 'an', 'and', 'at', 'for', 'in', 'of', 'on', 'the', 'to', 'with']);
const namesBySubject = new Map(
	people.flatMap((person) =>
		person.match.map((alias) => [alias.toLowerCase(), person.name] as const),
	),
);

function formatWord(word: string) {
	const normalized = word.toLowerCase();
	const acronymMap: Record<string, string> = {
		sxsw: 'SXSW',
		tiff: 'TIFF',
		nyff: 'NYFF',
		ucb: 'UCB',
		wikiportraits: 'WikiPortraits',
	};

	if (acronymMap[normalized]) return acronymMap[normalized];
	return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function formatPhrase(value: string) {
	return value
		.split(/[\s-]+/)
		.filter(Boolean)
		.map((word, index) =>
			index > 0 && MINOR_WORDS.has(word.toLowerCase()) ? word.toLowerCase() : formatWord(word),
		)
		.join(' ');
}

const galleryNames: Record<string, string> = {
	'events/international-journalism-festival-2024': '2024 International Journalism Festival',
	'events/moca-gala-2023': '2023 Museum of Chinese in America Gala',
	'events/nfg-collective-pianos-2026': 'NFG Collective at Pianos',
	'events/nobel': 'Nobel Prize Portraits',
	'events/nobel-prizes-2024': '2024 Nobel Prizes',
	'events/olive-gymnopedie-2025': 'Olive at Gymnopedie',
	'red-carpet/doc-nyc-2026-harvey-kurtzman': 'The Mad World of Harvey Kurtzman at DOC NYC',
	'red-carpet/sundance': 'Conan O’Brien at SXSW 2024',
	'red-carpet/tiff': 'Toronto International Film Festival',
};

export function galleryDisplayName(folder: string) {
	return galleryNames[folder] ?? formatPhrase(folder.split('/').at(-1) ?? folder);
}

export function buildCaptionAndTags(
	filename: string,
	folderSlug: string,
	tagsFile?: GalleryTagsFile,
	subjectName?: string,
) {
	const remote = remotePhotos.find(
		(photo) => photo.gallery === folderSlug && photo.filename === filename,
	);
	if (remote) return { caption: remote.caption, tags: [...remote.tags] };
	// Published filenames can end in a capture year followed by a camera frame number.
	const baseName = filename.replace(/\.[^/.]+$/, '').replace(/(_(?:19|20)\d{2})_\d{5}$/, '$1');
	const parts = baseName.split('_');
	let subject = subjectName ?? '';
	let event = '';
	let year = '';

	if (!subject && parts.length > 0) {
		const key = parts[0].toLowerCase();
		subject =
			namesBySubject.get(key) ??
			namesBySubject.get(key.replace(/-\d+$/, '')) ??
			formatPhrase(parts[0]);
	}

	if (parts.length > 1) {
		const lastPart = parts[parts.length - 1];
		if (/^\d{4}$/.test(lastPart)) {
			year = lastPart;
			if (parts.length > 2) {
				event = formatPhrase(parts.slice(1, -1).join(' '));
			}
		} else {
			event = formatPhrase(parts.slice(1).join(' '));
		}
	}

	let filenameCaption = subject;
	if (event) filenameCaption += ` at ${event}`;
	if (year) filenameCaption += ` in ${year}`;
	if (!filenameCaption) {
		filenameCaption = subject || baseName.replace(/[-_]/g, ' ');
	}

	const fileMetadata = getGalleryFileMetadata(tagsFile, filename);
	let tags = fileMetadata.tags;

	if (tags.length === 0) {
		const tagMatch = baseName.match(/_([^_]+)$/);
		if (tagMatch) {
			tags = tagMatch[1].split('-');
		}
		if (folderSlug) {
			tags.push(...folderSlug.split('/'));
		}
	}

	return {
		caption: fileMetadata.caption ?? filenameCaption,
		tags: unique(tags),
	};
}
