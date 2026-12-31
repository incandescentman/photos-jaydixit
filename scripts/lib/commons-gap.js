// Pure logic for `npm run photo:missing`: which people Jay has photographed have
// nothing on Wikimedia Commons. One entry per person. Jay judges the photos.

export const START_MARKER = '# BEGIN GENERATED PEOPLE LIST';
export const END_MARKER = '# END GENERATED PEOPLE LIST';

/** Compare names without accents, punctuation or case: St. Vincent, Skarsgård. */
export const normalize = (text) =>
	text
		.normalize('NFKD')
		.replace(/[\u0300-\u036f'’]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, ' ')
		.trim();

const field = (block, name) =>
	block.match(new RegExp(`^- ${name} ::[ \\t]*(.*)$`, 'm'))?.[1].trim() ?? '';
const blocks = (text) => text.split(/^\*\* /m).slice(1);
const heading = (block) => block.split('\n', 1)[0].trim();

/** Read uploads and site people from the Photo Publication Inventory. */
export function parseInventory(text) {
	const commonsAt = text.indexOf('\n* Wikimedia Commons files');
	const siteAt = text.indexOf('\n* Portfolio site photographs');
	if (commonsAt < 0 || siteAt < commonsAt) throw new Error('Inventory sections not found.');
	const files = blocks(text.slice(commonsAt, siteAt)).filter((block) => block.startsWith('File:'));
	if (!files.length) throw new Error('The inventory lists no Commons files.');

	const site = new Map();
	for (const block of blocks(text.slice(siteAt))) {
		const links = field(block, 'Verified live surfaces');
		for (const name of field(block, 'People').split(/,\s*/)) {
			if (!name || name === 'Not recorded' || /^unidentified/i.test(name)) continue;
			const slug = normalize(name).replaceAll(' ', '-');
			const urls = [...links.matchAll(/\[\[(https:[^\]]+)\]/g)].map((match) => match[1]);
			const url = urls.find((link) => link.endsWith(`/${slug}`)) ?? urls.at(-1) ?? '';
			if (!site.has(name)) site.set(name, url);
		}
	}
	return {
		refreshed: text.match(/^:LAST_REFRESHED: (\d{4}-\d{2}-\d{2})/m)?.[1] ?? 'unknown',
		files: files.map(normalize),
		site: [...site].map(([name, url]) => ({ name, url })),
	};
}

export const parsePeople = (list) =>
	blocks(list.slice(list.indexOf(START_MARKER), list.indexOf(END_MARKER))).map((block) => ({
		name: heading(block),
		aliases: field(block, 'Also called').split(/;\s*/).filter(Boolean),
		photos: field(block, 'Photos'),
		decision: field(block, 'Decision'),
	}));

/** Add people from the site, then count each person's files, group photos included. */
export function checkPeople(people, { files, site }) {
	const all = people.map((person) => ({ ...person }));
	const names = new Set(all.flatMap((person) => [person.name, ...person.aliases]).map(normalize));
	for (const { name } of site) {
		if (names.has(normalize(name))) continue;
		all.push({ name, aliases: [], photos: '', decision: '' });
	}
	const urls = new Map(site.map(({ name, url }) => [normalize(name), url]));
	return all.map((person) => {
		const spellings = [person.name, ...person.aliases].map(normalize);
		// Allow a middle initial: John Jumper is John M. Jumper on Commons.
		const patterns = spellings.map(
			(name) => new RegExp(`\\b${name.replaceAll(' ', ' (?:[a-z] )?')}\\b`),
		);
		return {
			...person,
			site: spellings.map((name) => urls.get(name)).find(Boolean) ?? '',
			onCommons: files.filter((text) => patterns.some((pattern) => pattern.test(text))).length,
		};
	});
}

export function section(person) {
	if (person.onCommons) return 'Already on Commons';
	if (/^no\b/i.test(person.decision)) return 'No good photo';
	return person.site ? 'On your site, but not on Commons' : 'Not on Commons';
}

function renderPerson(person) {
	return [
		`** ${person.name}`,
		person.aliases.length && `- Also called :: ${person.aliases.join('; ')}`,
		person.site && `- On your site :: [[${person.site}][${person.name}]]`,
		person.photos && `- Photos :: ${person.photos}`,
		person.onCommons && `- On Commons :: ${person.onCommons}`,
		(!person.onCommons || person.decision) &&
			`- Decision ::${person.decision && ` ${person.decision}`}`,
	]
		.filter(Boolean)
		.join('\n')
		.concat('\n');
}

export function renderList(people, refreshed) {
	const parts = [`Commons uploads as of ${refreshed}.\n`];
	for (const title of [
		'On your site, but not on Commons',
		'Not on Commons',
		'No good photo',
		'Already on Commons',
	]) {
		const members = people.filter((person) => section(person) === title);
		if (members.length)
			parts.push(`* ${title} (${members.length})\n`, ...members.map(renderPerson));
	}
	return parts.join('\n');
}

export function replaceGenerated(list, generated) {
	const start = list.indexOf(START_MARKER);
	const end = list.indexOf(END_MARKER);
	if (start < 0 || end < start) throw new Error('The people list markers are missing.');
	return `${list.slice(0, start)}${START_MARKER}\n${generated}\n${list.slice(end)}`;
}
