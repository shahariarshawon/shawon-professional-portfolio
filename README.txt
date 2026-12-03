STATIC PORTFOLIO DATA - STEP 2

Copy the client/ folder from this archive into the root of your local shawonPortfolio repository, merging folders when prompted.

This adds:
  client/src/data/portfolio.ts
  client/src/data/projects.ts

The data is based on the production portfolio export and the latest resume details supplied in chat.
The public demoCredentials values are intentionally excluded.
The Tollbooth AI slug is normalized to /projects/tollbooth-ai.

Before using the resume download button, verify that this file exists locally:
  client/public/resume.pdf

Do not delete the existing backend or admin yet. We will switch the homepage and project pages to these local data files, test the site, and only then remove backend-dependent code.
