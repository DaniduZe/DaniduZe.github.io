import { CAPABILITY_STACKS, HARDWARE_LAYER_NODES, SIGNAL_PATH_STEPS } from '../data/capabilities';
import { FAQ_ITEMS } from '../data/faq';
import { HERO_STATS, MARQUEE_STACK, PROFILE, SITE_URL } from '../data/profile';
import { PROJECTS, getProjectPath, type ProjectItem } from '../data/projects';
import { TIMELINE_ENTRIES } from '../data/timeline';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function getAllKnownTopics(): string[] {
  const all = [
    ...MARQUEE_STACK,
    ...CAPABILITY_STACKS.hardware,
    ...CAPABILITY_STACKS.firmware,
    ...CAPABILITY_STACKS.robotics,
    ...CAPABILITY_STACKS.ai,
    ...CAPABILITY_STACKS.software,
  ];
  return Array.from(new Set(all));
}

function buildPersonNode() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: PROFILE.name,
    alternateName: [PROFILE.fullName, 'DaniduZe', PROFILE.handle],
    jobTitle: 'Software, IoT, Robotics & AI Engineer',
    description: PROFILE.summary,
    url: `${SITE_URL}/`,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phoneRaw,
    image: `${SITE_URL}/og-card.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ginigathhena',
      addressRegion: 'Central Province',
      addressCountry: 'LK',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'SLTC (Sri Lanka Technological Campus)',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'National Institute of Business Management (NIBM - Sri Lanka)',
      },
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'Independent Freelance Engineering',
    },
    affiliation: [
      {
        '@type': 'Organization',
        name: 'OREL Corporation',
      },
    ],
    knowsAbout: getAllKnownTopics(),
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl, PROFILE.mediumUrl],
  };
}

function buildProjectSchemaNode(project: ProjectItem, position?: number) {
  const canonicalUrl = `${SITE_URL}${getProjectPath(project.id)}`;
  const imageUrl = project.drawerImage
    ? `${SITE_URL}${project.drawerImage}`
    : `${SITE_URL}/og-card.png`;

  return {
    '@type': 'SoftwareSourceCode',
    ...(position !== undefined ? { position } : {}),
    '@id': `${canonicalUrl}#software`,
    name: project.title,
    url: canonicalUrl,
    description: project.overview,
    abstract: project.summary,
    codeRepository: project.githubUrl,
    programmingLanguage: project.stack,
    keywords: [project.tagLine, ...project.categories, ...project.stack].join(', '),
    dateCreated: project.year,
    image: imageUrl,
    author: { '@id': `${SITE_URL}/#person` },
    ...(project.secondaryLink ? { sameAs: [project.secondaryLink.url] } : {}),
  };
}

export function buildHomeHead(buildDate: string): string {
  const title = 'Danidu Sennath — Software, IoT, Robotics & AI Engineer (Sri Lanka)';
  const description =
    'Portfolio of Danidu Sennath Kawudupitiya — Software, IoT, Embedded Systems, Autonomous Robotics & AI Engineer in Sri Lanka. Explore ESP32, FreeRTOS, LiDAR & full-stack case studies.';
  const canonical = `${SITE_URL}/`;
  const ogImage = `${SITE_URL}/og-card.png`;
  const ogAlt = 'Danidu Sennath — Hardware to Cloud to AI Engineering Portfolio';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: canonical,
        name: `${PROFILE.name} — Engineering Portfolio`,
        description,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: canonical,
        name: title,
        dateModified: buildDate,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
      },
      buildPersonNode(),
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: 'Engineering Case Studies by Danidu Sennath',
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}${getProjectPath(project.id)}`,
          item: buildProjectSchemaNode(project),
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="author" content="${escapeHtml(PROFILE.fullName)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<link rel="preload" as="image" href="/portrait-head.png" media="(min-width: 1024px)" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${escapeHtml(PROFILE.name)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(ogAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(ogAlt)}" />`,
    `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`,
  ].join('\n    ');
}

