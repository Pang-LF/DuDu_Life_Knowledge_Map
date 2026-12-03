# Obermeyer Health-cost Proxy Bias Audit, 2013–2019

- ID: `CASE.OBERMEYER.HEALTH_COST_PROXY_BIAS.2019`
- Date studied: 2026-12-03
- Core node: `FRONTIER.AI.OBSERVABILITY_PRODUCTION_DETECTION_FOUNDATION`
- Industry node: `BUS.AI.OBSERVABILITY_MONITORING_ECONOMICS`

## Why this case matters

The system did not need to crash or produce an invalid record to fail its real purpose. A commercial algorithm used future health-care cost as a measurable proxy for complex health need. Its cost predictions were roughly calibrated across Black and White patients, yet the link between need and spending differed by race. Only by joining scores to clinical outcomes and examining population slices could researchers detect that an apparently successful predictor allocated attention unequally.

## Narrative

### Before

Health systems use care-management programs to direct nurses and other resources toward patients with complex needs. In the studied system, patients above the 97th percentile of an algorithmic risk score were automatically identified for enrollment; patients above the 55th percentile were referred to physicians for screening. Predicting future spending was convenient because claims data were standardized, available and related to illness burden.

### Pressure Builds

The model's label was next-year total medical expenditure, not illness itself. The algorithm excluded race, and its cost predictions appeared roughly calibrated across Black and White patients. But spending is produced not only by illness: access, transportation, work and childcare constraints, trust, treatment patterns and discrimination can separate need from realized expenditure.

### Turning Point

Obermeyer and colleagues linked risk scores to electronic health-record diagnoses, laboratory measures and vital signs. Their main sample contained 6,079 self-identified Black patients and 43,539 self-identified White patients observed over 11,929 and 88,080 patient-years. At the 97th-percentile score, Black patients had 4.8 active chronic conditions versus 3.8 for White patients—26.3% more illness at the same selection score.

### Cascade

For one Black patient, lower prior expenditure could suppress the risk score even when chronic illness was severe. Falling below a threshold meant less chance of automatic identification or physician review; the missing care opportunity then remained absent from ordinary cost-prediction dashboards. Across the population, the authors simulated replacing healthier White patients above a threshold with sicker Black patients below it until health need was equal at the margin. At the 97th-percentile threshold, the Black share would rise from 17.7% to 46.5%.

### Decision

The researchers did not conclude that race should simply be inserted as a feature. They tested alternative labels on a two-thirds training sample and reported results on a one-third holdout: total cost, avoidable cost and active chronic conditions. The choice changed both the concentration of target outcomes and the racial composition of the highest-risk group. They also contacted the unnamed manufacturer, which independently replicated the disparity on its national dataset.

### Outcome

At a given illness burden, Black patients generated on average $1,801 less annual spending when holding constant the number of chronic illnesses, or $1,144 less when holding constant the specific conditions. In the authors' alternative-label experiments, Black patients were 14.1% of the highest-risk group under the cost predictor and 26.7% under the chronic-condition predictor. These are study results, not a universal performance guarantee for health labels.

### Aftermath

The manufacturer replicated the analysis on 3,695,943 commercially insured patients. By one measure, Black patients had 48,772 excess active chronic conditions conditional on risk score. A mixed health-and-cost label reduced that excess to 7,758, an 84% reduction. The paper described an ongoing unpaid collaboration aimed at scaling a better predictor; it did not document a completed nationwide rollout or later patient outcomes.

## Explained numbers

- `6,079 Black + 43,539 White = 49,618 patients`: the main hospital sample, not the U.S. population; other racial and ethnic identities were not included in the main comparison.
- `4.8 versus 3.8 chronic conditions`: illness burden at the 97th-percentile score; the 1.0-condition difference is 26.3% relative to 3.8.
- `17.7% to 46.5%`: a counterfactual simulation at the auto-identification threshold, not observed enrollment after a deployed repair.
- `$1,801 lower annual cost`: difference for Black patients at the same number of chronic conditions; it reveals that cost is not an invariant measure of need.
- `14.1% versus 26.7%`: Black composition of the highest-risk group in holdout experiments using cost versus active-chronic-condition labels.
- `48,772 to 7,758`: manufacturer's national-dataset measure after a mixed-label experiment, an 84% reduction in that bias measure, not elimination of all bias or proof of improved health outcomes.

## Evidence boundary

- The study is a retrospective observational audit of one unnamed commercial algorithm in one large academic hospital, plus a manufacturer replication; it is not a randomized trial of monitoring or care outcomes.
- The main analysis compares patients self-identified as Black with patients self-identified as White without another race or ethnicity and does not establish results for all identities or intersectional groups.
- Cost calibration and health calibration answer different questions. The paper supports a proxy-target mechanism but does not quantify every causal channel producing spending disparities.
- The 17.7% to 46.5% result is simulated selection under an equal-health-at-the-margin rule, not an implemented enrollment rate.
- The alternative-label models were research experiments. The paper did not identify the vendor, disclose proprietary model internals or document a complete production rollout and downstream health impact.
- The case concerns predictive population-health screening, not a generative model, LLM hallucination or infrastructure outage. It transfers to AI observability because the hidden failure required linking production decisions to domain outcomes and slices.

## Sources

- Obermeyer et al., “Dissecting racial bias in an algorithm used to manage the health of populations,” *Science* 366, 447–453 (2019): https://doi.org/10.1126/science.aax2342
- University of California open-access record and paper: https://escholarship.org/uc/item/6h92v832
- NIST AI 800-4, “Challenges to the Monitoring of Deployed AI Systems,” March 2026: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-4.pdf
