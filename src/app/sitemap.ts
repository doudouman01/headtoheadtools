import type { MetadataRoute } from "next";
import { sectors } from "@/lib/sectors";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.headtoheadtools.com";
  const now = new Date().toISOString();
  const locales = ["", "/fr", "/es", "/pt"];

  const staticPages: MetadataRoute.Sitemap = locales.flatMap((prefix) => [
    { url: `${base}${prefix || "/"}`, lastModified: now, changeFrequency: "weekly" as const, priority: prefix ? 0.9 : 1 },
    ...(prefix === "" ? [
      { url: `${base}/about`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 },
      { url: `${base}/disclosure`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 },
    ] : []),
  ]);

  const sectorPages: MetadataRoute.Sitemap = locales.flatMap((prefix) =>
    sectors.map((sector) => ({
      url: `${base}${prefix}/${sector.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: prefix ? 0.8 : 0.9,
    }))
  );

  // All comparison articles
  const articles: MetadataRoute.Sitemap = [
    { url: `${base}/restaurants/toast-vs-square`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/salons/vagaro-vs-fresha`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/coaches/honeybook-vs-dubsado`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/real-estate/follow-up-boss-vs-kvcore`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/freelancers/freshbooks-vs-wave`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/dentists/dentrix-vs-open-dental`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/pic-time-vs-shootproof`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/pixieset-vs-pic-time`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/honeybook-vs-studio-ninja`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/shootproof-vs-pixieset`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/smugmug-vs-shootproof`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/lightroom-vs-capture-one`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/cloudspot-vs-pic-time`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/dubsado-vs-honeybook`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/aftershoot-vs-imagen`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/sprout-studio-vs-honeybook`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photographers/pixellu-vs-pic-time`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/fitness/mindbody-vs-gymdesk`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/ecommerce/klaviyo-vs-omnisend`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    // New articles — December 2026
    { url: `${base}/restaurants/toast-vs-touchbistro`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/restaurants/square-vs-clover`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/salons/booksy-vs-vagaro`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/salons/glossgenius-vs-fresha`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/coaches/simplepractice-vs-practice-better`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/coaches/paperbell-vs-coachaccountable`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/real-estate/liondesk-vs-wise-agent`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/real-estate/chime-vs-sierra-interactive`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/freelancers/bonsai-vs-honeybook`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/freelancers/quickbooks-vs-xero`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/dentists/carestack-vs-curve-dental`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/dentists/eaglesoft-vs-dentrix`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/fitness/mindbody-vs-wellnessliving`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/fitness/zen-planner-vs-glofox`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/ecommerce/klaviyo-vs-mailchimp`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/ecommerce/yotpo-vs-judgeme`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    // New sectors — December 2026 expansion
    { url: `${base}/email-marketing/activecampaign-vs-mailchimp`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/project-management/asana-vs-monday`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/accounting/quickbooks-vs-xero`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/online-courses/teachable-vs-thinkific`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/crm/hubspot-vs-pipedrive`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/legal/clio-vs-practicepanther`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/field-service/housecall-pro-vs-jobber`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/property-management/buildium-vs-appfolio`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/website-builders/webflow-vs-squarespace`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/helpdesk/zendesk-vs-freshdesk`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/hr-payroll/gusto-vs-adp`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/ai-seo-tools/semrush-vs-ahrefs`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    // Wave 2 — December 2026 expansion
    { url: `${base}/social-media/buffer-vs-hootsuite`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/scheduling/calendly-vs-acuity`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/video-podcast/descript-vs-riverside`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/cybersecurity/nordvpn-vs-surfshark`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/automation/zapier-vs-make`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/inventory/cin7-vs-zoho-inventory`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/design-tools/canva-vs-figma`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/esignature/docusign-vs-pandadoc`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/lms-training/talentlms-vs-docebo`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/telehealth/simplepractice-vs-therapynotes`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/password-managers/1password-vs-lastpass`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/cloud-storage/google-drive-vs-dropbox`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  return [...staticPages, ...sectorPages, ...articles];
}