export function buildProjectHead(project: ProjectItem): string {
  const title = `${project.title} — Case Study | ${PROFILE.name}`;
  const description = project.overview;
  const canonical = `${SITE_URL}${getProjectPath(project.id)}`;

  const hasLandscapeDrawerImage =
    Boolean(project.drawerImage) &&
    Boolean(project.drawerImageWidth) &&
    Boolean(project.drawerImageHeight) &&
    (project.drawerImageWidth ?? 0) > (project.drawerImageHeight ?? 0);

  const ogImage = hasLandscapeDrawerImage
    ? `${SITE_URL}${project.drawerImage}`
    : `${SITE_URL}/og-card.png`;
  const ogWidth = hasLandscapeDrawerImage ? String(project.drawerImageWidth) : '1200';
  const ogHeight = hasLandscapeDrawerImage ? String(project.drawerImageHeight) : '630';
  const ogAlt = project.drawerImageCaption ?? `${project.title} — ${project.tagLine}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildPersonNode(),
      buildProjectSchemaNode(project),
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: `${SITE_URL}/#work`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: canonical,
          },
        ],
      },
    ],
  };

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="author" content="${escapeHtml(PROFILE.fullName)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="${escapeHtml(PROFILE.name)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:image:width" content="${ogWidth}" />`,
    `<meta property="og:image:height" content="${ogHeight}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(ogAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(ogAlt)}" />`,
    `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`,
  ].join('\n    ');
}

export function generateLlmsTxt(): string {
  const expStat = HERO_STATS.find((s) => s.label === 'engineering experience')?.value ?? '3y 6m';
  const lines: string[] = [
    `# ${PROFILE.fullName}`,
    '',
    `> ${PROFILE.tagline} ${PROFILE.summary}`,
    '',
    '## Profile',
    `- **Name:** ${PROFILE.fullName} (${PROFILE.name})`,
    '- **Role:** Software, IoT, Robotics & AI Engineer',
    `- **Location:** ${PROFILE.location} (${PROFILE.timezone})`,
    `- **Experience:** ${expStat} across freelance engineering and IoT product development at OREL Corporation`,
    `- **Education:** BTech in Electronics (SLTC, Feb 2025 – Jan 2029); HND & Diploma in Software Engineering (NIBM - Sri Lanka)`,
    `- **Availability:** ${PROFILE.availability} — ${PROFILE.collaborationNote}`,
    '',
    '## Engineering Capabilities (L1–L5)',
    `- **L1 · Electronics & Hardware:** ${CAPABILITY_STACKS.hardware.join(', ')}`,
    `- **L2 · Embedded & IoT Systems:** ${CAPABILITY_STACKS.firmware.join(', ')}`,
    `- **L3 · Robotics:** ${CAPABILITY_STACKS.robotics.join(', ')}`,
    `- **L4 · Full-Stack, Mobile & Cloud:** ${CAPABILITY_STACKS.software.join(', ')}`,
    `- **L5 · AI Development:** ${CAPABILITY_STACKS.ai.join(', ')}`,
    '',
    '## Case Studies',
    ...PROJECTS.map(
      (p) =>
        `- [${p.code} · ${p.title}](${SITE_URL}${getProjectPath(p.id)}): ${p.summary} ([GitHub](${p.githubUrl}))`
    ),
    '',
    '## Contact & Profiles',
    `- **Website:** ${SITE_URL}/`,
    `- **Full Technical Context:** ${SITE_URL}/llms-full.txt`,
    `- **Resume PDF:** ${SITE_URL}${PROFILE.resumeUrl}`,
    `- **Email:** ${PROFILE.email}`,
    `- **GitHub:** ${PROFILE.githubUrl}`,
    `- **LinkedIn:** ${PROFILE.linkedinUrl}`,
    `- **Medium:** ${PROFILE.mediumUrl}`,
    '',
  ];

  return lines.join('\n');
}

