export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/status") {
      return Response.json({
        app: "TITAN Forex Power",
        status: "online",
        time: new Date().toISOString(),
        marketData: "TradingView embedded charts",
        sentiment: "External provider links; no fabricated percentages"
      }, { headers: { "Cache-Control": "no-store" } });
    }
    return env.ASSETS.fetch(request);
  }
};
