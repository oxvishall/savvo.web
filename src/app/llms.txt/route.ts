import { llmsTxt } from "@/lib/llms";

// Static: prerendered at build time.
export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
