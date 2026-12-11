import { groq } from "next-sanity";

export const SETTINGS_QUERY = groq`
  *[_type == "settings"][0] {
    _id,
    title,
    description,
    logo {
      asset->,
      alt
    },
    siteUrl,
    contactEmail,
    headerCtaLabel,
    headerCtaUrl,
    loginUrl,
    googleTagManagerId,
    navigation-> {
      _id,
      title,
      items[] {
        _key,
        label,
        url,
        openInNewTab
      },
      pageLinks[] {
        _key,
        label,
        url,
        openInNewTab
      }
    },
    footer-> {
      _id,
      title,
      brandDescription,
      ctaLabel,
      ctaUrl,
      columns[] {
        _key,
        heading,
        links[] {
          _key,
          label,
          url,
          openInNewTab
        }
      },
      bottomText,
      legalLinks[] {
        _key,
        label,
        url
      },
      newSite {
        description,
        email,
        columns[] {
          _key,
          heading,
          links[] {
            _key,
            label,
            url,
            openInNewTab
          }
        },
        bottomText,
        compare {
          info,
          legalLinks[] {
            _key,
            label,
            url,
            openInNewTab
          },
          note
        }
      }
    }
  }
`;
