# 2.0 Research

## Validate and Explore Your Idea

### 2.0 Goal

Now that you have a scoped project idea, it's time to **validate it** and **understand your domain**.

This is where you act as a **product manager** and **market researcher** — identifying trends, finding competitors, and uncovering insights that will help you make smarter design decisions.

- **Estimated Time:** 15 minutes
- **Skills Developed:** Market Research, Competitive Analysis
- **Technology:** Copilot Chat

## Objective/Outcomes

By completing this module, you will be able to:

- Use **Copilot Chat** to perform targeted market and competitive analysis
- Identify trends, facts, and insights relevant to your concept
- Quickly evaluate the viability and potential impact of your idea
- Summarize findings into a **research brief** you can refer to in later modules
- Use research to influence **branding, feature prioritization, and prototype design**

## 2.1 Get Started

This step ensures you're not building in a vacuum.

Good research helps you:

- Spot opportunities your competitors missed
- Understand your audience's actual needs
- See what's working well in similar products — and what's not

You'll capture your findings in a **short research document**.

Think of it as the "why" and "what" before you start building.

## 2.2 Get Your Project Information

We will continue our conversation in Copilot. Before we enlist Researcher Agent, let's get a structured representation of our project details.

### Steps

1. Copy the prompt
2. Submit the prompt

### Prompt

```text
Create a json representation format of the idea based on the table
```

## 2.3 Use Copilot Chat for Research

Now you'll use **Copilot Chat** to research your project idea. The prompt below is designed to gather market insights, competitor analysis, and help you understand your target audience—all within the constraints of building a simple, beginner-friendly prototype.

### Steps

1. Open **Copilot Chat** (copilot.microsoft.com or your preferred Copilot interface)
2. You can continue in your existing conversation or start a new chat focused on research
3. Copy the research prompt below
4. Before submitting, edit the prompt and replace `[INSERT PROJECT JSON]` with the JSON structure you created in step 2.2
5. Submit the modified prompt to Copilot
6. Review the research results. Copilot will provide five tables covering trends, competitors, audience insights, differentiators, and design inspiration
7. If you need more detail on any section, ask follow-up questions like "Can you expand on the competitor analysis?" or "What other differentiators could work for beginners?"

### Prompt

