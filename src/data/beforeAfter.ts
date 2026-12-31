import type { ImageMetadata } from 'astro:assets';

import conanBeforeImg from '../assets/images/wikiportraits/conan-obrien-before.jpg';
import conanAfterImg from '../assets/images/wikiportraits/conan-obrien_sundance_2024.jpg';
import fondazionePradaBeforeImg from '../assets/images/wikiportraits/fondazione-prada-before-2015.jpg';
import fondazionePradaAfterImg from '../assets/images/wikiportraits/fondazione-prada-after-2025.jpg';
import jasonBeforeImg from '../assets/images/wikiportraits/jason-bateman-before.jpg';
// The version on his Wikipedia page. The galleries use a later edit with the background logos removed.
import jasonAfterImg from '../assets/images/wikiportraits/jason-bateman_tiff_2025.jpg';
import jeremyBeforeImg from '../assets/images/wikiportraits/jeremy-strong-before.jpg';
import jeremyAfterImg from '../assets/images/wikiportraits/jeremy-strong_the-apprentice-premiere_2024.jpg';
import johnBeforeImg from '../assets/images/wikiportraits/john-hopfield-before-2016.jpg';
import johnAfterImg from '../assets/images/wikiportraits/john-hopfield_nobel-physics_2024.jpg';
import lisaBeforeImg from '../assets/images/wikiportraits/lisa-gilroy-before-2019.jpg';
import lisaAfterImg from '../assets/images/wikiportraits/Lisa_Gilroy_at_SXSW_in_2025-1.jpg';
import sebastianBeforeImg from '../assets/images/wikiportraits/sebastian-stan-before-2019.png';
import sebastianAfterImg from '../gallery/photos/portraits/actors-and-filmmakers/sebastian-stan.jpg';
import sydneyBeforeImg from '../assets/images/wikiportraits/sydney-sweeney-before-2019.jpg';
import sydneyAfterImg from '../assets/images/wikiportraits/sydney-sweeney_tiff_2024.jpg';
import vanessaBeforeImg from '../assets/images/wikiportraits/vanessa-kirby-before-2018.jpg';
import vanessaAfterImg from '../assets/images/wikiportraits/vanessa-kirby_tiff_2024.jpg';

import zachBeforeImg from '../assets/images/wikiportraits/zach-cherry-before.jpg';
import zachAfterImg from '../assets/images/wikiportraits/zach-cherry_tiff_2026_03872.jpg';
import annaBeforeImg from '../assets/images/wikiportraits/anna-kendrick-before.jpg';
import annaAfterImg from '../gallery/photos/red-carpet/tiff/anna-kendrick_tiff_2026_04298.jpg';
import issaBeforeImg from '../assets/images/wikiportraits/issa-rae-before.jpg';
import issaAfterImg from '../gallery/photos/red-carpet/tiff/issa-rae_tiff_2026_04183.jpg';
import sethBeforeImg from '../assets/images/wikiportraits/seth-rogen-before.jpg';
import sethAfterImg from '../gallery/photos/red-carpet/tiff/seth-rogen_tiff_2026_8.jpg';
import rickBeforeImg from '../assets/images/wikiportraits/rick-hansen-before.jpg';
import rickAfterImg from '../gallery/photos/red-carpet/tiff/rick-hansen_tiff_2026_1.jpg';
import emmaBeforeImg from '../assets/images/wikiportraits/emma-stone-before-2025.jpg';
import emmaAfterImg from '../gallery/highlights/emma-stone_nyff.jpg';

export interface BeforeAfterComparison {
	name: string;
	beforeImage: ImageMetadata;
	afterImage: ImageMetadata;
	article: string;
	event: string;
	beforeSource: string;
	afterSource: string;
	beforePos: string;
	afterPos: string;
	commonsUrl?: string;
	uploadStatus?: string;
	articleUsageStatus?: 'lead' | 'formerly-lead' | 'unknown';
	sourceCredit?: string;
	license?: string;
	licenseUrl?: string;
	beforeCommonsUrl?: string;
	beforeLicense?: string;
	beforeLicenseUrl?: string;
}

