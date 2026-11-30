# Uppingham Hopper Website

Community website for the **Uppingham Hopper** — a free community bus service connecting Uppingham, Rutland, operated by **Uppingham First** and run by volunteer drivers.

## Getting Started

```sh
npm install
npm run dev
```

## Configuration

Set the following environment variables in `.env` (or as GitHub Actions repository secrets for deployment):

| Variable | Purpose |
| --- | --- |
| `VITE_GOOGLE_DRIVE_API_KEY` | Google Drive API key used by the Documents page |
| `VITE_GOOGLE_DRIVE_FOLDER_ID` | Root Google Drive folder ID containing Hopper document subfolders (e.g. Timetables, Leaflets, Newsletters) |
| `VITE_DATADOG_APPLICATION_ID` | Optional Datadog RUM Application ID |
| `VITE_DATADOG_CLIENT_TOKEN` | Optional Datadog RUM Client Token |

You can also hardcode `ROOT_FOLDER_ID` directly in `src/pages/Documents.tsx` or Datadog credentials in `src/main.tsx` if preferred.

## Tech Stack

- Vite
- TypeScript
- React
- shadcn/ui
- Tailwind CSS
