# UCourseHub V2

Version 2 of **UCourseHub**, a course planning platform that brings together everything a student needs to plan their academic journey — course catalogs, prerequisites, corequisites, antirequisites, professors, RateMyProfessors ratings, and Reddit discussions.

This repository also serves as hands-on practice with **TypeScript / NestJS** and **AWS + Terraform**.

---

## Planned Architecture

### Monorepo Layout (npm workspaces)
- `apps/api` — **NestJS** TypeScript REST API (with Swagger docs, `/health` probe, and modular domain services)
- `packages/shared` — Shared TypeScript domain schemas/types (`Course`, `Professor`, `RedditDiscussion`, etc.)
- `apps/web` *(planned)* — **Next.js** frontend
- `infra/terraform` *(planned)* — **Terraform** IaC for AWS resources

### Data & Scraping Pipeline (AWS Plan)
Alongside pre-seeded university data, students will be able to trigger on-demand scrapes when something is missing, supplemented by scheduled refreshes:

| Source | Trigger / Cadence | Notes |
| --- | --- | --- |
| **Course / Department Catalog** | Seeded + on-demand (*"Don't see your course?"*) | Extracts course metadata, prereqs, coreqs, and instructors |
| **RateMyProfessors (RMP)** | On-demand (*"Don't see your professor?"*), when a new professor is discovered, and **per semester** | Stores rating summaries, difficulty, tags, and historical snapshots |
| **Reddit Discussions** | **Monthly** scheduled scrape (and on-demand for newly added courses) | Aggregates relevant course threads, upvotes, and discussion summaries |

#### Planned AWS Flow
1. **API & Deduplication (`NestJS`)** — Validates student-triggered requests, enforces cooldown/deduplication via a `scrape_jobs` table, and enqueues work.
2. **Queueing (`SQS` + Dead-Letter Queue)** — Decouples scraping from HTTP requests and handles retries/failures safely.
3. **Scheduling (`EventBridge Scheduler`)** — Fans out monthly Reddit scrapes and per-semester RMP refreshes into the same SQS pipeline.
4. **Raw Storage (`S3`)** — Stores raw scraped JSON/HTML responses as an immutable landing layer so parsers/summaries can be re-run without re-scraping external sites, with lifecycle rules for older snapshots:

5. **Serving Database *(TBD)*** — Normalized data parsed from S3 will be upserted into the primary database (leaning toward **PostgreSQL / AWS RDS** for relational course/prereq/professor queries with `rawS3Key` pointers, with optional **DynamoDB** for job state, rate-limit TTLs, or cached read models).

---

## Local Development

### Prerequisites
- Node.js `>= 22` and npm `>= 10`
- Docker *(optional, for containerized API builds and local services)*
- Terraform *(for upcoming AWS infrastructure work)*

### Quick Start
```bash
# Install workspace dependencies
npm install

# Build shared types and the NestJS API
npm run build

# Run unit tests
npm test

# Start the NestJS API in watch mode
npm run dev:api
```

Once running:
- **API Base URL:** `http://localhost:4000/api/v1`
- **Swagger / OpenAPI Docs:** `http://localhost:4000/api/docs`
- **Health Check:** `http://localhost:4000/health`

---

## Roadmap
- [x] Initialize npm workspaces monorepo (`packages/shared` + `apps/api`)
- [x] Define initial TypeScript domain schemas (courses, professors, Reddit discussions)
- [x] Set up NestJS API skeleton with Swagger, validation, health check, and starter tests
- [ ] Finalize database choice and schema (including `scrape_jobs` tracking)
- [ ] Set up Terraform AWS foundation (`S3`, `SQS` + DLQ, `EventBridge`, `ECR`)
- [ ] Build scraping workers (catalog, RMP, Reddit) with raw S3 archival
- [ ] Scaffold Next.js frontend in `apps/web`