```text
You are my Product Research assistant. I'm working on:
Trends / Facts

| Claim                                   | Why it matters                          | Source | Date |
|-----------------------------------------|-----------------------------------------|--------|------|
| Single-page prototypes lower barriers   | Easier entry for beginners               | Smashing Magazine | 01/2025 |
| Quizzes drive engagement in learning    | Interactive formats boost retention      | EdTech Magazine | 11/2024 |
| Dashboards popular for quick insights   | Visual summaries aid decision-making     | UX Collective | 09/2024 |
| Drag-drop games improve usability       | Simple mechanics encourage exploration   | Nielsen Norman Group | 07/2024 |
| LocalStorage supports lightweight state | Enables persistence without backend      | MDN Docs | 02/2025 |

Competitors

| Name/Link | What it is | Engagement hook | What they do well | Note for us (beginner-feasible twist) |
|-----------|------------|-----------------|------------------|---------------------------------------|
| Kahoot (kahoot.com) | Quiz platform | Live multiplayer quizzes | Fun, competitive learning | Build single-page static quiz |
| Google Data Studio | Data visualization tool | Interactive charts | Clear visual dashboards | Emulate with hardcoded chart |
| Trello | Task board app | Drag-drop cards | Simple, intuitive UI | Make mini drag-drop checklist |
| Flippity | Classroom games | Templates for teachers | Easy setup, playful formats | Create single-page quiz/game |
| Notion | Workspace tool | Modular blocks | Flexible layouts | Simplify to static dashboard view |

Audience Insights

| Need/Behavior | Why it happens | Implication for our Minimum Viable Product (MVP) |
|---------------|----------------|--------------------------------------------------|
| Quick feedback | Learners want instant results | Include immediate score or progress bar |
| Visual clarity | Users prefer simple visuals | Use clean charts or grids |
| Low friction | Beginners avoid complex setup | No login, single-page interaction |

Differentiators

| Differentiator | How it helps | 1-line build hint (front-end only) |
|----------------|--------------|------------------------------------|
| Drag-drop play | Boosts engagement | Use draggable divs with CSS |
| Instant scoring | Keeps users motivated | Simple JS tally on submit |
| Persistent checklist | Encourages habit | Save state in localStorage |
| Color-coded visuals | Improves clarity | Apply CSS classes for categories |
| Scenario cards | Adds context | Hardcode card array with flip effect |

Alternative Vibe Words

| Word      | Tone cue        | Quick UI cue (color/type/layout) |
|-----------|-----------------|----------------------------------|
| Sleek     | Professional    | Dark gray + sans-serif           |
| Playful   | Fun, lighthearted| Bright pastel + rounded buttons  |
| Minimal   | Focused, clean  | White space + thin lines         |
| Vibrant   | Energetic       | Bold colors + large headings     |
| Retro     | Nostalgic       | Pixel font + blocky layout       |


SCOPE RULES (BEGINNER, LOW-COMPLEXITY):
- Keep ideas buildable as a single-page front-end (no auth, no external APIs, minimal state).
- If suggesting competitors/inspiration, prefer products that can be emulated without backends or complex data.

RESEARCH MODE:
- If browsing is available, use recent, credible sources. Prefer official docs, reputable media, or case studies.
- For every factual claim, include a source title + link + month/year. If uncertain, label as "emerging/unclear".

TASKS (KEEP IT TIGHT):
1) Trends / Facts — 5 concise items relevant to the domain AND the chosen [format].
   Columns: Claim | Why it matters | Source | Date (MM/YYYY)
2) Competitors — 3–5 direct or analogous products.
   Columns: Name/Link | What it is | Engagement hook | What they do well | Note for us (beginner-feasible twist)
   • At least 1 should match our [format]; at least 1 can be an adjacent inspiration.
3) Audience Insights — 3 items.
   Columns: Need/Behavior | Why it happens | Implication for our Minimum Viable Product (MVP)
4) Differentiators — 3–5 crisp options that fit beginner constraints.
   Columns: Differentiator | How it helps | 1-line build hint (front-end only)
5) Alternative Vibe Words — 3–5 options.
   Columns: Word | Tone cue | Quick UI cue (color/type/layout)

QUALITY CHECK (do silently before output):
- No claims without a source if you used the web. If no good source, mark "emerging/unclear".
- Avoid suggestions that require servers, auth, or complex data.
- Keep each cell ≤ ~18 words.

OUTPUT FORMAT (return ONLY these five tables, in order, no extra text):
- Trends / Facts
- Competitors
- Audience Insights
- Differentiators
- Alternative Vibe Words
```

> ⚠️ **Why JSON?**  
> We pass a tiny JSON "project profile" between prompts so the next step can parse exact fields removing guesswork as prose can drift.

## 2.4 Interpret and Refine

Once you get the research back:

1. **Highlight insights** that surprise you — these often lead to strong differentiators
2. **Note commonalities** between competitors — you may want to borrow successful patterns
3. **Refine your vibe or aesthetic words** if better ones come up
4. **Update your MVP features** if research suggests an easier or more impactful scope

## 2.5 Save Your Research Brief

Save your research output so you can reference it throughout the rest of the challenge.

### Steps

1. Once Copilot has provided your research results, **select all the text** in the response (you can click and drag, or use Ctrl+A on Windows / Cmd+A on Mac if clicking inside the response area)
2. **Copy the text** (Ctrl+C on Windows / Cmd+C on Mac, or right-click > Copy)
3. Open your preferred text editor or word processor:
   - Microsoft Word
   - Google Docs
   - Notepad (Windows) or TextEdit (Mac)
   - OneNote
   - Notion or similar note-taking apps
4. **Paste the research** (Ctrl+V on Windows / Cmd+V on Mac) into your document and save it with a clear name like "Project Research - [Your Idea Name]"
5. Keep this research handy—you'll reference it in the next steps for branding and product requirements

> **Tip:** Consider keeping all your workshop outputs in one document or folder so you can easily reference them as you progress through each step.

## Navigation

- Previous: [1.0 Idea Generation](1-Ideation.md)
- Next: [3.0 Branding](3-Branding.md)
