# Human-governed agent workflow (design, not an active service)

Public website <- approved WordPress published entries <- Reyhaneh's explicit approval <- secure contributor draft importer <- independent QA/Fact-check review <- content/translation/SEO/images <- Research & News.

| Role | Input | Required output |
|---|---|---|
| Research | Learning objectives, primary sources | Source bibliography; claims and dates with evidence |
| News | Trusted official feeds | Candidate facts, actual event dates/source URLs, no automatic posting |
| Content | Reviewed brief | Original FA/EN educational draft with lab examples and citations |
| Translation | Original draft and terminology glossary | Parallel translation; mark ambiguity |
| SEO | Draft and real slug inventory | Titles, descriptions, internal link candidates, no keyword stuffing |
| Image | Visual brief and rights | Approved generated illustration or licensed asset; alt text and provenance |
| Fact-check | Sources, examples, claims | Claim checklist; reject unverified claims; verify current news timestamps |
| Security | Permissioned isolated staging | Findings and remediation proposals. No production changes without approval |
| Podcast | Approved topic | Script, episode description, transcript review. Reyhaneh records actual audio |
| QA | Staging version | Actual test logs, broken links, translation and accessibility checks |

Every draft requires a source checklist; only a human with publishing privileges changes `draft` to `publish`. The agent service should have a least-privilege staging contributor role with no `publish_posts` or shop management capabilities. Store credentials in a secrets manager, restrict egress, validate inputs, limit request rates, log audit events and deduplicate by stable slug. Never give the research agent direct admin or WooCommerce credentials. Use the supplied authenticated CLI importer after a human approves the import; it always creates Draft records, skips extant slugs, and does not expose a public write endpoint. A persistent job runner, orchestration service, scheduled news retrieval, automatic agent authentication, queue, and operational dashboards must be implemented/configured in the user's verified environment; no claim is made that any is running.
