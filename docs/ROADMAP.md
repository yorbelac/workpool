# Roadmap

Planned work that isn't on the site yet. Remember the CLAUDE.md rule: only list things that are live, and keep copy true.

## YouTube channel: "Wait, you can do that?"
- Plan and video list: [youtube/channel-plan.md](youtube/channel-plan.md)
- Later: a page on workpool.app once the channel has published videos.

## Chamber AI class → /kickstart (moved in)
- Lives at `/kickstart`, ported from the separate `chamber-ai-class` repo.
- It keeps its own look on purpose (Inter/Fraunces, paper-and-clay palette, dark slide decks). docs/STYLE.md does not apply under `/kickstart`.
- How it's wired: the site has two root layouts. `app/(site)/` is workpool (Poppins, `globals.css`); `app/(kickstart)/kickstart/` is the class (`kickstart.css`). Going between them is a full page load, so their styles never mix.
- Files: pages in `app/(kickstart)/kickstart/`, components in `components/kickstart/`, the AI playbook at `public/kickstart/setup.md`. The message students paste points at `/kickstart/setup.md`.
- Branded "Workpool Kickstart" (formerly Launchpad, a Chamber of Commerce class). The logo is the Workpool `<Dots />` and links to workpool's home page; the "Kickstart" name links to `/kickstart`.
- Still open: whether to link to it from the workpool header or footer.
- Build tip (Windows): run builds from `C:\Users\Access\Github\workpool` with a capital G. Running from `...\github\...` makes Node load React twice, and the build fails with "Cannot read properties of null (reading 'useContext')".
