# AI Energy, Carbon & Water vs. Human Industries

An interactive, static web explainer comparing global AI and data centre energy, carbon emissions, and freshwater use against transport, agriculture, buildings, heavy industry, and everyday human activities — rendered on true linear scales with companion linear zoom callouts.

**Live page:** https://billtribble.github.io/ai-impact/

## What's Inside

- **Global Energy & CO₂** — Final energy, CO₂ emissions, and electricity share across transport, buildings, heavy industry, data centres, Bitcoin mining, and AI compute, with a companion linear zoom for data centres and AI.
- **Global Freshwater** — Withdrawals and consumption comparing agriculture, industry, municipal tap water, textiles, US golf courses, and data centres, plus the IEA breakdown of indirect power-plant water vs. direct on-site cooling vs. chip fabrication.
- **Everyday Human-Scale Equivalents** — Interactive personal usage estimator (Light, Daily, Heavy, Agentic, and Power / Agentic presets) and linear-scale comparison against flights, petrol/EV driving, hot showers, kettles, video streaming, T-shirts, and beef burgers.
- **Local Grid Stress & 2020–2035 Trajectory** — Why a small global share still causes sharp local grid and watershed bottlenecks (Virginia 25%, Ireland 23%), alongside the IEA 2020–2035 sensitivity trajectory.
- **Primary Sources & Methodology** — Full citations and unit-conversion notes.

## Data Sources

All figures come from published public primary-source research:

- **IEA** — *World Energy Outlook 2024* (Tables A.2a–A.4a) and *Energy and AI* (Apr 2025)
- **FAO / Our World in Data / Ember** — AQUASTAT (2022) & Global Electricity Review (2025)
- **Lawrence Berkeley National Laboratory (LBNL)** — *2024 US Data Center Energy Usage Report* (Dec 2024)
- **CSO Ireland** — *Data Centres Metered Electricity Consumption* (2025)
- **Google Research** — *Environmental Impact of Delivering AI at Google Scale* (`arXiv:2508.15734`, Aug 2025)
- **Cambridge CCAF** — *Cambridge Bitcoin Electricity Consumption Index* (2025)
- **Water Footprint Network / Poore & Nemecek (Science, 2018) / GCSAA / USGS / Data Center Watch (2025)**

## Local Preview

Static HTML, CSS, and vanilla JavaScript with zero build step:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.
