// What this file does: Lists the learning categories shown in navigation. Why we need it: A new category needs one entry here and a matching content folder. How it connects: registry.js uses its slugs to group topic files.
export const categories = [
  { id: 'html', title: 'HTML', description: 'Structure web pages with semantic, accessible HTML.' },
  { id: 'css', title: 'CSS', description: 'Style responsive layouts, typography, and interactions.' },
  { id: 'react', title: 'React', description: 'Build interfaces with components' },
  { id: 'javascript', title: 'JavaScript', description: 'Learn the language of the web' },
]
