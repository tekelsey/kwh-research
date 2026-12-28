# KWH Opening Opportunity Scanner — v0.1
Created December 18, 2026. Research protocol and app feature specification.

## Ad hoc invocation
**KWH OPEN: [tickers or watchlist]** (optional: target 1%, 2%, 3%; stop 1%; horizon 30 minutes, noon CT or close).
Also invoke on “KWH at open”, “leveraged ETFs today”, “rise from open”, or equivalent when the user's goal is intraday opportunity. This supplements, not replaces, the Global Stock Analysis Protocol.

## Core question
What upside remains **from the regular-session opening print**, rather than from the prior close? Estimate likelihood of +1%, +2%, +3%; likelihood of reaching upside target before downside threshold; probable time-to-target; maximum adverse excursion; probability of closing above open. Distinguish gap gains, attainable post-open gains, and trade execution. Before open use projected opening price explicitly; after open use observed open and separately report opportunity from current executable price. Never use later observations to formulate an earlier prediction.

## Inputs and schedule (America/Chicago)
- Establish current time/date, market session, holiday calendar and timestamps. Fresh consolidated SIP data preferred, Alpaca first, alternative sources if unavailable. Label stale/delayed data.
- 8:25: preliminary scan. 8:29: pre-open decision. 8:35: verify actual opening direction; 9:00: assess remaining upside. No automatic trading.
- Final 60/15-minute premarket slope and acceleration, price versus highs and VWAP, gap relative to usual volatility, relative volume at the same clock time, bid/ask spread, liquidity, auction indicative price and imbalance if accessible.
- Underlying equity/index and sector/peer breadth; futures, rates, dollar, volatility, economic calendar, verified earnings/news; distinguish fresh information from priced-in moves; recent 1/3/5/20-session returns and extension; valuations and capital flows when relevant.
- Compare bullish continuation, gap fade, dip-and-recovery, and persistent selling. Rank on expected risk-adjusted **remaining** upside—not headline gain. Broad index, sector, single-stock and inverse funds should be separated.

## Output contract
Timestamp and feed; ticker and daily leverage; underlying; last print, projected/observed open, gap, relative strength/volume and liquidity; directional arrow and classification (continuation / wait for dip / avoid at open / insufficient data); historical sample and conditional estimates for +1/2/3%, target-before-stop, close above open, adverse excursion, optional target time; primary drivers, contradictory evidence, confidence and action trigger. Use mobile-friendly color and intraday rollercoaster curves labeled illustrative unless model-generated. Show uncertainty; do not manufacture probabilities, volume, auction or positioning. Use a historical rate only as a base rate, not a current forecast.

## Initial exploratory evidence
Alpaca consolidated SIP daily OHLC, June 18–December 18, 2026; 125–127 usable sessions per ETF, excluding excessive absolute overnight gaps (>30%) to reduce split artifacts (not a complete corporate-action adjustment). Values rounded. High/low hits are independent; they can both occur on one day. These observations do not establish achievable returns.

| ETF | +1% high | +2% high | -1% low | close above open |
|---|---:|---:|---:|---:|
| SOXL | 87% | 69% | 89% | 44% |
| NVDL | 74% | 50% | 82% | 40% |
| GGLL | 71% | 48% | 69% | 44% |
| TQQQ | 66% | 39% | 70% | 46% |
| QLD | 53% | 28% | 61% | 45% |
| SSO | 36% | 9% | 39% | 49% |

22-session exploratory 5-minute SIP study (November 18–December 18), positive final-hour premarket momentum subset: +1% before -1% / +1% in first 30 minutes: SSO 7/9, 4/9; TQQQ 6/9, 8/9; QLD 6/9, 6/9; SOXL 4/10, 8/10; NVDL 3/7, 5/7; GGLL 4/11, 4/11. Ambiguous same-bar dual hits: SOXL 4/10, NVDL 1/7. Small samples, no out-of-sample validation. Daily and shorter intraday study are different periods. 
Research basis: Gao et al. (2018), Market intraday momentum, DOI 10.1016/j.jfineco.2018.05.009 (predicts late-session returns from prior close to first 30 minutes; does not validate this scanner). NYSE auction information: https://www.nyse.com/trade/auctions.

## Validation plan
1. Collect split-adjusted daily data and 1-minute or trade data for current and historical funds, underlying/market context. Include quiet and volatile regimes, non-survivors if possible. Account for half days, spreads, fees, slippage, realistic fill at next executable quote. Treat ambiguous same-bar target/stop as unresolved or adverse in conservative sensitivity test.
2. Build features strictly as of time cutoff; compare unconditional, gap-only, momentum-only and multivariate models. Walk-forward splits by session, freeze before holdout, avoid overlap/leakage, quantify calibration (Brier/reliability), sample uncertainty and net expected P/L versus baseline.
3. Record timestamped forecast before open and score later against observed target/stop/first hit/time-to-target. Distinguish event probability from expected payoff. Small sample or unavailable data = insufficient evidence; no forced trade.
4. Validate separately by fund and volatility regime; monitor drift; only label model estimates as calibrated when supported, otherwise display empirical base rates or qualitative signal.

## App feature
Add an OPEN / Opening Opportunity button to existing KWH, preserve current functionality. Mobile-first, large readable text and thumb controls. Show watchlist, session/time, target/stop/horizon, historical rates and sample sizes, prediction confidence, signal drivers, actual vs projected open, target-first/stop-first/ambiguous, green/amber/red/gray signals and crosscurrents. Versioned model and timestamped forecast history; score after session. Support copying the KWH OPEN prompt and importing a timestamped report if live integration not available; clearly mark historical/demo/imported data. No invented live quotes or simulated probabilities presented as real. Keep API secrets server-side; use authorized market feeds only. Do not send trade orders. Preserve public site boundaries: do not publish personal holdings or other private data.

Existing app: https://kwh-recovery-todd.tekelsey.chatgpt.site