// Before/after pairs - Wikipedia portrait upgrades.
// beforePos / afterPos hand-tune each cover-crop so faces stay in frame.
export const comparisons: BeforeAfterComparison[] = [
	{
		name: 'Jason Bateman',
		beforeImage: jasonBeforeImg,
		afterImage: jasonAfterImg,
		article: 'https://en.wikipedia.org/wiki/Jason_Bateman',
		event: 'Toronto International Film Festival 2025',
		beforeSource: 'Previous Wikipedia portrait',
		afterSource: 'Jay Dixit, TIFF 2025',
		beforePos: 'center 18%',
		afterPos: 'center 10%',
		sourceCredit: 'Jay Dixit',
	},
	{
		name: 'Jeremy Strong',
		beforeImage: jeremyBeforeImg,
		afterImage: jeremyAfterImg,
		article: 'https://en.wikipedia.org/wiki/Jeremy_Strong',
		event: 'BFI London Film Festival 2025',
		beforeSource: 'Previous Wikipedia portrait',
		afterSource: 'Jay Dixit, BFI London 2025',
		beforePos: 'center 18%',
		afterPos: 'center 8%',
		commonsUrl:
			'https://commons.wikimedia.org/wiki/File:Jeremy_Strong_at_%22The_Apprentice%22_in_NYC_01.jpg',
		uploadStatus: 'uploaded',
		articleUsageStatus: 'formerly-lead',
		sourceCredit: 'Jay Dixit',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		name: 'Vanessa Kirby',
		beforeImage: vanessaBeforeImg,
		afterImage: vanessaAfterImg,
		article: 'https://en.wikipedia.org/wiki/Vanessa_Kirby',
		event: 'Toronto International Film Festival 2024',
		beforeSource: 'Wikipedia portrait, 2018',
		afterSource: 'Jay Dixit, TIFF 2024',
		beforePos: 'center 20%',
		afterPos: 'center top',
		commonsUrl:
			'https://commons.wikimedia.org/wiki/File:Vanessa_Kirby_at_the_2024_Toronto_International_Film_Festival_08_(Cropped).jpg',
		uploadStatus: 'uploaded',
		articleUsageStatus: 'lead',
		sourceCredit: 'Jay Dixit',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		name: 'John Hopfield',
		beforeImage: johnBeforeImg,
		afterImage: johnAfterImg,
		article: 'https://en.wikipedia.org/wiki/John_Hopfield',
		event: 'Nobel Prize Lectures, Stockholm 2024',
		beforeSource: 'Wikipedia portrait, 2016',
		afterSource: 'Jay Dixit, Nobel Lectures 2024',
		beforePos: 'center 18%',
		afterPos: 'center 15%',
		commonsUrl:
			'https://commons.wikimedia.org/wiki/File:John_J._Hopfield_delivering_his_lecture_at_the_2024_Nobel_Prize_Lectures_in_Stockholm.jpg',
		uploadStatus: 'uploaded',
		articleUsageStatus: 'lead',
		sourceCredit: 'Jay Dixit',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		name: 'Conan O’Brien',
		beforeImage: conanBeforeImg,
		afterImage: conanAfterImg,
		article: 'https://en.wikipedia.org/wiki/Conan_O%27Brien',
		event: 'South by Southwest 2024',
		beforeSource: 'Previous Wikipedia portrait',
		afterSource: 'Jay Dixit, SXSW 2024',
		beforePos: 'center 18%',
		afterPos: 'center 12%',
		uploadStatus: 'uploaded',
		articleUsageStatus: 'formerly-lead',
		sourceCredit: 'Jay Dixit',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		name: 'Sydney Sweeney',
		beforeImage: sydneyBeforeImg,
		afterImage: sydneyAfterImg,
		article: 'https://en.wikipedia.org/wiki/Sydney_Sweeney',
		event: 'Toronto International Film Festival 2024',
		beforeSource: 'Glenn Francis, 2019',
		afterSource: 'Jay Dixit, TIFF 2024',
		beforePos: 'center 18%',
		afterPos: 'center top',
		commonsUrl:
			'https://commons.wikimedia.org/wiki/File:Sydney_Sweeney_at_the_2024_Toronto_International_Film_Festival_01_(3x4_cropped_and_rotated).jpg',
		uploadStatus: 'uploaded',
		articleUsageStatus: 'lead',
		sourceCredit: 'Jay Dixit',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		name: 'Lisa Gilroy',
		beforeImage: lisaBeforeImg,
		afterImage: lisaAfterImg,
		article: 'https://en.wikipedia.org/wiki/Lisa_Gilroy',
		event: 'SXSW 2025',
		beforeSource: 'The Beaverton, 2019',
		afterSource: 'Jay Dixit, SXSW 2025',
		beforePos: 'center 18%',
		afterPos: 'center 18%',
		commonsUrl: 'https://commons.wikimedia.org/wiki/File:Lisa_Gilroy_at_SXSW_in_2025.jpg',
		uploadStatus: 'uploaded',
		articleUsageStatus: 'lead',
		sourceCredit: 'Jay Dixit',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
	},
	{
		name: 'Sebastian Stan',
		beforeImage: sebastianBeforeImg,
		afterImage: sebastianAfterImg,
		article: 'https://en.wikipedia.org/wiki/Sebastian_Stan',
		event: 'The Apprentice premiere, New York City 2024',
		beforeSource: 'Gage Skidmore, San Diego Comic-Con 2019',
		afterSource: 'Jay Dixit, New York City 2024',
		beforePos: 'center 16%',
		afterPos: 'center 15%',
		commonsUrl:
			'https://commons.wikimedia.org/wiki/File:Sebastian_Stan_at_%22The_Apprentice%22_in_NYC_03.jpg',
		uploadStatus: 'uploaded',
		articleUsageStatus: 'unknown',
		sourceCredit: 'Jay Dixit',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
	{
		name: 'Fondazione Prada, Milan',
		beforeImage: fondazionePradaBeforeImg,
		afterImage: fondazionePradaAfterImg,
		article: 'https://en.wikipedia.org/wiki/Fondazione_Prada',
		event: 'Milan, 2025',
		beforeSource: 'Sailko, Milan 2015',
		afterSource: 'Jay Dixit, Milan 2025',
		beforePos: 'center center',
		afterPos: 'center center',
		commonsUrl: 'https://commons.wikimedia.org/wiki/File:Fondazione_Prada,_Milan.jpg',
		uploadStatus: 'uploaded',
		articleUsageStatus: 'unknown',
		sourceCredit: 'Jay Dixit',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
	},
	{
		name: 'Zach Cherry',
		beforeImage: zachBeforeImg,
		afterImage: zachAfterImg,
		article: 'https://en.wikipedia.org/wiki/Zach_Cherry',
		event: 'Toronto International Film Festival 2026',
		beforeSource: 'Previous Wikipedia portrait',
		afterSource: 'Jay Dixit, TIFF 2026',
		beforePos: 'center top',
		afterPos: 'center top',
		sourceCredit: 'Jay Dixit',
	},
	{
		name: 'Anna Kendrick',
		beforeImage: annaBeforeImg,
		afterImage: annaAfterImg,
		article: 'https://en.wikipedia.org/wiki/Anna_Kendrick',
		event: 'Toronto International Film Festival 2026',
		beforeSource: 'Previous Wikipedia portrait',
		afterSource: 'Jay Dixit, TIFF 2026',
		beforePos: 'center top',
		afterPos: 'center top',
		sourceCredit: 'Jay Dixit',
	},
	{
		name: 'Issa Rae',
		beforeImage: issaBeforeImg,
		afterImage: issaAfterImg,
		article: 'https://en.wikipedia.org/wiki/Issa_Rae',
		event: 'Toronto International Film Festival 2026',
		beforeSource: 'Previous Wikipedia portrait',
		afterSource: 'Jay Dixit, TIFF 2026',
		beforePos: 'center top',
		afterPos: 'center top',
		sourceCredit: 'Jay Dixit',
	},
	{
		name: 'Seth Rogen',
		beforeImage: sethBeforeImg,
		afterImage: sethAfterImg,
		article: 'https://en.wikipedia.org/wiki/Seth_Rogen',
		event: 'Toronto International Film Festival 2026',
		beforeSource: 'Previous Wikipedia portrait',
		afterSource: 'Jay Dixit, TIFF 2026',
		beforePos: 'center top',
		afterPos: 'center top',
		sourceCredit: 'Jay Dixit',
	},
	{
		name: 'Rick Hansen',
		beforeImage: rickBeforeImg,
		afterImage: rickAfterImg,
		article: 'https://en.wikipedia.org/wiki/Rick_Hansen',
		event: 'Toronto International Film Festival 2026',
		beforeSource: 'Previous Wikipedia portrait',
		afterSource: 'Jay Dixit, TIFF 2026',
		beforePos: 'center top',
		afterPos: 'center top',
		sourceCredit: 'Jay Dixit',
	},
	{
		name: 'Emma Stone',
		beforeImage: emmaBeforeImg,
		afterImage: emmaAfterImg,
		article: 'https://en.wikipedia.org/wiki/Emma_Stone',
		event: 'New York Film Festival 2024',
		beforeSource: 'Previous Wikipedia portrait',
		afterSource: 'Jay Dixit, NYFF 2024',
		beforePos: 'center top',
		afterPos: 'center top',
		beforeCommonsUrl:
			'https://commons.wikimedia.org/wiki/File:Emma_Stone_at_the_2025_Venice_Film_Festival-6313_(cropped).jpg',
		beforeLicense: 'CC BY-SA 4.0',
		beforeLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
		commonsUrl:
			'https://commons.wikimedia.org/wiki/File:Emma_Stone_at_the_New_York_Film_Festival,_2024_-_photographed_by_Jay_Dixit_-_05923.jpg',
		uploadStatus: 'uploaded',
		articleUsageStatus: 'lead',
		sourceCredit: 'Jay Dixit',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
];
