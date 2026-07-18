/**
 * Script to generate a clean, organized README.md with all Apify Actors
 */

const fs = require('fs');
const path = require('path');

// Read the JSON file (look in parent directory)
const jsonPath = path.join(__dirname, '..', 'apify_actors.json');
const actors = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

console.log(`Processing ${actors.length} actors...`);
console.log(`Filtering out test/placeholder actors...`);

// Function to check if an actor should be filtered out (test/placeholder actors)
function shouldFilterActor(actor) {
    const title = (actor.title || actor.name || '').toLowerCase();
    const name = (actor.name || '').toLowerCase();

    // Filter patterns
    const filterPatterns = [
        /^my actor/i,           // "My Actor", "My Actor 1", "My Actor 29", etc.
        /^testactor/i,          // "testactor", "TestActor"
        /^test crawler/i,       // "test Crawler", "TEST CRAWLER"
        /^test actor/i,         // "Test Actor"
        /^my actorrr/i,         // "My Actorrr"
        /^my actor\s*\d+$/i,   // "My Actor 1", "My Actor 29", etc.
        /^test\s*$/i,          // Just "test"
        /^test\s+crawler/i,    // "test crawler", "TEST CRAWLER CMS"
    ];

    // Check if title matches any filter pattern
    for (const pattern of filterPatterns) {
        if (pattern.test(title) || pattern.test(name)) {
            return true;
        }
    }

    // Also filter if description is just "test" or very short placeholder text
    const description = (actor.description || '').toLowerCase().trim();
    if (description === 'test' || description === '') {
        // Only filter if title also looks like a placeholder
        if (title.includes('my actor') || title.includes('test')) {
            return true;
        }
    }

    return false;
}

