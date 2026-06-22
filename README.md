# Construction Site Management App

A B2B SaaS dashboard for site and project managers running multiple active construction sites. Work in progress, part of an AI-native design and development workflow series.

## The problem

Site inspections today happen through scattered phone photos, paper checklists, and group chats. No structured view of what issues exist, how severe they are, who owns them, and whether they are resolved.

## Main flow

AI Site Inspection & Issue Tracking: photo in, AI-flagged issue with severity, assigned to a trade, tracked to resolution.

- Projects Overview: card grid of active sites with open issue counts and severity breakdown
- - Site Detail / Inspection Log: feed of inspection entries with photo, category, severity, status, assignee
  - - New Inspection Entry: photo upload, mocked AI analysis, manager review and assignment
    - - Issue Detail: full photo, analysis, status timeline, comments
     
      - ## Tech stack
     
      - Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Recharts
     
      - ## Status
     
      - Early build, prototyped in v0. Currently being refined.
