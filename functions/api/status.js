export async function onRequest() {
  return Response.json({
    app: "TITAN Forex Power",
    status: "online",
    time: new Date().toISOString(),
    marketData: "TradingView embedded charts",
    sentiment: "External provider links; no fabricated percentages"
  }, { headers: { "Cache-Control": "no-store" } });
}
