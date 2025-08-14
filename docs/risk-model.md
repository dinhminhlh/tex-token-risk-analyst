
# Risk Model (v1 → v2)

Pillars & example weights (v1):
- Policy (40%): lock/unlock, timelock window, mint authority.
- Distribution (30%): top 1/5/10 %, holder count, concentration.
- Liquidity (20%): LP/TVL basics, dispersion, lock signals.
- Activity (10%): mint/burn, whale flows, abnormal volume.

Scoring: normalize → weighted sum → 0–100 → Low/Med/High.  
Explainability: list factors with thresholds and direction.  
Calibration: retune with beta data; publish changelog.  
Limitations: DEX/LP signals vary by platform; distribution snapshots may lag.
