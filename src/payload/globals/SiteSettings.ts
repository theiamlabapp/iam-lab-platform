import { revalidatePath, revalidateTag } from "next/cache";
import type { GlobalConfig } from "payload";
import { isAdminAccess } from "../access/roles";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Global Site Settings",
  admin: {
    group: "Administration",
    hideAPIURL: true,
    description:
      "Manage brand logos, navigation menu items, contact details, global presence, external links, and contact spam protection.",
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidateTag("cms-content", { expire: 0 });
          revalidatePath("/", "layout");
          revalidatePath("/");
          revalidatePath("/for-organisations");
          revalidatePath("/for-professionals");
          revalidatePath("/books");
          revalidatePath("/talent-and-partnerships");
          revalidatePath("/about");
          revalidatePath("/contact");
        } catch {
          // ignore outside HTTP request
        }
      },
    ],
  },
  access: {
    read: () => true,
    update: isAdminAccess,
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Brand Identity & Navigation",
          description: "Core company naming, brand logos, header action button, and website navigation links.",
          fields: [
            {
              name: "companyName",
              type: "text",
              required: true,
              defaultValue: "The IAM Lab",
              label: "Company / Brand Name",
            },
            {
              name: "tagline",
              type: "text",
              defaultValue:
                "Secure identities. Simplify access. Strengthen your business.",
              label: "Official Brand Tagline",
            },
            {
              name: "logoDarkUrl",
              type: "text",
              defaultValue: "/brand/the-iam-lab-logo-dark.png",
              label: "Header Logo (Dark Variant for White Surfaces)",
              admin: {
                components: {
                  Field: "/src/payload/components/MediaSelectorField#MediaSelectorField",
                },
              },
            },
            {
              name: "logoLightUrl",
              type: "text",
              defaultValue: "/brand/the-iam-lab-logo-light.png",
              label: "Footer Logo (Light Variant for Dark Backgrounds)",
              admin: {
                components: {
                  Field: "/src/payload/components/MediaSelectorField#MediaSelectorField",
                },
              },
            },
            {
              name: "headerCtaLabel",
              type: "text",
              defaultValue: "Talk to us",
              label: "Header Primary CTA Button Text",
            },
            {
              name: "footerCopyrightSuffix",
              type: "text",
              defaultValue: "Working internationally from the United Kingdom and Nigeria.",
              label: "Footer Copyright Suffix Text",
            },
            {
              name: "navLinks",
              type: "json",
              defaultValue: [
                { label: "For Organisations", href: "/for-organisations", visible: true },
                { label: "For Professionals", href: "/for-professionals", visible: true },
                { label: "Books", href: "/books", visible: true },
                { label: "Talent and Partnerships", href: "/talent-and-partnerships", visible: true },
                { label: "About", href: "/about", visible: true },
              ],
              label: "Website Navigation Menu",
              admin: {
                components: {
                  Field: "/src/payload/components/NavLinksVisualEditor#NavLinksVisualEditor",
                },
              },
            },
          ],
        },
        {
          label: "Contact & Office",
          description:
            "Displayed on the Contact page, Footer, and outbound emails.",
          fields: [
            {
              name: "officialEmail",
              type: "email",
              required: true,
              defaultValue: "info@theiamlab.com",
              label: "Official Business Email",
            },
            {
              name: "phone",
              type: "text",
              defaultValue: "+44 7780 292398",
              label: "UK Telephone / Contact Number",
            },
            {
              name: "whatsappNumber",
              type: "text",
              defaultValue: "+234 803 865 2760",
              label: "Official WhatsApp Number (International Format)",
            },
            {
              name: "location",
              type: "text",
              defaultValue: "United Kingdom · Nigeria · Online Worldwide",
              label: "Operating Presence",
            },
            {
              name: "address",
              type: "text",
              defaultValue: "United Kingdom · Nigeria · Online Worldwide",
              label: "Regional Location Label",
            },
            {
              name: "mapEmbedUrl",
              type: "text",
              defaultValue: "",
              label: "Optional Map Embed URL (Unused on simplified Contact page)",
            },
          ],
        },
        {
          label: "External Channels",
          description:
            "Manage your Selar store and public social media links. Only enabled platforms with a valid URL appear in the Footer and Contact page.",
          fields: [
            {
              name: "selarStoreUrl",
              type: "text",
              required: true,
              defaultValue: "https://selar.com/m/TheIAMLab",
              label: "Official Selar Bookstore URL",
            },
            {
              name: "instagramUrl",
              type: "text",
              label: "Instagram Profile URL",
              admin: {
                placeholder: "https://www.instagram.com/theiamlab",
                components: {
                  Field: "/src/payload/components/SocialChannelField#SocialChannelField",
                },
              },
            },
            {
              name: "showInstagram",
              type: "checkbox",
              defaultValue: true,
              label: "Display Instagram icon on website",
              admin: {
                components: {
                  Field: "/src/payload/components/SocialChannelField#HiddenToggleStateField",
                },
              },
            },
            {
              name: "facebookUrl",
              type: "text",
              label: "Facebook Page URL",
              admin: {
                placeholder: "https://www.facebook.com/theiamlab",
                components: {
                  Field: "/src/payload/components/SocialChannelField#SocialChannelField",
                },
              },
            },
            {
              name: "showFacebook",
              type: "checkbox",
              defaultValue: true,
              label: "Display Facebook icon on website",
              admin: {
                components: {
                  Field: "/src/payload/components/SocialChannelField#HiddenToggleStateField",
                },
              },
            },
            {
              name: "tiktokUrl",
              type: "text",
              label: "TikTok Profile URL",
              admin: {
                placeholder: "https://www.tiktok.com/@theiamlab",
                components: {
                  Field: "/src/payload/components/SocialChannelField#SocialChannelField",
                },
              },
            },
            {
              name: "showTiktok",
              type: "checkbox",
              defaultValue: true,
              label: "Display TikTok icon on website",
              admin: {
                components: {
                  Field: "/src/payload/components/SocialChannelField#HiddenToggleStateField",
                },
              },
            },
            {
              name: "linkedinUrl",
              type: "text",
              label: "LinkedIn Page URL",
              admin: {
                placeholder: "https://www.linkedin.com/company/theiamlab",
                components: {
                  Field: "/src/payload/components/SocialChannelField#SocialChannelField",
                },
              },
            },
            {
              name: "showLinkedin",
              type: "checkbox",
              defaultValue: true,
              label: "Display LinkedIn icon on website",
              admin: {
                components: {
                  Field: "/src/payload/components/SocialChannelField#HiddenToggleStateField",
                },
              },
            },
            {
              name: "twitterUrl",
              type: "text",
              label: "X (Twitter) Profile URL",
              admin: {
                placeholder: "https://x.com/theiamlab",
                components: {
                  Field: "/src/payload/components/SocialChannelField#SocialChannelField",
                },
              },
            },
            {
              name: "showTwitter",
              type: "checkbox",
              defaultValue: true,
              label: "Display X (Twitter) icon on website",
              admin: {
                components: {
                  Field: "/src/payload/components/SocialChannelField#HiddenToggleStateField",
                },
              },
            },
            {
              name: "youtubeUrl",
              type: "text",
              label: "YouTube Channel URL",
              admin: {
                placeholder: "https://www.youtube.com/@theiamlab",
                components: {
                  Field: "/src/payload/components/SocialChannelField#SocialChannelField",
                },
              },
            },
            {
              name: "showYoutube",
              type: "checkbox",
              defaultValue: true,
              label: "Display YouTube icon on website",
              admin: {
                components: {
                  Field: "/src/payload/components/SocialChannelField#HiddenToggleStateField",
                },
              },
            },
          ],
        },
        {
          label: "Security & Spam Protection",
          description:
            "Manage Google reCAPTCHA on the public Contact form. The private secret key is protected exclusively in server environment variables.",
          fields: [
            {
              name: "recaptchaEnabled",
              type: "checkbox",
              defaultValue: false,
              label: "Enable Google reCAPTCHA on Public Contact Form",
            },
            {
              name: "recaptchaVersion",
              type: "select",
              defaultValue: "v2_checkbox",
              options: [
                {
                  label: "reCAPTCHA v2 (I'm not a robot Checkbox)",
                  value: "v2_checkbox",
                },
                {
                  label: "reCAPTCHA v3 (Score-based Invisible Verification)",
                  value: "v3",
                },
              ],
              label: "Configured Google reCAPTCHA Version",
            },
            {
              name: "recaptchaSiteKey",
              type: "text",
              defaultValue: "6LdwnjEuAAAAANcFI8csi-ssLQ0qO9flyReX3Pzi",
              label: "Google reCAPTCHA Public Site Key",
            },
            {
              name: "recaptchaStatusNotice",
              type: "ui",
              admin: {
                components: {
                  Field: "/src/payload/components/RecaptchaStatusField#RecaptchaStatusField",
                },
              },
            },
          ],
        },
      ],
    },
  ],
};