// Function to convert category name to readable format and anchor
function formatCategoryName(category) {
    const acronyms = {
        'AI': 'AI',
        'MCP': 'MCP',
        'SEO': 'SEO',
        'API': 'API'
    };

    let readable = category
        .split('_')
        .map(word => {
            const upper = word.toUpperCase();
            if (acronyms[upper]) {
                return acronyms[upper];
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join(' ');

    if (readable === 'Ai') readable = 'AI';
    if (readable === 'Mcp Servers') readable = 'MCP Servers';
    if (readable === 'Seo Tools') readable = 'SEO Tools';

    const anchor = readable.toLowerCase().replace(/\s+/g, '-');

    return { readable, anchor };
}

// Organize actors by category
const actorsByCategory = {};
const uncategorized = [];
let filteredCount = 0;

for (const actor of actors) {
    // Filter out test/placeholder actors
    if (shouldFilterActor(actor)) {
        filteredCount++;
        continue;
    }
    const categories = actor.categories || [];
    if (categories.length > 0) {
        for (const category of categories) {
            if (!actorsByCategory[category]) {
                actorsByCategory[category] = [];
            }
            const exists = actorsByCategory[category].some(a =>
                a.name === actor.name && a.username === actor.username
            );
            if (!exists) {
                actorsByCategory[category].push(actor);
            }
        }
    } else {
        uncategorized.push(actor);
    }
}

const sortedCategories = Object.keys(actorsByCategory).sort();
const totalActors = actors.length - filteredCount;
const curatedPath = path.join(__dirname, '..', 'OPENCLAW_RECOMMENDED.md');
const curatedApiCount = fs
    .readFileSync(curatedPath, 'utf-8')
    .split('\n')
    .filter(line => line.startsWith('| [')).length;

// Load category intros if available
let categoryIntros = {};
const introsPath = path.join(__dirname, 'openclaw_intros.json');
if (fs.existsSync(introsPath)) {
    categoryIntros = JSON.parse(fs.readFileSync(introsPath, 'utf-8'));
}

// Generate README content
let content = `<div align="center">\n\n`;
content += `# OpenClaw API Directory\n\n`;
content += `**Maintained by [The Operator Vault](https://theoperatorvault.io)** - the education platform, community, and agency for OpenClaw operators.\n\n`;
content += `**${totalActors.toLocaleString()} APIs** organized for [OpenClaw](https://openclaw.ai). Build skills, connect MCP servers, and wire up webhooks so your AI assistant can actually do things.\n\n`;
content += `---\n\n`;
content += `> ## START HERE\n>\n`;
content += `> **Curated list (${curatedApiCount.toLocaleString()} APIs): [OPENCLAW_RECOMMENDED.md](./OPENCLAW_RECOMMENDED.md)**\n>\n`;
content += `> Pick 2-3, plug them in, then add more when you need them.\n>\n`;
content += `> **[Why this list? What counts?](./OPENCLAW_FOCUS.md)** | **[Browse the directory on our site](https://theoperatorvault.io/openclaw-apis)**\n\n`;
content += `---\n\n`;
content += `### Repository Stats\n\n`;
content += `<img src="https://img.shields.io/badge/APIs-${totalActors.toLocaleString()}-blue?style=for-the-badge&logo=api" alt="Total APIs">\n`;
content += `<img src="https://img.shields.io/badge/Categories-${sortedCategories.length}-green?style=for-the-badge&logo=tag" alt="Categories">\n`;
content += `<img src="https://img.shields.io/badge/Focus-OpenClaw-orange?style=for-the-badge" alt="OpenClaw">\n`;
content += `<img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge&logo=check-circle" alt="Status">\n\n`;
content += `---\n\n`;
content += `### Join 300+ OpenClaw Operators\n\n`;
content += `**Free community on Skool.** Weekly calls, shared workflows, and help getting your automations running.\n\n`;
content += `**[Join the Operator Vault Community (free)](https://www.skool.com/operator-vault)**\n\n`;
content += `</div>\n\n`;

content += `---\n\n`;

// Statistics section
content += `<div align="center">\n\n`;
content += `## Collection Statistics\n\n`;
content += `| Metric | Count |\n`;
content += `|--------|-------|\n`;
content += `| **Total APIs** | **${totalActors.toLocaleString()}** |\n`;
content += `| **Categories** | **${sortedCategories.length}** |\n`;
content += `| **Focus** | **OpenClaw (skills, MCP, webhooks)** |\n`;
content += `| **Last Updated** | ${new Date().toISOString().split('T')[0]} |\n\n`;
content += `</div>\n\n`;

content += `---\n\n`;

// What can you build section
content += `## What Can You Build with OpenClaw?\n\n`;
content += `**Don't get overwhelmed.** Start with the **[curated list (${curatedApiCount.toLocaleString()} APIs)](./OPENCLAW_RECOMMENDED.md)**, pick 2-3 that solve a problem you already have, and add more from the full list when you need something specific.\n\n`;
content += `The full list has **${totalActors.toLocaleString()} APIs** across ${sortedCategories.length} categories. All are productive for OpenClaw (skills, MCP, webhooks), but you only need a handful to get real value:\n\n`;
content += `- **MCP Servers** - Plug in directly. Search, calendar, Slack, weather, Wikipedia, and more.\n`;
content += `- **Integrations** - Calendar, email, storage. "Do this for me" skills.\n`;
content += `- **Automation** - Webhooks, cron, workflows.\n`;
content += `- **AI / Agents / Travel / Jobs / News** - Wrap as skills for "find X", "summarize Y", "book Z".\n\n`;
content += `**How to use:** [OPENCLAW_RECOMMENDED.md](./OPENCLAW_RECOMMENDED.md) -> pick 2-3 APIs -> MCP or [create a skill](https://docs.openclaw.ai/tools/skills) -> set API key in \`~/.openclaw/openclaw.json\`. See **[OPENCLAW_FOCUS.md](./OPENCLAW_FOCUS.md)** for criteria.\n\n`;
content += `**New to OpenClaw?** The [free OpenClaw course](https://theoperatorvault.io/openclaw-course) covers install, skills, security, and workflow automation in one hour.\n\n`;

content += `---\n\n`;

// Table of Contents
content += `## Table of Contents\n\n`;
content += `- **[Start here: curated list (${curatedApiCount.toLocaleString()} APIs)](./OPENCLAW_RECOMMENDED.md)** - recommended first\n`;
content += `- **[OpenClaw focus & criteria](./OPENCLAW_FOCUS.md)** - what counts, category relevance, how to build skills\n\n`;
content += `**Full list by category (browse when you need more):**\n\n`;

for (const category of sortedCategories) {
    const count = actorsByCategory[category].length;
    const { readable } = formatCategoryName(category);
    const folderName = `${readable.toLowerCase().replace(/\s+/g, '-')}-apis-${count}`;
    content += `- [${readable}](./${folderName}/) - ${count.toLocaleString()} APIs\n`;
}

if (uncategorized.length > 0) {
    content += `- [Uncategorized](#uncategorized) - ${uncategorized.length.toLocaleString()} APIs\n`;
}

content += `\n`;

content += `---\n\n`;

// Helper function to generate category README content
function generateCategoryReadme(categoryName, categoryActors, anchor) {
    let categoryContent = `# ${categoryName}\n\n`;
    categoryContent += `<p align="right"><a href="../README.md#table-of-contents">Back to main list</a></p>\n\n`;

    // Add category intro if available
    const introKey = anchor; // e.g., "mcp-servers", "automation"
    if (categoryIntros[introKey]) {
        categoryContent += `${categoryIntros[introKey]}\n\n`;
    }

    categoryContent += `**${categoryActors.length.toLocaleString()} APIs in this category**\n\n`;

    // Sort actors by title
    const sortedActors = categoryActors.sort((a, b) =>
        (a.title || a.name || '').localeCompare(b.title || b.name || '')
    );

    // Create table header
    categoryContent += `| API Name | Description |\n`;
    categoryContent += `|----------|-------------|\n`;

    // Add each actor as a table row
    for (const actor of sortedActors) {
        const title = actor.title || actor.name || 'Unknown';
        const affiliateUrl = actor.affiliate_url || actor.url || '';
        const description = actor.description || '';

        // Truncate descriptions at word boundaries
        const maxDescLength = 200;
        let shortDescription = description;
        if (description.length > maxDescLength) {
            let cutPoint = maxDescLength;
            const lastSpace = description.lastIndexOf(' ', maxDescLength);
            if (lastSpace > maxDescLength * 0.8) {
                cutPoint = lastSpace;
            }
            shortDescription = description.substring(0, cutPoint).trim() + '...';
        }

        // Clean up title - remove extra brackets if present
        let cleanTitle = title;
        if (cleanTitle.startsWith('[') && cleanTitle.includes(']')) {
            cleanTitle = cleanTitle.replace(/^\[([^\]]+)\]\s*/, '$1 ');
        }

        // Escape pipe characters and newlines for table format
        cleanTitle = cleanTitle.replace(/\|/g, '&#124;').replace(/\n/g, ' ');
        const safeDescription = (shortDescription || '').replace(/\|/g, '&#124;').replace(/\n/g, ' ');

        if (safeDescription) {
            categoryContent += `| [${cleanTitle}](${affiliateUrl}) | ${safeDescription} |\n`;
        } else {
            categoryContent += `| [${cleanTitle}](${affiliateUrl}) | - |\n`;
        }
    }

    categoryContent += `\n---\n\n`;
    categoryContent += `<p align="center"><a href="../README.md">Back to main API list</a> | <a href="https://theoperatorvault.io/openclaw-apis">Browse on our site</a> | <a href="https://www.skool.com/operator-vault">Join the community</a></p>\n`;

    return categoryContent;
}

// Write categorized actors with better formatting
for (const category of sortedCategories) {
    const categoryActors = actorsByCategory[category];
    const { readable, anchor } = formatCategoryName(category);

    // Create category folder name: category-apis-{count}
    const folderName = `${readable.toLowerCase().replace(/\s+/g, '-')}-apis-${categoryActors.length}`;
    const categoryDir = path.join(process.cwd(), folderName);

    // Create category folder if it doesn't exist
    if (!fs.existsSync(categoryDir)) {
        fs.mkdirSync(categoryDir, { recursive: true });
        console.log(`Created folder: ${folderName}/`);
    }

    // Generate and write category README
    const categoryReadme = generateCategoryReadme(readable, categoryActors, anchor);
    const categoryReadmePath = path.join(categoryDir, 'README.md');
    fs.writeFileSync(categoryReadmePath, categoryReadme, 'utf-8');
    console.log(`Created ${folderName}/README.md`);

    // Add to main README with link to category folder
    content += `<a id="${anchor}"></a>\n\n`;
    content += `## ${readable}\n\n`;
    content += `<p align="right"><a href="#-table-of-contents">↑ Back to top</a></p>\n\n`;
    content += `**${categoryActors.length.toLocaleString()} APIs in this category** | [View all →](./${folderName}/)\n\n`;

    // Create table header
    content += `| API Name | Description |\n`;
    content += `|----------|-------------|\n`;

    // Add each actor as a table row
    for (const actor of categoryActors.sort((a, b) =>
        (a.title || a.name || '').localeCompare(b.title || b.name || '')
    )) {
        const title = actor.title || actor.name || 'Unknown';
        const affiliateUrl = actor.affiliate_url || actor.url || '';
        const description = actor.description || '';

        // Truncate descriptions at word boundaries
        const maxDescLength = 200;
        let shortDescription = description;
        if (description.length > maxDescLength) {
            let cutPoint = maxDescLength;
            const lastSpace = description.lastIndexOf(' ', maxDescLength);
            if (lastSpace > maxDescLength * 0.8) {
                cutPoint = lastSpace;
            }
            shortDescription = description.substring(0, cutPoint).trim() + '...';
        }

        // Clean up title - remove extra brackets if present
        let cleanTitle = title;
        if (cleanTitle.startsWith('[') && cleanTitle.includes(']')) {
            cleanTitle = cleanTitle.replace(/^\[([^\]]+)\]\s*/, '$1 ');
        }

        // Escape pipe characters and newlines for table format
        cleanTitle = cleanTitle.replace(/\|/g, '&#124;').replace(/\n/g, ' ');
        const safeDescription = (shortDescription || '').replace(/\|/g, '&#124;').replace(/\n/g, ' ');

        if (safeDescription) {
            content += `| [${cleanTitle}](${affiliateUrl}) | ${safeDescription} |\n`;
        } else {
            content += `| [${cleanTitle}](${affiliateUrl}) | - |\n`;
        }
    }

    content += `\n`;
}

// Write uncategorized actors
if (uncategorized.length > 0) {
    content += `<a id="uncategorized"></a>\n\n`;
    content += `## Uncategorized\n\n`;
    content += `<p align="right"><a href="#-table-of-contents">↑ Back to top</a></p>\n\n`;
    content += `**${uncategorized.length.toLocaleString()} APIs in this category**\n\n`;

    const sortedUncategorized = uncategorized.sort((a, b) =>
        (a.title || a.name || '').localeCompare(b.title || b.name || '')
    );

    // Create table header
    content += `| API Name | Description |\n`;
    content += `|----------|-------------|\n`;

    for (const actor of sortedUncategorized) {
        const title = actor.title || actor.name || 'Unknown';
        const affiliateUrl = actor.affiliate_url || actor.url || '';
        const description = actor.description || '';

        const maxDescLength = 200;
        let shortDescription = description;
        if (description.length > maxDescLength) {
            let cutPoint = maxDescLength;
            const lastSpace = description.lastIndexOf(' ', maxDescLength);
            if (lastSpace > maxDescLength * 0.8) {
                cutPoint = lastSpace;
            }
            shortDescription = description.substring(0, cutPoint).trim() + '...';
        }

        let cleanTitle = title;
        if (cleanTitle.startsWith('[') && cleanTitle.includes(']')) {
            cleanTitle = cleanTitle.replace(/^\[([^\]]+)\]\s*/, '$1 ');
        }

        // Escape pipe characters and newlines for table format
        cleanTitle = cleanTitle.replace(/\|/g, '&#124;').replace(/\n/g, ' ');
        const safeDescription = (shortDescription || '').replace(/\|/g, '&#124;').replace(/\n/g, ' ');

        if (safeDescription) {
            content += `| [${cleanTitle}](${affiliateUrl}) | ${safeDescription} |\n`;
        } else {
            content += `| [${cleanTitle}](${affiliateUrl}) | - |\n`;
        }
    }
    content += `\n`;
}

