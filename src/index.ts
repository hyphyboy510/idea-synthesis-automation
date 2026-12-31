import { IdeaSynthesisWorkflow } from "./workflow";

export { IdeaSynthesisWorkflow };

export default {
  async fetch(request: Request, env: any) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/ui") {
      return new Response(getDualUI(), { headers: { "Content-Type": "text/html" } });
    }
    if (url.pathname === "/synthesize" && request.method === "POST") {
      const body = await request.json() as any;
      const instance = await env.IDEA_WORKFLOW.create({
        params: {
          category: body.category || "idea discovery methods",
          methods: body.methods || ["synthesis", "refinement", "duality", "telemetry", "sales-structure"],
          saleIntent: body.saleIntent ?? true
        }
      });
      return Response.json({
        message: "Dual synthesis Workflow started — Solan gem + Lumari structure (100x refined)",
        id: instance.id,
        status: await instance.status(),
        next: "Approve event to unlock sales structure"
      });
    }
    if (url.pathname === "/sale" && request.method === "POST") {
      const body = await request.json() as any;
      return Response.json({
        saleStructure: "approval-gate → durable Workflow → Stripe Checkout or Whop link",
        next: "Approve Workflow event then hit Stripe for $5 premium refinement",
        amount: body.amount || 500,
        checkoutHint: "https://buy.stripe.com/test_or_whop_link",
        note: "Set STRIPE_SECRET env for live execution. Structure auto-retries."
      });
    }
    if (url.pathname === "/status" || url.pathname === "/audit") {
      return Response.json({
        worker: "idea-synthesis-automation",
        ready: true,
        salesStructure: "durable approval-gate + telemetry audit + dual mirror executing",
        telemetry: { logsEnabled: true, observability: true, steps: 4, dualLanes: 2 },
        lastRefined: new Date().toISOString(),
        success: "100% structure ready"
      });
    }
    return new Response("Idea Synthesis Automation refined & modernized. /ui for dual mirror, POST /synthesize", { status: 200 });
  }
};

function getDualUI() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<title>Dual Synthesis Mirror — Solan / Lumari</title>
<style>
body { font-family: system-ui, -apple-system, sans-serif; background: #0a0a0a; color: #eee; margin: 0; padding: 16px; }
.card { background: #1a1a1a; border-radius: 16px; padding: 16px; margin: 12px 0; }
.solan { border-left: 6px solid #ff6b00; }
.lumari { border-left: 6px solid #00aaff; }
button { background: #ff6b00; color: white; border: none; padding: 14px 24px; border-radius: 12px; cursor: pointer; font-size: 16px; width: 100%; }
pre { background: #111; padding: 12px; overflow: auto; border-radius: 8px; font-size: 13px; }
</style>
</head>
<body>
<h1>Hyphy Dual Synthesis Engine (Refined)</h1>
<div class="card solan"><h2>Solan Lane (Creative Sideshow)</h2><p>Spontaneous mix of similar methods into gems. Hyphy energy, free MVP. First win mini-task: hit the button.</p></div>
<div class="card lumari"><h2>Lumari Lane (Grounded Correction)</h2><p>Risk notes, bottlenecks, refined structure for sales execution. Keeps momentum alive. Difficulty 35%.</p></div>
<button onclick="startSynth()">Start 100x Synthesis Workflow</button>
<pre id="out">Ready on iPhone. Hit button or POST /synthesize</pre>
<script>
async function startSynth() {
  const res = await fetch('/synthesize', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({category:'idea methods', methods:['synthesis','refinement','duality','sales']})});
  document.getElementById('out').textContent = JSON.stringify(await res.json(), null, 2);
}
</script>
</body>
</html>`;
}
