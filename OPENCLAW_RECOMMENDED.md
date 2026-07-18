# OpenClaw Curated API List

**74 APIs** hand-picked for OpenClaw operators. Every entry is something people in our community actually use or ask for. Focused on the use cases that matter most: outreach, social media scraping, SEO, marketing, and building knowledge bases.

If you need something not listed here, browse the [full catalog](./README.md#-table-of-contents) (10,000+ APIs).

---

## How to use this list

1. **MCP** = add the server URL to OpenClaw's MCP config, restart, done. No skill folder needed.
2. **Skill** = create a folder in `~/.openclaw/workspace/skills/` with a `SKILL.md` that teaches the agent when and how to call the API. Set your API key in `skills.entries.<name>.apiKey` inside `~/.openclaw/openclaw.json`.
3. **Webhook** = point the service's outbound webhook at OpenClaw's webhook handler or cron endpoint.
4. **Browser** = OpenClaw uses its built-in Chromium. No extra config, just tell the agent what to do.

Pick 2-3 from the tables below, wire them up, and expand from there.

---

## 1. Scraping & Data Extraction

The bread and butter. If you're using OpenClaw, you're scraping something. These tools pull clean, structured content from any URL, convert documents, and give your agent eyes on the web. Essential for building knowledge bases, feeding RAG pipelines, and turning unstructured web content into actionable data.

| API | Pattern | Description + Use Case | Setup Hint |
|-----|---------|------------------------|------------|
| [Firecrawl MCP Server](https://apify.com/agentify/firecrawl-mcp-server?fpr=claw) | MCP | Scrapes any URL and returns clean, structured content ready for AI processing. You tell your agent "read this page and summarize it" and it just works. Also the fastest way to build a knowledge base from a competitor's site. | Add MCP URL to config, set `FIRECRAWL_API_KEY` |
| [Website Content Crawler Pro](https://apify.com/datascoutapi/website-content-crawler-pro?fpr=claw) | Skill | Crawls entire websites and extracts content in Markdown, JSON, or plain text. You need to scrape a 200-page docs site for your RAG pipeline, this handles it with bulk processing and stealth mode. | Create skill folder, set Apify API token in `openclaw.json` |
| [Doc To Markdown MCP Server](https://apify.com/abotapi/doc-to-markdown-mcp?fpr=claw) | MCP | Converts PDFs, Word docs, and Excel files into clean Markdown. Someone drops a contract PDF in Slack, your agent converts it, pulls the key terms, and posts a summary. | Add MCP URL to config, no API key required |
| [Markitdown MCP Server](https://apify.com/rector_labs/markitdown-mcp-server?fpr=claw) | MCP | Converts 29+ document formats (PDF, DOCX, PPTX, images, audio) into Markdown. The go-to for RAG pipelines where your agent needs to ingest a pile of mixed-format docs. | Add MCP URL to config, no API key required |
| [URL to Article Summarizer](https://apify.com/easyapi/any-website-url-to-article-summarizer?fpr=claw) | Skill | Extracts and summarizes any article from a URL into key points. Drop a link in Telegram and the agent returns a 3-bullet summary within seconds. | Create skill folder, set Apify API token in `openclaw.json` |
| [Browserbase MCP Server](https://apify.com/agentify/browserbase-mcp-server?fpr=claw) | MCP | Cloud browser sessions for scraping sites that block bots. When your agent hits a Cloudflare wall or needs to interact with a dynamic page, this gets through. | Add MCP URL to config, set `BROWSERBASE_API_KEY` |
| [Playwright MCP Server](https://apify.com/jiri.spilka/playwright-mcp-server?fpr=claw) | MCP | Full Playwright browser automation: click, type, screenshot, navigate. Your agent logs into a dashboard, screenshots today's metrics, and posts it to your morning Slack channel. | Add MCP URL to config, no API key required |
| [RSS Feed Parser](https://apify.com/dtrungtin/rss-feed-parser?fpr=claw) | Skill | Parses any RSS/Atom feed and returns structured articles with titles, summaries, dates, and links. Your agent monitors 20 industry blogs via RSS and builds a daily digest of what's new. | Create skill folder, set Apify API token in `openclaw.json` |
| [Sitemap Scraper](https://apify.com/datascoutapi/sitemap-scraper?fpr=claw) | Skill | Extracts all URLs from a website's sitemap. The first step when building a knowledge base from any site - get the full URL list, then crawl what matters. | Create skill folder, set Apify API token in `openclaw.json` |

---

## 2. Lead Generation & Outreach

This is where the money is. Find contacts, enrich profiles, verify emails, research companies before sales calls. These APIs power the lead pipelines that operators build most often. Pair with CRM integrations from Section 7 for end-to-end automation.

| API | Pattern | Description + Use Case | Setup Hint |
|-----|---------|------------------------|------------|
| [Google Maps Email Extractor](https://apify.com/lukaskrivka/google-maps-with-contact-details?fpr=claw) | Skill | Extracts emails, phone numbers, websites, and social links from Google Maps businesses. You need 500 plumbers in Dallas with email addresses for your client's cold outreach campaign. | Create skill folder, set Apify API token in `openclaw.json` |
| [Leads Scraper (Apollo Alternative)](https://apify.com/code_crafter/leads-finder?fpr=claw) | Skill | B2B leads with emails, phone numbers, LinkedIn profiles, and company details. $1.5/1k leads from a 90M+ database. Your agent runs this weekly and dumps fresh leads into your CRM. | Create skill folder, set Apify API token in `openclaw.json` |
| [Email & Contact Extractor](https://apify.com/logical_scrapers/extract-email-from-any-website?fpr=claw) | Skill | Extracts email addresses, social links, and contact details from any website. Point it at a list of competitor websites and pull every public contact in minutes. | Create skill folder, set Apify API token in `openclaw.json` |
| [Smart Email Finder & Verifier](https://apify.com/clearpath/email-finder-api?fpr=claw) | Skill | Find verified emails using intelligent pattern discovery. Give it a name + domain and it tests up to 10 patterns, stops on the first verified match. Supports bulk CSV input. | Create skill folder, set Apify API token in `openclaw.json` |
| [Company Research Intelligence](https://apify.com/easyapi/company-research-intelligence-tool?fpr=claw) | Skill | Deep company profiles from a domain: tech stack, funding, team size, social presence, and more. Before a sales call, your agent researches the prospect and drops a one-page brief in your CRM. | Create skill folder, set Apify API token in `openclaw.json` |
| [LinkedIn Profile Scraper (No Cookies)](https://apify.com/vulnv/linkedin-profile-scraper?fpr=claw) | Skill | Extracts public LinkedIn profile data including work history, education, skills, and connections. No login required. Build prospect lists from LinkedIn without risking your account. | Create skill folder, set Apify API token in `openclaw.json` |
| [LinkedIn Posts Scraper (No Login)](https://apify.com/vulnv/linkedin-posts-scraper?fpr=claw) | Skill | Extracts content, author info, and engagement metrics from public LinkedIn posts. Monitor what your prospects are posting about so your outreach is actually relevant. | Create skill folder, set Apify API token in `openclaw.json` |
| [LinkedIn Employee Scraper (No Login)](https://apify.com/jayed/linkedin-employee-scraper?fpr=claw) | Skill | Scrapes employee profiles from a company page with keyword filtering. You want to reach decision-makers at a target company - this finds every VP and Director on their team. | Create skill folder, set Apify API token in `openclaw.json` |
| [LinkedIn Search Posts Scraper (No Cookies)](https://apify.com/scary_good_apis/linkedin-search-posts?fpr=claw) | Skill | Search LinkedIn posts by keyword without risking your account. Find posts mentioning your niche, identify active voices in your market, and build outreach lists from people already talking about your topic. | Create skill folder, set Apify API token in `openclaw.json` |
| [Y Combinator Scraper](https://apify.com/damilo/y-combinator-scraper-apify?fpr=claw) | Skill | Scrapes YC's startup directory with founders, team size, funding, and job postings. Target funded startups that just raised - they have budget and urgency. | Create skill folder, set Apify API token in `openclaw.json` |
| [BuiltWith Tech Stack Scraper](https://apify.com/scrapegoats/builtwith-scraper?fpr=claw) | Skill | Extracts the tech stack from any list of websites. Find companies running Shopify, WordPress, or HubSpot and sell them the services they need. | Create skill folder, set Apify API token in `openclaw.json` |
| [WhatsApp Number Validator](https://apify.com/thinkerpro/whatsapp-number-validator?fpr=claw) | Skill | Validates whether phone numbers are registered on WhatsApp. Essential for WhatsApp outreach campaigns - verify before you send so you don't waste messages on dead numbers. | Create skill folder, set Apify API token in `openclaw.json` |
| [LeadLocator Pro (Google Maps)](https://apify.com/mea/leadlocator-pro?fpr=claw) | Skill | Extracts local business data worldwide with phone numbers, emails, and addresses. Build targeted lead lists for any location and industry - the local outreach workhorse. | Create skill folder, set Apify API token in `openclaw.json` |

---

## 3. Social Media Scraping & Monitoring

Scrape profiles, monitor mentions, track trends, repurpose content. Your agent becomes your social media research assistant. These are the tools that let you watch competitors, find prospects where they hang out, and turn social content into outreach intelligence.

| API | Pattern | Description + Use Case | Setup Hint |
|-----|---------|------------------------|------------|
| [Instagram Scraper (Pay Per Result)](https://apify.com/apidojo/instagram-scraper?fpr=claw) | Skill | Scrapes profiles, posts, hashtags, and locations at $0.50/1k posts. Your agent monitors a competitor's Instagram, tracks their posting frequency, and reports engagement trends weekly. | Create skill folder, set Apify API token in `openclaw.json` |
| [Tweet Scraper V2 (X/Twitter)](https://apify.com/apidojo/tweet-scraper?fpr=claw) | Skill | Scrapes tweets by search, URL, list, or profile at $0.40/1k tweets. Your agent tracks brand mentions on X daily and flags anything with high engagement or negative sentiment. | Create skill folder, set Apify API token in `openclaw.json` |
| [X/Twitter Scraper (Auto-Detect)](https://apify.com/mikolabs/x-scraper?fpr=claw) | Skill | Auto-detects what to collect - tweets, profiles, users, lists, or media - and delivers clean structured data. Drop a profile URL and it figures out what you want. | Create skill folder, set Apify API token in `openclaw.json` |
| [Xquik](https://github.com/Xquik-dev/x-twitter-scraper) | API + MCP + Plugin | X data and automation for search, profiles, follower exports, media, monitors, webhooks, and authenticated workflows. Use the REST API, Streamable HTTP MCP endpoint, x-twitter-scraper Skill, or TweetClaw OpenClaw plugin. | Install TweetClaw with `openclaw plugins install clawhub:@xquik/tweetclaw`, or connect `https://xquik.com/mcp` with OAuth 2.1 or an API key. See the [Xquik docs](https://docs.xquik.com). |
| [TikTok Scraper (Pay Per Result)](https://apify.com/apidojo/tiktok-scraper?fpr=claw) | Skill | Extracts profiles, videos, hashtags, and comments at 600 posts/sec. Your agent finds trending content in your niche so you know what to create next. | Create skill folder, set Apify API token in `openclaw.json` |
| [TikTok Comments Scraper](https://apify.com/apidojo/tiktok-comments-scraper?fpr=claw) | Skill | Extracts TikTok comments at 100-200/sec with text, likes, replies, and user data. Mine comment sections for pain points, questions, and content ideas your competitors are missing. | Create skill folder, set Apify API token in `openclaw.json` |
| [MCP Reddit](https://apify.com/barudob/mcp-reddit?fpr=claw) | MCP | Search Reddit posts, read threads, and analyze sentiment by subreddit. Your agent monitors r/automation daily and flags posts where people are asking for exactly what you sell. | Add MCP URL to config, set Reddit API credentials |
| [YouTube Transcript Scraper](https://apify.com/supreme_coder/youtube-transcript-scraper?fpr=claw) | Skill | Bulk transcript extraction from multiple YouTube videos at once. Your agent scrapes transcripts from a competitor's entire channel and builds a content brief from their best-performing topics. | Create skill folder, set Apify API token in `openclaw.json` |
| [YouTube Channel Comment Collector](https://apify.com/n.nobar/youtube-channel-comment-collector?fpr=claw) | Skill | Collects comments, authors, and likes from the latest videos on any YouTube channel. Analyze audience sentiment, find frequently asked questions, and mine for content ideas. | Create skill folder, set Apify API token in `openclaw.json` |
| [Video to Social Post](https://apify.com/agentx/video-to-social-post?fpr=claw) | Skill | Transforms any video into social media content + 6 styled images across 12+ platforms. You record one video and your agent turns it into posts for X, LinkedIn, Instagram, and TikTok. | Create skill folder, set Apify API token in `openclaw.json` |
| [Social Media Trend Scraper 6-in-1](https://apify.com/manju4k/social-media-trend-scraper-6-in-1-ai-analysis?fpr=claw) | Skill | Scrapes trends from TikTok, Instagram, YouTube, Reddit, X, and Pinterest with AI analysis. Your agent runs this weekly and hands you a trend report with viral hashtags and content ideas. | Create skill folder, set Apify API token in `openclaw.json` |
| [Video Transcript (Multi-Platform)](https://apify.com/agentx/video-transcript?fpr=claw) | Skill | Extracts transcripts from YouTube, TikTok, Instagram, and 1000+ platforms with translations in 100+ languages. Turn any video into searchable text for your knowledge base. | Create skill folder, set Apify API token in `openclaw.json` |
| [Find My Influencers](https://apify.com/easyapi/find-my-influencers?fpr=claw) | Skill | Discovers influencers in your niche based on a URL or topic. Find the right people to promote your product without manually scrolling through social profiles. | Create skill folder, set Apify API token in `openclaw.json` |

Xquik is an independent third-party service. Not affiliated with X Corp. "Twitter" and "X" are trademarks of X Corp.

---

## 4. SEO & Marketing

Track rankings, find keywords, analyze competitors, audit your site. These turn your agent into an SEO assistant that does the boring stuff while you focus on strategy. Pair these with cron jobs for automated weekly reports that land in your Slack or email every Monday.

| API | Pattern | Description + Use Case | Setup Hint |
|-----|---------|------------------------|------------|
| [FetchSERP MCP Server](https://apify.com/agentify/fetchserp-mcp-server?fpr=claw) | MCP | SERP analysis, keyword data, and rank tracking in one tool. Your agent checks keyword rankings every morning and posts a summary to your Discord or Slack channel. | Add MCP URL to config, set `FETCHSERP_API_KEY` |
| [Google Keyword Planner MCP](https://apify.com/smacient/google-keyword-planner-mcp?fpr=claw) | MCP | Keyword research, search volume analysis, and location-based targeting using Google's official data. Your agent finds keyword opportunities for your next content sprint. | Add MCP URL to config, set Google Ads credentials |
| [GSC MCP (Google Search Console)](https://apify.com/smacient/gsc-mcp-worker?fpr=claw) | MCP | Queries, clicks, impressions, and position data from Google Search Console. Your agent checks which pages dropped in rankings and alerts you with action items. | Add MCP URL to config, authenticate with Google Search Console |
| [GA4 MCP (Google Analytics)](https://apify.com/smacient/ga4-mcp-worker?fpr=claw) | MCP | Pull Google Analytics 4 reports, metrics, and dimensions. Your agent generates a weekly traffic summary and posts it to Slack every Monday morning. | Add MCP URL to config, authenticate with Google Analytics |
| [Ahrefs Scraper](https://apify.com/radeance/ahrefs-scraper?fpr=claw) | Skill | Extracts keyword rankings, backlink profiles, organic traffic, and competitor analysis from Ahrefs. Supports bulk domain analysis across 180+ countries. | Create skill folder, set Apify API token in `openclaw.json` |
| [AI Rank Tracker](https://apify.com/salman_bareesh/ai-rank-tracker?fpr=claw) | Skill | Monitors your rankings across ChatGPT, Gemini, Perplexity, and Claude for specific keywords. You want to know if AI tools are recommending your product. This tells you. | Create skill folder, set Apify API token in `openclaw.json` |
| [Backlink Opportunity Finder](https://apify.com/easyapi/backlink-opportunity-finder?fpr=claw) | Skill | Discovers high-quality backlink opportunities with domain authority and relevance data. Your agent finds link building prospects while you sleep. | Create skill folder, set Apify API token in `openclaw.json` |
| [Google Search Results Scraper](https://apify.com/damilo/google-search-apify?fpr=claw) | Skill | Grabs geo-targeted SERP data with query, language, country, date, and pagination controls. Track exactly what Google shows for your target keywords in any market. | Create skill folder, set Apify API token in `openclaw.json` |
| [Google Autocomplete Scraper](https://apify.com/damilo/google-autocomplete-apify?fpr=claw) | Skill | Pulls live Google Autocomplete suggestions across 250+ countries and 100+ languages. Discover long-tail keyword opportunities your competitors haven't found yet. | Create skill folder, set Apify API token in `openclaw.json` |
| [All-in-One Autocomplete Keywords Tool](https://apify.com/easyapi/all-in-one-autocomplete-keywords-tool?fpr=claw) | Skill | Gets autocomplete suggestions from Google, Pinterest, Instagram, TikTok, Amazon, and more in a single call. Cross-platform keyword discovery for content planning and SEO. | Create skill folder, set Apify API token in `openclaw.json` |
| [Keyword Density Checker](https://apify.com/easyapi/keyword-density-checker?fpr=claw) | Skill | Analyzes any webpage's keyword density and frequency. Audit your own pages or spy on competitors to see exactly which terms they're optimizing for. | Create skill folder, set Apify API token in `openclaw.json` |
| [Long-Tail Keyword Discovery](https://apify.com/powerai/long-tail-keyword-discovery?fpr=claw) | Skill | AI-powered long-tail keyword analysis with search volume, competition metrics, and ranking difficulty. Find the low-competition keywords that actually drive traffic. | Create skill folder, set Apify API token in `openclaw.json` |

---

## 5. Knowledge Base & Content Pipeline

Build searchable knowledge bases, ingest documents at scale, and create content from research. These APIs turn your agent into a research machine that reads, indexes, and synthesizes information so you don't have to.

| API | Pattern | Description + Use Case | Setup Hint |
|-----|---------|------------------------|------------|
| [Tavily MCP Server](https://apify.com/agentify/tavily-mcp-server?fpr=claw) | MCP | Web search optimized for AI agents with built-in content extraction. The agent searches, reads pages, and returns cited answers without needing a separate scraper. This is the default search tool most people start with. | Add MCP URL to config, set `TAVILY_API_KEY` |
| [Exa MCP Server](https://apify.com/agentify/exa-mcp-server?fpr=claw) | MCP | Semantic search that finds pages by meaning, not just keywords. When you ask "find companies doing X," the agent returns relevant pages that keyword search would miss. | Add MCP URL to config, set `EXA_API_KEY` |
| [Google Search MCP Server](https://apify.com/datascoutapi/google-search-mcp-server?fpr=claw) | MCP | Real-time Google SERP results with snippets and links. When you need actual Google results, not an AI summary, this is what you use. | Add MCP URL to config, set Google API credentials |
| [Brave Search MCP Server](https://apify.com/agentify/brave-search-mcp-server?fpr=claw) | MCP | Privacy-focused web search through the Brave Search API. A solid alternative when you want web results without Google. | Add MCP URL to config, set `BRAVE_API_KEY` |
| [Google Images Scraper](https://apify.com/damilo/google-images-scraper?fpr=claw) | Skill | Fetches image URLs, alt-text, and titles by keyword. Build image libraries for content creation, find visual assets for blog posts, or audit competitor imagery at scale. | Create skill folder, set Apify API token in `openclaw.json` |
| [Email Campaign Creator](https://apify.com/easyapi/email-campaign-creator?fpr=claw) | Skill | Turns product info into structured email campaigns with subject lines, body copy, and CTAs. Your agent drafts a 5-email nurture sequence from a single product description. | Create skill folder, set Apify API token in `openclaw.json` |
| [Transcript to LinkedIn Posts](https://apify.com/powerai/transcript-to-linkedin-posts-converter?fpr=claw) | Skill | Transforms transcripts into 10 LinkedIn posts using proven hook-contrarian frameworks. Record a video, transcribe it, and your agent repurposes it into a week of LinkedIn content. | Create skill folder, set Apify API token in `openclaw.json` |
| [Lead Nurturing Emails Creator](https://apify.com/powerai/lead-nurturing-emails-creator?fpr=claw) | Skill | Creates full email nurture sequences with personalized content, subject lines, and CTAs tailored to your funnel stage. Your agent builds the drip campaign while you focus on closing. | Create skill folder, set Apify API token in `openclaw.json` |

---

## 6. Ecommerce & Competitive Intelligence

Price monitoring, product research, review scraping, competitor tracking. If your client sells online, these APIs let your agent watch the market 24/7 and alert you when something changes.

| API | Pattern | Description + Use Case | Setup Hint |
|-----|---------|------------------------|------------|
| [Amazon Product Scraper](https://apify.com/datascoutapi/amazon-product-scraper?fpr=claw) | Skill | Extracts ASINs, pricing, reviews, specs, and seller data from all Amazon marketplaces in real-time. Your agent tracks competitor prices daily and alerts you when they drop below your threshold. | Create skill folder, set Apify API token in `openclaw.json` |
| [Google Shopping Scraper](https://apify.com/damilo/google-shopping-apify?fpr=claw) | Skill | Captures live product listings from Google Shopping with prices, ratings, sellers, and availability. Your agent compares your client's product prices against every competitor in Google Shopping. | Create skill folder, set Apify API token in `openclaw.json` |
| [eBay Scraper](https://apify.com/3x1t/ebay-scraper-ppr?fpr=claw) | Skill | Extracts product listings from eBay including prices, seller info, and item condition. Track sold prices on eBay to validate your pricing strategy. | Create skill folder, set Apify API token in `openclaw.json` |
| [Trustpilot Reviews Scraper](https://apify.com/thewolves/trustpilot-reviews-scraper?fpr=claw) | Skill | Extracts reviews at $0.50/1k. Your agent monitors your Trustpilot reviews daily, flags negatives immediately, and compiles a weekly sentiment report for your team. | Create skill folder, set Apify API token in `openclaw.json` |
| [AI Product Matcher](https://apify.com/equidem/ai-product-matcher?fpr=claw) | Skill | Matches products across multiple ecommerce sites using AI. You need dynamic pricing against competitors selling the same products on different platforms. This finds the matches automatically. | Create skill folder, set Apify API token in `openclaw.json` |

---

## 7. Productivity & Workspace

Google Calendar, Sheets, Slack, Discord, WhatsApp, WordPress, CRMs. The tools your agent uses to actually do things in the apps you already use. This is the output layer - where your scraped data, lead lists, and reports end up.

| API | Pattern | Description + Use Case | Setup Hint |
|-----|---------|------------------------|------------|
| [Google Sheet MCP Server](https://apify.com/bhansalisoft/google-sheet-mcp-server?fpr=claw) | MCP | Read, write, and update Google Sheets programmatically. Your agent logs every lead from WhatsApp conversations into a shared spreadsheet automatically. | Add MCP URL to config, authenticate with Google OAuth |
| [Google Calendar Create Event](https://apify.com/sambehnke/google-calendar-create-event?fpr=claw) | MCP | Creates Google Calendar events with title, time, attendees, and description. Someone messages "schedule a call with Sarah next Tuesday at 2pm" in WhatsApp, and the agent books it. | Add MCP URL to config, authenticate with Google OAuth |
| [Slack MCP](https://apify.com/parseforge/slack-mcp?fpr=claw) | MCP | Read channels, send messages, and manage threads in Slack workspaces. Your agent reads a support channel, drafts replies based on your docs, and posts them for your review. | Add MCP URL to config, set Slack Bot OAuth token |
| [Discord MCP Server](https://apify.com/bhansalisoft/discord-mcp-server?fpr=claw) | MCP | Send messages, read channels, and manage Discord server interactions. Your agent watches a community channel and auto-responds to FAQ questions. | Add MCP URL to config, set Discord bot token |
| [WhatsApp Cloud API MCP](https://apify.com/mdbm/whatsapp-cloud-api-mcp?fpr=claw) | MCP | Send and receive WhatsApp messages through the Business Cloud API. Your agent confirms appointments, sends follow-ups, or answers customer questions directly in WhatsApp. | Add MCP URL to config, set WhatsApp Business API credentials |
| [WordPress MCP Server](https://apify.com/extremescrapes/wordpress-mcp-server?fpr=claw) | MCP | Create, update, and publish WordPress posts and pages via the REST API. Your agent drafts a blog post from a research brief and publishes it as a draft for your review. | Add MCP URL to config, set WordPress site URL and application password |
| [HubSpot MCP Server](https://apify.com/anchor/hubspot-apify-mcp-server?fpr=claw) | MCP | Read and write HubSpot contacts, deals, and company records. Your agent creates a new contact in HubSpot whenever a lead fills out your WhatsApp intake form. | Add MCP URL to config, set HubSpot private app token |
| [Notion MCP Server](https://apify.com/agentify/notion-mcp-server?fpr=claw) | MCP | Read, create, and update Notion pages, databases, and blocks. Your agent dumps research findings, lead lists, or meeting notes directly into your Notion workspace. | Add MCP URL to config, set Notion integration token |
| [Gmail MCP Server](https://apify.com/agentify/gmail-mcp-server?fpr=claw) | MCP | Read, send, and search Gmail messages. Your agent sends follow-up emails to leads, checks for replies, and logs the conversation in your CRM. | Add MCP URL to config, authenticate with Google OAuth |

---

## 8. Automation & Orchestration

The glue. These connect OpenClaw to external automation platforms and make multi-step workflows possible. Use these to chain together the APIs from every other section into end-to-end pipelines.

| API | Pattern | Description + Use Case | Setup Hint |
|-----|---------|------------------------|------------|
| [Nova MCP Server](https://apify.com/sambehnke/nova-integrations-mcp-server?fpr=claw) | MCP | Dynamically loads any Apify actor as an MCP tool at runtime. Instead of setting up individual MCP servers, you tell the agent which actors to load and it wires them up on the fly. This is the Swiss army knife. | Add MCP URL to config, set Apify API token |
| [OpenAPI to MCP Converter](https://apify.com/theguide/openapi-to-mcp-converter?fpr=claw) | MCP | Converts any OpenAPI/Swagger spec into an MCP server your agent can call. Got a REST API with an OpenAPI spec? This turns it into native MCP tools without writing a custom skill. | Add MCP URL to config, provide the OpenAPI spec URL |
| [n8n Documentation MCP Server](https://apify.com/agentify/n8n-mcp-server?fpr=claw) | MCP | Searchable n8n node documentation so the agent understands workflow nodes. Your agent references n8n docs when you ask it to build or debug an n8n workflow from chat. | Add MCP URL to config, no API key required |
| [Natural Language Dataset Query](https://apify.com/apify/natural-language-dataset-query?fpr=claw) | MCP | Query Apify datasets using plain English instead of SQL or API calls. "Show me all leads from last week with email addresses" and the agent returns filtered results from your scraped data. | Add MCP URL to config, set Apify API token |
| [Google Maps MCP](https://apify.com/crawlerbros/google-maps-mcp?fpr=claw) | MCP | Business search, reviews, contact info, and directions from Google Maps. Your agent looks up local businesses, pulls ratings and contact details, and stages them as leads. | Add MCP URL to config, set Google Maps API key |

---

## More by category

Need something not on this list? Browse the full catalog:

- **Lead Generation** (3,452) > [LEAD-GENERATION-APIS-(3452)](./LEAD-GENERATION-APIS-(3452)/)
- **Social Media** (3,268) > [SOCIAL-MEDIA-APIS-(3268)](./SOCIAL-MEDIA-APIS-(3268)/)
- **Ecommerce** (2,440) > [ECOMMERCE-APIS-(2440)](./ECOMMERCE-APIS-(2440)/)
- **Automation** (4,825) > [AUTOMATION-APIS-(4825)](./AUTOMATION-APIS-(4825)/)
- **SEO Tools** (710) > [SEO-TOOLS-APIS-(710)](./SEO-TOOLS-APIS-(710)/)
- **MCP Servers** (131) > [MCP-SERVERS-APIS-(131)](./MCP-SERVERS-APIS-(131)/)
- **News** (590) > [NEWS-APIS-(590)](./NEWS-APIS-(590)/)
- **AI** (1,208) > [AI-APIS-(1208)](./AI-APIS-(1208)/)
- **Videos** (979) > [VIDEOS-APIS-(979)](./VIDEOS-APIS-(979)/)
- **Everything else** > [README > Table of Contents](./README.md#-table-of-contents)

---

**Start small.** Pick 2-3 APIs, wire them up, prove value, then add more. The full list (10,000+ APIs) is there when you need it.

[Back to main list](./README.md) | [OpenClaw focus and criteria](./OPENCLAW_FOCUS.md) | [Join The Operator Vault](./JOIN_THE_OPERATOR_VAULT.md)
