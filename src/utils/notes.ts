import { getCollection } from 'astro:content';

export async function getNotes() {
	const notes = await getCollection('notes');
	return notes.sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
}
