#!/usr/bin/env node
// Update the list of people Jay has photographed who have nothing on Commons.
//
//   npm run photo:missing                 update the list
//   npm run photo:missing -- --dry-run    print the names without writing
//
// The list itself holds the names. Uploads and site people come from the Photo
// Publication Inventory, so sync that first after new uploads.
import fs from 'node:fs';
import {
	checkPeople,
	parseInventory,
	parsePeople,
	renderList,
	replaceGenerated,
	section,
} from './lib/commons-gap.js';

const PHOTOGRAPHY = '/Users/jay/Dropbox/roam/photography';
const INVENTORY = `${PHOTOGRAPHY}/20260902015339-photo_publication_inventory.org`;
const LIST = `${PHOTOGRAPHY}/photos-missing-from-commons.org`;

const before = fs.readFileSync(LIST, 'utf8');
const inventory = parseInventory(fs.readFileSync(INVENTORY, 'utf8'));
const listed = parsePeople(before);
if (!listed.length) throw new Error(`No people found in ${LIST}.`);
const people = checkPeople(listed, inventory);

if (!process.argv.includes('--dry-run')) {
	const after = replaceGenerated(before, renderList(people, inventory.refreshed));
	if (parsePeople(after).length !== people.length) throw new Error('People were lost.');
	if (fs.readFileSync(LIST, 'utf8') !== before) throw new Error('The list changed. Run again.');
	fs.writeFileSync(`${LIST}.tmp`, after);
	fs.renameSync(`${LIST}.tmp`, LIST);
}

const names = Object.groupBy(people, section);
for (const [title, members] of Object.entries(names)) {
	console.log(`${title} (${members.length}): ${members.map(({ name }) => name).join(', ')}`);
}
console.log(`Commons uploads as of ${inventory.refreshed}. List: ${LIST}`);
