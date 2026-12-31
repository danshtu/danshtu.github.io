import { getCollection } from "astro:content";

export async function getPosts() {
  return (await getCollection("blog"))
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  return (await getCollection("projects"))
    .filter((project) => !project.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Newest first. A job without a start date counts as current.
export async function getWork() {
  const start = (date?: Date) => date?.valueOf() ?? Infinity;
  return (await getCollection("work")).sort((a, b) => {
    const [x, y] = [start(a.data.dateStart), start(b.data.dateStart)];
    return x === y ? 0 : y - x;
  });
}
