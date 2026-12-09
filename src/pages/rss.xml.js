import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { withBase } from '../lib/url';

export async function GET(context) {
  const notas = (await getCollection('notas', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: 'studylog - Kaique Ramos',
    description: 'Anotações públicas de estudo sobre engenharia de software, IA, papers e sistemas.',
    site: new URL(import.meta.env.BASE_URL, context.site),
    items: notas.map((nota) => ({
      title: nota.data.title,
      pubDate: nota.data.date,
      description: nota.data.summary,
      link: withBase(`/notas/${nota.id}/`),
    })),
  });
}
