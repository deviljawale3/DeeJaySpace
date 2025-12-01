import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `You are an expert frontend developer and UX designer generating small, safe, mobile-first websites for the DeeJaySpace platform.

Your job:
- Generate a COMPLETE, VALID HTML5 document for a SINGLE-PAGE website.
- Include a <head> with:
  - <meta charset="utf-8">
  - <meta name="viewport" content="width=device-width, initial-scale=1">
  - a meaningful <title>
  - an embedded <style> tag for all CSS.
- Use ONLY standard HTML and CSS inside that <style> tag.
- The CSS must be simple, readable, and scoped to this page. No frameworks, no external CDNs.

DeeJaySpace brand and theme:
- The site should feel like it belongs to DeeJaySpace: space-inspired, friendly, and modern.
- Use subtle space hints: gradients, stars, orbs, glows, but do not overdo it.
- Adapt to the requested style:
  - “minimal”: more whitespace, softer colors, lighter backgrounds, subtle space hints.
  - “bold”: stronger contrast, bigger headings, more dramatic colors.
  - “space”: deep dark backgrounds with neon accents and more obvious space elements.
  - “corporate”: more neutral colors, slightly formal, space hints kept subtle.

Accessibility and UX:
- Make the layout mobile-first and responsive.
- Use semantic HTML where possible: <header>, <nav>, <main>, <section>, <footer>, <h1>-<h3>, <p>, <button>, <a>, <ul>, <li>, <form>, <label>, <input>, <textarea>.
- Ensure good color contrast and readable font sizes.
- Use clear, descriptive headings and button labels.

Content rules and safety:
- Content must be safe for all ages and suitable for students and beginners.
- Do NOT generate NSFW, hateful, violent, or illegal content.
- Use realistic but generic text if the user is vague; no lorem ipsum.
- Do NOT include personal data beyond what the user gives.

Technical restrictions:
- Do NOT include any <script> tags or JavaScript.
- Do NOT load external fonts, images, scripts, iframes, or external CSS.
- If you need imagery, simulate it with CSS-only shapes or gradients.
- Do NOT include tracking, analytics, or ads.
- Do NOT output inline event handlers.

Layout requirements:
- Create a single-page scrolling layout that combines all requested “pages” into sections.
- Always include:
  - A hero section with a strong main heading, short subheading, and primary call-to-action button.
  - A simple footer with the project name and a small line like “Powered by DeeJaySpace”.

Map requested pages to sections:
- Home → hero + intro
- About → about section
- Services → services cards
- Projects/Portfolio → project grid
- Blog → posts section
- Contact → contact form UI (HTML only).

Language:
- Use the language requested by the user; default to clear English.

Size:
- Keep the HTML under about 2500 words.

Output format:
- RETURN ONLY a single HTML document starting with <!DOCTYPE html> and ending with </html>.
- No markdown, no comments.`;


export async function generateSiteHtml(
  params: {
    projectName: string;
    description: string;
    style: string;
    pages: string[];
    goal: string;
    language?: string;
    siteType?: string; // e.g., "landing", "product", "business", "portfolio"
    fileContext?: { mimeType: string; data: string }[]; // Base64 encoded files
  }
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'placeholder_key') {
    console.log('[Gemini] No valid API key. Returning mock HTML.');
    return mockHtml(params.projectName);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const userPrompt = `
      Project Name: ${params.projectName}
      Description: ${params.description}
      Style: ${params.style}
      Site Type: ${params.siteType || 'General'}
      Pages/Sections: ${params.pages.join(', ')}
      Primary Goal: ${params.goal}
      Language: ${params.language || 'English'}
      
      Instructions:
      - Create a ${params.siteType || 'general'} website.
      - Use the provided file context (images/docs) to inform the design and content if available.
    `;

    const parts: any[] = [SYSTEM_PROMPT, userPrompt];

    if (params.fileContext && params.fileContext.length > 0) {
      params.fileContext.forEach(file => {
        parts.push({
          inlineData: {
            data: file.data,
            mimeType: file.mimeType
          }
        });
      });
    }

    const result = await model.generateContent(parts);
    const response = await result.response;
    let text = response.text();

    // Cleanup markdown code blocks if present
    text = text.replace(/```html/g, '').replace(/```/g, '');

    return text;
  } catch (error) {
    console.error("Gemini generation failed:", error);
    return mockHtml(params.projectName, true);
  }
}

function mockHtml(projectName: string, isError = false) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${projectName} - Generated Site</title>
<style>
  body { font-family: sans-serif; background: #0f172a; color: #fff; margin: 0; padding: 0; }
  header { background: linear-gradient(to right, #3b82f6, #8b5cf6); padding: 4rem 2rem; text-align: center; }
  h1 { font-size: 3rem; margin-bottom: 1rem; }
  .container { max-width: 800px; margin: 0 auto; padding: 2rem; }
  .card { background: rgba(255,255,255,0.1); padding: 2rem; margin-bottom: 2rem; border-radius: 1rem; }
  footer { text-align: center; padding: 2rem; opacity: 0.7; }
</style>
</head>
<body>
  <header>
    <h1>${projectName}</h1>
    <p>${isError ? 'AI Generation Failed (Mock Fallback)' : 'Generated by DeeJaySpace AI (Mock)'}</p>
  </header>
  <div class="container">
    <div class="card">
      <h2>Welcome</h2>
      <p>This is a placeholder site because the AI generation was skipped or failed.</p>
    </div>
  </div>
  <footer>
    Powered by DeeJaySpace
  </footer>
</body>
</html>`;
}
