
# QA & Testing Plan

Cases: many holders, unlocked policy, thin liquidity, recent mint/burn, whale transfers.  
Perf: load 20 req/min; p95 ≤ 6s (M2) → ≤ 5s (M3).  
Beta: 5–10 testers (M2), expanded cohort (M3); feedback form and triage.  
Security: rate limit; graceful fallback for upstream failures.  
Evidence: test report with timings and fixes.