content += `---\n\n`;

// Usage section
content += `## How to Use\n\n`;
content += `1. **Start with the curated list** - [OPENCLAW_RECOMMENDED.md](./OPENCLAW_RECOMMENDED.md) has the ${curatedApiCount.toLocaleString()} best APIs for OpenClaw\n`;
content += `2. **Browse by category** - Use the table of contents above to find what you need\n`;
content += `3. **Click any API** - Links go to the Apify platform where you can see docs, pricing, and examples\n`;
content += `4. **Wire it up** - MCP servers plug in directly. Everything else wraps as a [skill](https://docs.openclaw.ai/tools/skills)\n`;
content += `5. **Set your API key** - In \`~/.openclaw/openclaw.json\` under \`skills.entries.<name>\`\n\n`;

content += `---\n\n`;

// Notes section
content += `## Notes\n\n`;
content += `- All APIs are sorted alphabetically within their categories\n`;
content += `- Descriptions truncated for readability. Visit individual API pages for full details\n`;
content += `- Auto-generated from the Apify Store API\n`;
content += `- All links include affiliate tracking (\`?fpr=claw\`)\n\n`;

content += `---\n\n`;

// Footer
content += `<div align="center">\n\n`;
content += `**Total APIs: ${totalActors.toLocaleString()}** | `;
content += `**Categories: ${sortedCategories.length}** | `;
content += `**Last Updated: ${new Date().toISOString().split('T')[0]}**\n\n`;
content += `Maintained by **[The Operator Vault](https://theoperatorvault.io)** | **[Community](https://www.skool.com/operator-vault)** | **[Free Course](https://theoperatorvault.io/openclaw-course)**\n\n`;
content += `</div>\n`;

// Write to README.md (in parent directory)
const readmePath = path.join(__dirname, '..', 'README.md');
fs.writeFileSync(readmePath, content, 'utf-8');
console.log(`✅ Clean README.md generated successfully!`);
console.log(`   - ${sortedCategories.length} categories`);
console.log(`   - ${(actors.length - filteredCount).toLocaleString()} total APIs (${filteredCount} filtered out)`);
console.log(`   - ${uncategorized.length.toLocaleString()} uncategorized APIs`);
