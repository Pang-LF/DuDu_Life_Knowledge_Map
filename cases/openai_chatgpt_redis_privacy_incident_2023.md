# OpenAI ChatGPT redis-py Privacy and Availability Incident, March 2023

- ID: `CASE.OPENAI.CHATGPT.REDIS_PRIVACY_INCIDENT.2023`
- Date studied: 2026-12-02
- Core node: `FRONTIER.AI.RELIABILITY_INCIDENT_RESPONSE_FOUNDATION`
- Industry node: `BUS.AI.RELIABILITY_OPERATIONS_ECONOMICS`

## What happened

OpenAI reported that it took ChatGPT offline after a bug in the open-source `redis-py` library allowed some users to see titles from another active user's chat history; the first message of a newly created conversation might also have appeared to another simultaneously active user. A server change introduced at 1:00 a.m. Pacific time on March 20, 2023 increased canceled Redis requests and amplified the latent Asyncio connection-pool failure.

When a request had been written but its response had not yet been read, cancellation could leave the pooled connection with unread data. Reusing that connection could give the next unrelated request the prior response. Most mismatches produced an unrecoverable server error, but a response with the expected data type could look valid while belonging to another user.

OpenAI restored ChatGPT and later restored chat history except for several hours of history. Its deeper investigation found that payment-related information might have been visible for 1.2% of ChatGPT Plus subscribers active during the nine-hour 1:00–10:00 a.m. Pacific window. Possible fields included name, email, payment address, card type, last four digits and expiration date; OpenAI stated full card numbers were not exposed.

## Response and learning

OpenAI patched the underlying bug with Redis maintainers, extensively tested the fix, added redundant checks that cached data belongs to the requesting user, programmatically examined logs, correlated data sources to identify and notify affected users, improved logging to detect recurrence and strengthened Redis-cluster robustness under extreme load.

The case distinguishes stages that are often collapsed. Taking the product offline contained further exposure but reduced availability. Patching `redis-py` remediated the identified defect. Restoring ChatGPT and then history was a staged recovery. Ownership checks and improved logging changed future detection and containment. Identifying and notifying users addressed harms that service restoration alone could not reverse.

## Evidence boundary

- The primary account is OpenAI's own post-incident report, not an independent audit.
- The 1.2% denominator is Plus subscribers active during a specific nine-hour window, not all subscribers or all ChatGPT users, and it describes possible visibility rather than a counted number actually viewed by others.
- OpenAI described the number actually revealed as extremely low but did not publish a count.
- The report did not publish exact detection, shutdown or restoration timestamps, total traffic, total affected chat records, internal labor, notification, legal, revenue or trust costs.
- The incident involved application cache, identity and service-state handling; it is not evidence of model hallucination, training-data leakage from model weights or an agent action failure.
- Restoring service did not reconstruct several hours of chat history, showing that availability recovery and complete state recovery are different outcomes.

## Sources

- OpenAI, “March 20 ChatGPT outage: Here’s what happened,” March 24, 2023: https://openai.com/index/march-20-chatgpt-outage/
- NIST SP 800-61 Rev. 3, final April 2025: https://csrc.nist.gov/pubs/sp/800/61/r3/final
- Google SRE, “Managing Incidents”: https://sre.google/sre-book/managing-incidents/
- Google SRE, “Incident Management Guide”: https://sre.google/resources/practices-and-processes/incident-management-guide/
