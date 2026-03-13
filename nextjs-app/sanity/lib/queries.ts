import { groq } from "next-sanity";

/* ── Person ── */

export const personLayoutQuery = groq`
  *[_type == "person"][0] {
    name,
    socials[] { label, url, newTab }
  }
`;

export const personQuery = groq`
  *[_type == "person"][0] {
    name,
    roles,
    bio,
    avatar,
    socials[] { label, url, newTab }
  }
`;

/* ── Settings ── */

export const settingsQuery = groq`
  *[_type == "settings"][0] {
    siteTitle,
    siteDescription,
    ogImage,
    footerText,
    email
  }
`;

/* ── Projects ── */

export const projectsQuery = groq`
  *[_type == "project" && defined(publishedAt)] | order(publishedAt desc) {
    _id, title, slug, excerpt, coverImage, tags, publishedAt, featured
  }
`;

export const featuredProjectsQuery = groq`
  *[_type == "project" && featured == true && defined(publishedAt)] | order(publishedAt desc) {
    _id, title, slug, excerpt, coverImage, tags
  }
`;

export const projectSlugsQuery = groq`
  *[_type == "project" && defined(slug.current) && defined(publishedAt)][].slug.current
`;

export const projectSitemapQuery = groq`
  *[_type == "project" && defined(slug.current) && defined(publishedAt)] {
    "slug": slug.current, publishedAt, _updatedAt
  }
`;

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id, title, slug, excerpt, coverImage, tags, body,
    liveUrl, repoUrl, publishedAt, _updatedAt,
    "prev": *[_type == "project" && defined(publishedAt) && publishedAt < ^.publishedAt] | order(publishedAt desc)[0] {
      title, "slug": slug.current
    },
    "next": *[_type == "project" && defined(publishedAt) && publishedAt > ^.publishedAt] | order(publishedAt asc)[0] {
      title, "slug": slug.current
    }
  }
`;
