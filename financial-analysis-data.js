const companiesData = [
    {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "sector": "Technology",
        "change": "+3.81%",
        "isPositive": true,
        "verdict": "BUY / STRONG",
        "metrics": "Revenue: $383.2B | Net Margin: 25.3% | PER: 28.4",
        "summary": "Massive cash reserve and strong services resilience. Consistent growth despite hardware slowdown.",
        "hasFullReport": true,
        "reportNote": "Full audit report available."
    },
    {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "sector": "Cloud & Enterprise Software",
        "change": "-0.98%",
        "isPositive": false,
        "verdict": "QUALITY GROWTH / CORE",
        "metrics": "Revenue: $245.1B | Net Margin: 35.6% | PER: 32.1",
        "summary": "High recurring SaaS/Cloud revenues and early lead in enterprise generative AI via Azure and Copilot.",
        "hasFullReport": true,
        "reportNote": "Full audit report available."
    },
    {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "sector": "Semiconductors & AI",
        "change": "-23.95%",
        "isPositive": false,
        "verdict": "HIGH GROWTH / VOLATILE",
        "metrics": "Revenue: $96.3B | Net Margin: 49.0% | PER: 45.0",
        "summary": "Near-monopoly in AI training chips locked in by the proprietary CUDA software ecosystem.",
        "hasFullReport": true,
        "reportNote": "Full audit report available."
    },
    {
        "ticker": "ASML",
        "name": "ASML Holding N.V.",
        "sector": "Semiconductor Equipment",
        "change": "-8.80%",
        "isPositive": false,
        "verdict": "MONOPOLY GROWTH / HOLD",
        "metrics": "Revenue: €27.6B | Net Margin: 28.2% | PER: 38.4",
        "summary": "Absolute technological monopoly in EUV lithography systems essential for advanced sub-2nm chip manufacturing.",
        "hasFullReport": true,
        "reportNote": "Full audit report available."
    },
    {
        "ticker": "AMZN",
        "name": "Amazon.com, Inc.",
        "sector": "E-Commerce & Cloud",
        "change": "+6.66%",
        "isPositive": true,
        "verdict": "REINVESTING GROWTH / BUY",
        "metrics": "Revenue: $574.8B | Net Margin: 7.2% | PER: 41.2",
        "summary": "Dual powerhouse combining global automated logistics and ultra-profitable AWS cloud infrastructure.",
        "hasFullReport": true,
        "reportNote": "Full audit report available."
    },
    {
        "ticker": "TSLA",
        "name": "Tesla Motors",
        "sector": "Automotive / AI",
        "change": "+10.01%",
        "isPositive": true,
        "verdict": "HOLD / VOLATILE",
        "metrics": "Revenue: $96.7B | Net Margin: 11.2% | PER: 62.1",
        "summary": "Margin compression following vehicle price cuts. Strong long-term AI potential and energy storage growth.",
        "hasFullReport": true,
        "reportNote": "Full audit report available."
    },
    {
        "ticker": "MC.PA",
        "name": "LVMH",
        "sector": "Luxury Goods",
        "change": "+1.62%",
        "isPositive": true,
        "verdict": "BUY / SOLID",
        "metrics": "Revenue: €86.2B | Net Margin: 17.6% | PER: 23.5",
        "summary": "Undisputed luxury leader with high pricing power across 75+ prestigious Maisons and excellent capital return.",
        "hasFullReport": true,
        "reportNote": "Full audit report available."
    },
    {
        "ticker": "MCD",
        "name": "McDonald's Corp.",
        "sector": "Consumer / Real Estate",
        "change": "+11.94%",
        "isPositive": true,
        "verdict": "FAIRLY VALUED / CORE",
        "metrics": "EBIT: $12.4B (+38%) | FCF: $8.32B | Net Debt: $54.0B",
        "summary": "Highly resilient hybrid model (franchise + real estate). EBIT up +38% (2022-2025), strong FCF ($8.32B), and consistent shareholder returns.",
        "hasFullReport": true
    },
    {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "sector": "Consumer Staples (Beverages)",
        "change": "+5.70%",
        "isPositive": true,
        "verdict": "DEFENSIVE / DIVIDEND KING",
        "metrics": "Revenue: $45.8B | Net Margin: 23.1% | PER: 24.2",
        "summary": "Unrivaled global distribution network and concentrate model supporting 60+ consecutive years of dividend hikes.",
        "hasFullReport": true,
        "reportNote": "Full audit report available."
    },
    {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "sector": "Universal Banking & Finance",
        "change": "+1.90%",
        "isPositive": true,
        "verdict": "BUY / FORTRESS BALANCE SHEET",
        "metrics": "Revenue: >$158B | Net Margin: 33.6% | PER: 12.8",
        "summary": "Global universal banking leader with strong fortress balance sheet, diversified revenue streams, and crisis M&A capacity.",
        "hasFullReport": true,
        "reportNote": "Full audit report available."
    }
];

document.addEventListener("DOMContentLoaded", function() {
    const updateDateElement = document.getElementById("update-date");
    if (!updateDateElement) return;

    fetch('./quant_data.json')
        .then(response => {
            if (!response.ok) throw new Error("JSON introuvable");
            return response.json();
        })
        .then(data => {
            if (data.last_updated) {
                updateDateElement.textContent = data.last_updated;
            } else {
                updateDateElement.textContent = "DATE UNAVAILABLE";
            }
        })
        .catch(error => {
            updateDateElement.textContent = "OFFLINE";
        });
});