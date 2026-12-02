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
| `teams` | no | Groups you belong to on the team page, from [`data/team_groups.yaml`](https://github.com/kokkos/kokkos.github.io/blob/main/data/team_groups.yaml) |
| `leads` | no | Groups you lead (each must also be in `teams`) |
| `location` | no | City and country, or just a country, e.g. `"Albuquerque, USA"`. Optional and public: share only what you are comfortable with, nothing more precise than a city |
| `orcid` | no | Your ORCID iD, e.g. `"0000-0002-1825-0097"` |
| `website` | no | A personal web page |
| `email` | no | A public email address |
| `image` | no | A photo of your choice: an `https://` URL, or a path under `assets/` such as `img/team/jane-doe.jpg` |

Everything you add is shown publicly.

**Quote every text value** (`title`, `github`, `website`, `email`, ...), for example `website: "https://janedoe.example.org"`. Unquoted text can be misread by YAML: `yes`, `no` and `null` turn into booleans, values containing `: ` or ` #` break, and so do values starting with `@` or `*`. Lists use quoted items too: `teams: ["core", "kernels"]`.

## Working groups and developer teams

Membership of working groups and of the Kokkos Core and Kokkos Kernels developer teams is not recorded on your page. Each [working group](/development/working-groups/) and [developer team](/development/developer-teams/) page lists its `leads` and `participants` in its own front matter, using the file names (without `.md`) of the team pages, for example:

```yaml
leads:
- nathan-ellingwood
participants:
- jane-doe
```

To join or lead one, add your page name to that list. The roster is shown on that page, and an icon linking to it appears on your page.

## Example

```markdown
---
title: "Jane Doe"
institution: "SNL"
location: "Albuquerque, USA"
github: "janedoe"
slack: "U01ABCDEFGH"
teams: ["leadership"]
orcid: "0000-0002-1825-0097"
website: "https://janedoe.example.org"
---

Optional: a few words about yourself, your work with Kokkos, links, and so on.
```

Your photo, affiliation, contact icons and working groups are shown at the top of your page automatically. Anything you write below the front matter is your bio; leave it empty if you prefer.

A check on pull requests validates your file and rejects malformed handles, an invalid ORCID iD and unknown groups. You can run it yourself with `npm run validate-team`.
