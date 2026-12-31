import { describe, expect, it } from 'vitest';
import {
	END_MARKER,
	START_MARKER,
	checkPeople,
	parseInventory,
	parsePeople,
	renderList,
	replaceGenerated,
	section,
} from '../../../scripts/lib/commons-gap.js';

const inventory = parseInventory(`:LAST_REFRESHED: 2026-11-14T08:33:19.344Z
* Wikimedia Commons files

** File:Nick Kroll at SXSW 2024.jpg
- Description :: Conan O'Brien in conversation with Nick Kroll and John M. Jumper

** File:Alexander Skarsgard at NYFF.jpg
- Description :: Not available

* Portfolio site photographs

** Emma Stone at the New York Film Festival
- People :: Emma Stone, Unidentified dancers
- Verified live surfaces :: [[https://photos.jaydixit.com/][homepage]]; [[https://photos.jaydixit.com/red-carpet/emma-stone][person]]
`);
const person = (name: string, extra = {}) => ({
	name,
	aliases: [] as string[],
	photos: '',
	decision: '',
	...extra,
});
const check = (...people: ReturnType<typeof person>[]) => checkPeople(people, inventory);
const wrap = (generated: string) =>
	replaceGenerated(`Intro\n${START_MARKER}\n${END_MARKER}\nOutro\n`, generated);

describe('people missing from Commons', () => {
	it('counts someone who appears only in a group photo description', () => {
		expect(check(person('Conan O’Brien'))[0].onCommons).toBe(1);
	});

	it('ignores accents, and uses other spellings', () => {
		expect(check(person('Alexander Skarsgård'))[0].onCommons).toBe(1);
		expect(check(person('Nicholas Kroll', { aliases: ['Nick Kroll'] }))[0].onCommons).toBe(1);
	});

	it('finds someone listed with a middle initial', () => {
		expect(check(person('John Jumper'))[0].onCommons).toBe(1);
	});

	it('does not match part of a longer name', () => {
		expect(check(person('Nick Kro'))[0].onCommons).toBe(0);
	});

	it('adds people from the site once, without unidentified people', () => {
		const people = check(person('Naomi Watts'));
		expect(people.map(({ name }) => name)).toEqual(['Naomi Watts', 'Emma Stone']);
		expect(people[1].site).toBe('https://photos.jaydixit.com/red-carpet/emma-stone');
		expect(check(person('Emma Stone'))).toHaveLength(1);
	});

	it('sorts people by what Jay still has to decide', () => {
		const people = check(person('Naomi Watts'), person('Brian Cox', { decision: 'no, blurry' }));
		expect(people.map(section)).toEqual([
			'Not on Commons',
			'No good photo',
			'On your site, but not on Commons',
		]);
	});

	it('keeps decisions, photos and spellings when the list is updated', () => {
		const people = check(
			person('Colin Farrell', {
				aliases: ['Colin Ferrell'],
				photos: '[[file:/a.lrcat][2025-09-13: TIFF Day 3]]',
				decision: 'yes, frame 04298',
			}),
			person('Nick Kroll'),
		);
		const once = wrap(renderList(people, '2026-11-14'));
		const twice = wrap(renderList(checkPeople(parsePeople(once), inventory), '2026-11-14'));
		expect(twice).toBe(wrap(renderList(checkPeople(parsePeople(twice), inventory), '2026-11-14')));
		expect(parsePeople(twice).find(({ name }) => name === 'Colin Farrell')).toEqual({
			name: 'Colin Farrell',
			aliases: ['Colin Ferrell'],
			photos: '[[file:/a.lrcat][2025-09-13: TIFF Day 3]]',
			decision: 'yes, frame 04298',
		});
		expect(twice.startsWith('Intro\n')).toBe(true);
		expect(twice.endsWith('\nOutro\n')).toBe(true);
	});
});
