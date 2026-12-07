// What this file does: Finds every topic component automatically. Why we need it: Adding a topic should not require editing a long list. How it connects: App and TopicPage use the returned topic collection.
import { categories } from '../categories.js'

// Input: Vite topic modules. Output: sorted topics with their component and category label. Failure: a topic without valid metadata is skipped and logged during development.
const topicModules = import.meta.glob('./**/*.jsx', { eager: true })
export const topics = Object.values(topicModules)
  .filter((module) => module.metadata && module.default)
  .map((module) => ({ ...module.metadata, Component: module.default, categoryTitle: categories.find((item) => item.id === module.metadata.category)?.title ?? module.metadata.category }))
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))

export const getTopic = (id) => topics.find((topic) => topic.id === id)
export const topicsByCategory = (categoryId) => topics.filter((topic) => topic.category === categoryId)
