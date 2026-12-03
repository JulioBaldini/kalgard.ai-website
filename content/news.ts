// News shown in the Company section, newest first. `date` is ISO
// (YYYY-MM-DD); `href` is optional. An entry whose date or title is still
// 'TODO' is not shown, and the News block stays hidden until at least one
// entry is filled in.

export type NewsItem = { date: string; title: string; href?: string }

export const NEWS: NewsItem[] = [
  { date: 'TODO', title: 'TODO' },
  { date: 'TODO', title: 'TODO' },
]

export const isReady = (n: NewsItem) => n.date !== 'TODO' && n.title !== 'TODO'
