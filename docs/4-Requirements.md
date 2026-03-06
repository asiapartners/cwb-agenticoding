# 4.0 Product Requirements

## Define What to Build

### 4.0 Goal

Turn your research and idea into a **clear, actionable build plan**.

This is where you put on your **product manager** hat — clarifying what you're building, for whom, and what counts as success.

- **Estimated Time:** 10 minutes
- **Skills Developed:** Feature Definition, Product Requirements
- **Technology:** Copilot Chat

## Objective/Outcomes

By completing this module, you will be able to:

- Understand the essential sections of a Product Requirements Document (PRD)
- Translate research insights into specific product decisions
- Clearly separate MVP must-haves from stretch features
- Write user stories that guide both no-code and code-based builds
- Use AI (Copilot) to structure and draft a PRD quickly

## 4.1 Get Started

A PRD is the bridge between your idea and your build.

It answers:

- What problem are you solving?
- Who are you building for?
- What exactly will you build first (MVP) vs later (stretch goals)?
- How will you know if it’s working?

For this exercise, your PRD should be lightweight — just enough to keep you focused while building. You may eventually use this document to ground the model when prototyping depending on your platform.

## 4.2 Create a PRD

We'll utilize Copilot to help us craft a very high-level and lightweight Product Requirements Document.

### Generate the Document

#### Steps

1. Modify the below prompt as needed. As you are returning to your original conversation with Copilot that already has the context, you may not need to edit.
2. Copy the prompt
3. Continue your conversation and submit the prompt

#### Prompt

```text
I am creating a Product Requirements Document (PRD) for my project.

Please create a short lightweight PRD that includes:
1. Vision & Objectives (1–2 sentences)
2. User Stories (3–5 stories in the format "As a [user], I want [feature] so that [benefit]")
3. Feature List (separating MVP from nice-to-have/stretch goals)
4. Success Metrics (how we'll know it's working)
5. Constraints or Assumptions

Keep it concise and scoped so the MVP can be built in under 1 hour. Export the PRD as a markdown file.
```

### Generate the Markdown Text

Now that your PRD has been created, we'll try to generate Markdown text as most platforms or tools can utilize that.

#### Steps

1. Copy the prompt
2. Submit the prompt

#### Prompt

```text
# Product Requirements Document (PRD)

## 1. Vision & Objectives
Create a simple, single‑page interactive prototype that promotes inclusive practices in tech. The goal is to empower learners and leaders with quick, engaging tools that highlight equity and diversity.

## 2. User Stories
- As a **student**, I want to take a short quiz so that I can see how my strengths align with tech roles.  
- As a **tech leader**, I want a checklist of inclusive practices so that I can track progress easily.  
- As an **educator**, I want a drag‑drop activity so that I can teach allyship in a fun way.  
- As a **community member**, I want to visualize representation gaps so that I can understand where change is needed.  

## 3. Feature List
**MVP (≤1 hour build):**
- Single‑page quiz with 5–7 hardcoded questions  
- Checklist with toggle buttons and localStorage persistence  
- Simple bar chart visualization using hardcoded data  
- Drag‑drop activity with 3–4 cards  

**Stretch Goals:**
- Progress tracker with streaks  
- Export summary as PDF or image  
- Unlockable bonus scenarios or badges  

## 4. Success Metrics
- Users complete at least one activity (quiz, checklist, or drag‑drop) in under 5 minutes  
- Positive feedback on clarity and ease of use  
- At least 3 distinct audiences (students, leaders, educators) find the prototype relevant  

## 5. Constraints or Assumptions
- Must remain single‑page, front‑end only (HTML/JS or minimal React)  
- No authentication, routing, or external APIs  
- All data hardcoded into arrays or objects  
- State stored in memory or localStorage only  

```

### Try to Export as a Downloadable File

It likely generated a Markdown version of the PRD. Let's try to export that as a downloadable file. If it works, you'll get a link to download the file.

#### Steps

1. Copy the prompt
2. Submit the prompt
3. If successful, you'll receive a link to a downloadable file — click the link to download it. Otherwise, copy the generated markdown text, open Notepad, paste it, and save the file as `PRD.md`.

#### Prompt

```text
Export as a downloadable file
```

## 4.3 Review and Adjust

- **Check scope:** MVP features should be achievable in the time limit
- **Simplify user stories:** Keep them high-level so they're easy to translate into a build
- **Confirm success metrics:** They should be measurable (even if simple)
- **Move extras to stretch goals** so they don't distract from the core build

## 4.4 Save Your Product Requirements Document

Save your PRD so you can reference it when building your prototype.

### Steps

1. Once Copilot has generated your PRD, **select all the text** in the response (click and drag, or use Ctrl+A on Windows / Cmd+A on Mac)
2. **Copy the text** (Ctrl+C on Windows / Cmd+C on Mac, or right-click > Copy)
3. Open your preferred text editor or word processor where you saved your previous work (Word, Google Docs, Notepad/TextEdit, OneNote, Notion, etc.)
4. **Paste the PRD** (Ctrl+V on Windows / Cmd+V on Mac) into your document
5. If you requested a markdown file, save it as `PRD.md` or add it to your existing notes document
6. Keep this PRD handy—it's your blueprint for the prototype build phase

> **Tip:** Your PRD is the roadmap for your build. Reference the user stories and feature list directly when coding or designing your prototype.

## 4.5 Optional: Visualize a Screen

If you want an early look at your app's feel, you can ask Copilot for a quick screen concept.

### Steps

1. Copy the prompt
2. Continue your conversation and submit the prompt

### Prompt

```text
Based on my PRD, create an image of a simple mockup of the main or starting screen.
```

## 4.6 Optional: Save Your Visual

If you generated a mockup or visual representation of your app:

1. Click on the image thumbnail in Copilot's response
2. Select the **Download** icon to save the image
3. Save it in the same folder as your other project files
4. You can use this visual as a reference when building your prototype

## Navigation

- Previous: [3.0 Branding](3-Branding.md)
- Next: [5.0 Prototype](5-Prototype.md)
