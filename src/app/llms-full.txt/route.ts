import { llmsFullTxt } from "@/lib/llms";

// Static: prerendered at build time.
export function GET() {
  return new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
