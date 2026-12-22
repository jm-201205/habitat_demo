# 10. Deployment and Hosting

## 10.1 GitHub Pages Demonstration Deployment
This project is configured for static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`).
When deploying to a GitHub Pages repository subpath (e.g., `https://<username>.github.io/<repo-name>/`), set:
```bash
NEXT_PUBLIC_BASE_PATH=/<repo-name>
```
The included `.github/workflows/deploy.yml` workflow automatically sets `NEXT_PUBLIC_BASE_PATH` from the repository name, builds the static export into `out/`, and deploys to GitHub Pages.

## 10.2 Recommended Production Hosting Architecture
For the official production launch of Habitat for Humanity Zambia:
- **Application Hosting:** Managed container or Next.js cloud hosting (e.g., AWS ECS/Fargate, Azure App Service, or Vercel Enterprise) behind Cloudflare WAF & CDN.
- **Database:** Managed PostgreSQL with automated daily backups and point-in-time recovery.
- **Object Storage:** S3-compatible bucket for verified PDFs, Annual Reports, and high-resolution media.
- **Domain & SSL:** `habitatforhumanityzambia.org` with TLS 1.3 and HSTS enabled.
