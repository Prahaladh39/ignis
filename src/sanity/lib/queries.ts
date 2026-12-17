import { client } from "./client";

// ============================================================================
// 1. HOME PAGE
// ============================================================================
export interface HomePageData {
  heroBadge?: string;
  heroHeadline?: string;
  heroLeadText?: string;
  heroPrimaryCtaText?: string;
  heroPrimaryCtaLink?: string;
  heroSecondaryCtaText?: string;
  heroSecondaryCtaLink?: string;
  stat1Value?: string;
  stat1Label?: string;
  stat2Value?: string;
  stat2Label?: string;
  stat3Value?: string;
  stat3Label?: string;
  stat4Value?: string;
  stat4Label?: string;
  futureActionHeading?: string;
  futureActionSubheading?: string;
  futureActionParagraph1?: string;
  futureActionParagraph2?: string;
  uspHeading?: string;
  uspSubheading?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaButtonText?: string;
}

export async function getHomePageData(): Promise<HomePageData | null> {
  try {
    const data = await client.fetch<HomePageData>(
      `*[_type == "homePage"][0]`,
      {},
      { next: { revalidate: 60 } }
    );
    return data || null;
  } catch (err) {
    console.error("Notice: Using fallback home page data:", err);
    return null;
  }
}

// ============================================================================
// 2. ABOUT US PAGE
// ============================================================================
export interface AboutPageData {
  pageHeading?: string;
  pageTagline?: string;
  visionHeading?: string;
  visionText?: string;
  missionHeading?: string;
  missionPoint1?: string;
  missionPoint2?: string;
  missionPoint3?: string;
  problemTitle?: string;
  problemText1?: string;
  problemText2?: string;
  solutionTitle?: string;
  solutionText1?: string;
  solutionText2?: string;
  prioritiesHeading?: string;
  prioritiesSubheading?: string;
  storyHeading?: string;
  storySubtitle?: string;
  storyParagraph1?: string;
  storyParagraph2?: string;
}

export async function getAboutPageData(): Promise<AboutPageData | null> {
  try {
    const data = await client.fetch<AboutPageData>(
      `*[_type == "aboutPage"][0]`,
      {},
      { next: { revalidate: 60 } }
    );
    return data || null;
  } catch (err) {
    console.error("Notice: Using fallback about page data:", err);
    return null;
  }
}

// ============================================================================
// 3. TEAM PAGE (HEADER)
// ============================================================================
export interface TeamPageHeaderData {
  heading?: string;
  subheading?: string;
  seoDescription?: string;
}

export async function getTeamPageHeaderData(): Promise<TeamPageHeaderData | null> {
  try {
    const data = await client.fetch<TeamPageHeaderData>(
      `*[_type == "teamPage"][0]`,
      {},
      { next: { revalidate: 60 } }
    );
    return data || null;
  } catch (err) {
    console.error("Notice: Using fallback team header data:", err);
    return null;
  }
}

// ============================================================================
// 4. FOR SCHOOLS PAGE
// ============================================================================
export interface ForSchoolsPageData {
  heroTitle?: string;
  heroSubtitle?: string;
  elslHeading?: string;
  elslBadge?: string;
  elslParagraph1?: string;
  elslParagraph2?: string;
  stemHeading?: string;
  stemDescription?: string;
  careerHeading?: string;
  careerDescription?: string;
  inquiryHeading?: string;
  inquirySubtitle?: string;
}

export async function getForSchoolsPageData(): Promise<ForSchoolsPageData | null> {
  try {
    const data = await client.fetch<ForSchoolsPageData>(
      `*[_type == "forSchoolsPage"][0]`,
      {},
      { next: { revalidate: 60 } }
    );
    return data || null;
  } catch (err) {
    console.error("Notice: Using fallback for-schools data:", err);
    return null;
  }
}

// ============================================================================
// 5. IMPACT PAGE
// ============================================================================
export interface ImpactPageData {
  heroTitle?: string;
  heroSubtitle?: string;
  stat1Number?: string;
  stat1Label?: string;
  stat2Number?: string;
  stat2Label?: string;
  stat3Number?: string;
  stat3Label?: string;
  stat4Number?: string;
  stat4Label?: string;
  outcomesTitle?: string;
  outcomesParagraph?: string;
}

export async function getImpactPageData(): Promise<ImpactPageData | null> {
  try {
    const data = await client.fetch<ImpactPageData>(
      `*[_type == "impactPage"][0]`,
      {},
      { next: { revalidate: 60 } }
    );
    return data || null;
  } catch (err) {
    console.error("Notice: Using fallback impact data:", err);
    return null;
  }
}

// ============================================================================
// 6. CSR SUPPORT PAGE
// ============================================================================
export interface CsrPageData {
  heroTitle?: string;
  heroSubtitle?: string;
  fellowsHeading?: string;
  fellowsDescription?: string;
  girlsHeading?: string;
  girlsDescription?: string;
  researchHeading?: string;
  researchDescription?: string;
  ctaTitle?: string;
  ctaDescription?: string;
}

export async function getCsrPageData(): Promise<CsrPageData | null> {
  try {
    const data = await client.fetch<CsrPageData>(
      `*[_type == "csrPage"][0]`,
      {},
      { next: { revalidate: 60 } }
    );
    return data || null;
  } catch (err) {
    console.error("Notice: Using fallback CSR page data:", err);
    return null;
  }
}

// ============================================================================
// 7. SITE SETTINGS & FOOTER
// ============================================================================
export interface SiteSettingsData {
  siteName?: string;
  tagline?: string;
  contactEmail?: string;
  contactPhone?: string;
  officeAddress?: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  youtubeUrl?: string;
  facebookUrl?: string;
  footerCopyright?: string;
}

export async function getSiteSettingsData(): Promise<SiteSettingsData | null> {
  try {
    const data = await client.fetch<SiteSettingsData>(
      `*[_type == "siteSettings"][0]`,
      {},
      { next: { revalidate: 60 } }
    );
    return data || null;
  } catch (err) {
    console.error("Notice: Using fallback site settings data:", err);
    return null;
  }
}

