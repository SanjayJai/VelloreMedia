import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { notFound } from 'next/navigation';

const getMarkDownContent = (folder: string, slug: string) => {
  const safeSlug = path.basename(slug);
  const file = path.join(folder, `${safeSlug}.md`);
  if (!fs.existsSync(file)) {
    notFound();
  }
  const content = fs.readFileSync(file, 'utf8');
  return matter(content);
};

export default getMarkDownContent;
