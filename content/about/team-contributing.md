---
title: Adding yourself to the team page
description: How to add or update your entry on the Kokkos team page.
type: minimal
sharing: false
metadata: none
---

[&larr; Back to Team](/about/team/)

Each person has one page, `content/about/team/<firstname-lastname>.md`. Its front matter feeds your card on the [team page](/about/team/), and the card links to the page itself. Open a pull request to add yours or to update it.

## Fields

| Field | Required | Description |
|---|---|---|
| `title` | yes | Your name as you want it shown |
| `institution` | no | Your affiliation, e.g. `"LANL"` |
| `github` | yes | Your GitHub handle, without `@` or a URL. Your avatar is used as the photo unless you set `image` |
| `slack` | yes | Your Slack member ID in the [Kokkos Slack](https://kokkosteam.slack.com/), e.g. `"U6K791Y04"` (not your display name). It adds a Slack icon that starts a conversation with you. In Slack: open your profile, then **⋯ → Copy member ID** |
| `location` | no | City and country, or just a country, e.g. `"Albuquerque, USA"`. Optional and public: share only what you are comfortable with, nothing more precise than a city |
| `orcid` | no | Your ORCID iD, e.g. `"0000-0002-1825-0097"` |
| `website` | no | A personal web page |
| `email` | no | A public email address |
| `image` | no | A photo of your choice: an `https://` URL, or a path under `assets/` such as `img/team/jane-doe.jpg`. Make sure the file exists: if it cannot be found, no photo is shown |

Everything you add is shown publicly.

**Quote every text value** (`title`, `github`, `website`, `email`, ...), for example `website: "https://janedoe.example.org"`. Unquoted text can be misread by YAML: `yes`, `no` and `null` turn into booleans, values containing `: ` or ` #` break, and so do values starting with `@` or `*`.

## Working groups and developer teams

Membership of working groups and of the Kokkos Core and Kokkos Kernels developer teams is not recorded on your page. Each [working group](/development/working-groups/) and [developer team](/development/developer-teams/) page lists its `leads` and `participants` in its own front matter, using the file names (without `.md`) of the team pages, for example:

```yaml
leads:
- nathan-ellingwood
participants:
- jane-doe
```

To join or lead one, add your page name to that list. This has three effects:

- the roster on that page shows you, with a link to your page;
- an icon linking to that page appears at the top of your page (for pages that define an `icon`);
- the team page's "Filter by project" dropdown includes you under that group (named by the page's `label`, or its title).

## Example

```markdown
---
title: "Jane Doe"
institution: "SNL"
location: "Albuquerque, USA"
github: "janedoe"
slack: "U01ABCDEFGH"
orcid: "0000-0002-1825-0097"
website: "https://janedoe.example.org"
---

Optional: a few words about yourself, your work with Kokkos, links, and so on.
```

Your photo, affiliation, location, contact icons and working groups are shown at the top of your page automatically. Anything you write below the front matter is your bio; leave it empty if you prefer.

A check on pull requests validates your file and rejects malformed handles, an invalid ORCID iD and working-group or developer-team lists that name a page that does not exist. You can run it yourself with `npm run validate-team`.