export function generateLlmsFullTxt(): string {
  const expStat = HERO_STATS.find((s) => s.label === 'engineering experience')?.value ?? '3y 6m';
  const sections: string[] = [
    `# ${PROFILE.fullName} — Complete Engineering Portfolio`,
    '',
    `> ${PROFILE.tagline} ${PROFILE.summary}`,
    '',
    `- **Canonical URL:** ${SITE_URL}/`,
    `- **Location:** ${PROFILE.location} (${PROFILE.timezone})`,
    `- **Experience:** ${expStat}`,
    `- **Public Repositories:** 20 (${PROFILE.githubUrl})`,
    `- **Email:** ${PROFILE.email}`,
    `- **Phone / WhatsApp:** ${PROFILE.phoneDisplay} (${PROFILE.whatsappUrl})`,
    `- **LinkedIn:** ${PROFILE.linkedinUrl}`,
    `- **Medium:** ${PROFILE.mediumUrl}`,
    `- **Resume PDF:** ${SITE_URL}${PROFILE.resumeUrl}`,
    '',
    '## Signal Path & Hardware Architecture',
    `End-to-end signal path: ${SIGNAL_PATH_STEPS.map((s) => `${s.stage} (${s.layer})`).join(' → ')}`,
    '',
    'Hardware stack layers:',
    ...HARDWARE_LAYER_NODES.map((n) => `- ${n.label} (${n.role})`),
    '',
    '## Engineering Capabilities (L1–L5)',
    `- **L1 · Hardware:** ${CAPABILITY_STACKS.hardware.join(', ')}`,
    `- **L2 · Firmware & IoT:** ${CAPABILITY_STACKS.firmware.join(', ')}`,
    `- **L3 · Robotics:** ${CAPABILITY_STACKS.robotics.join(', ')}`,
    `- **L4 · Software, Mobile & Cloud:** ${CAPABILITY_STACKS.software.join(', ')}`,
    `- **L5 · AI Development:** ${CAPABILITY_STACKS.ai.join(', ')}`,
    '',
    '## Detailed Project Case Studies',
  ];

  for (const p of PROJECTS) {
    sections.push(
      '',
      `### ${p.code} · ${p.title} (${p.year})`,
      `- **Case Study URL:** ${SITE_URL}${getProjectPath(p.id)}`,
      `- **Categories:** ${p.categories.join(', ')}`,
      `- **GitHub:** ${p.githubUrl}`,
      ...(p.secondaryLink ? [`- **${p.secondaryLink.label}:** ${p.secondaryLink.url}`] : []),
      '',
      p.overview,
      '',
      '**Measured Metrics:**',
      ...p.metrics.map((m) => `- ${m.value} — ${m.label}`),
      '',
      '**System Architecture:**',
      ...p.architecture.map((stage) => `- ${stage.stage}: ${stage.nodes.join(' → ')}`),
      '',
      '**Engineering Highlights:**',
      ...p.highlights.map((h) => `- ${h}`),
      '',
      `**Stack:** ${p.stack.join(', ')}`
    );
  }

  sections.push('', '## Experience & Education Timeline');
  for (const entry of TIMELINE_ENTRIES) {
    sections.push(
      `- **[${entry.kind}] ${entry.dateRange}** — ${entry.title} at ${entry.organization}${entry.badge ? ` (${entry.badge})` : ''}`
    );
  }

  sections.push('', '## Frequently Asked Questions');
  for (const item of FAQ_ITEMS) {
    sections.push('', `### ${item.question}`, item.answer);
  }

  sections.push('');
  return sections.join('\n');
}

export function generateSitemapXml(lastmod: string): string {
  const urls: Array<{ loc: string; changefreq: string; priority: string }> = [
    { loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
    ...PROJECTS.map((p) => ({
      loc: `${SITE_URL}${getProjectPath(p.id)}`,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    {
      loc: `${SITE_URL}${PROFILE.resumeUrl}`,
      changefreq: 'monthly',
      priority: '0.6',
    },
  ];

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${escapeHtml(lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}
