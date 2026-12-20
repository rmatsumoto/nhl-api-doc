import { llmsFullTxt } from "@/lib/markdown-export";
import { siteOrigin } from "@/lib/site";

export function GET() {
  return new Response(llmsFullTxt(siteOrigin()), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
