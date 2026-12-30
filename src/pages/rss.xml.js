import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getNotes } from '../utils/notes';

export async function GET(context) {
	const notes = await getNotes();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: notes.map((note) => ({
			...note.data,
			link: `/notes/${note.id}/`,
		})),
	});
}
