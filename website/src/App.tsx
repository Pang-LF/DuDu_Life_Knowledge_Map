import { useMemo, useState } from 'react'
import { BookOpen, Compass, GitBranch, Mail, Search, TimerReset } from 'lucide-react'
import './App.css'
import { domains, monthlyTrack, nodes, todayBrief, type GraphNode } from './knowledgeData'

type DomainPoint = {
  id: string
  x: number
  y: number
  rx: number
  ry: number
  rotate: number
  code: string
  colorA: string
  colorB: string
}

type NodePoint = {
  id: string
  x: number
  y: number
  virtual?: boolean
  labelSide?: 'left' | 'right'
  mapLabel?: string
  mapId?: string
}

const domainPoints: DomainPoint[] = [
  { id: 'META', x: 578, y: 318, rx: 168, ry: 116, rotate: -7, code: 'DM-00', colorA: '#ffd166', colorB: '#ef476f' },
  { id: 'SELF', x: 300, y: 190, rx: 118, ry: 84, rotate: 12, code: 'DM-01', colorA: '#ff8fab', colorB: '#b5179e' },
  { id: 'HUMAN', x: 858, y: 170, rx: 132, ry: 88, rotate: -11, code: 'DM-02', colorA: '#fb7185', colorB: '#7f1d1d' },
  { id: 'CIVILIZATION', x: 972, y: 392, rx: 152, ry: 102, rotate: 9, code: 'DM-03', colorA: '#f59e0b', colorB: '#b45309' },
  { id: 'SYSTEM', x: 820, y: 588, rx: 150, ry: 100, rotate: -8, code: 'DM-04', colorA: '#22c55e', colorB: '#0f766e' },
  { id: 'BUSINESS', x: 380, y: 584, rx: 158, ry: 106, rotate: 8, code: 'DM-05', colorA: '#34d399', colorB: '#047857' },
  { id: 'SCIENCE', x: 154, y: 392, rx: 128, ry: 92, rotate: -14, code: 'DM-06', colorA: '#38bdf8', colorB: '#2563eb' },
  { id: 'FRONTIER', x: 584, y: 698, rx: 132, ry: 86, rotate: 5, code: 'DM-07', colorA: '#22d3ee', colorB: '#7c3aed' },
  { id: 'WISDOM', x: 1080, y: 638, rx: 116, ry: 78, rotate: 15, code: 'DM-08', colorA: '#c084fc', colorB: '#4338ca' },
]

const nodePoints: NodePoint[] = [
  { id: 'META.SYSTEMS.SYSTEM', x: 558, y: 306 },
  { id: 'META.SYSTEMS.FEEDBACK_LOOP', x: 620, y: 366 },
  { id: 'META.SYSTEMS.INTEGRATION', x: 650, y: 290 },
  { id: 'META.CAUSAL.CORRELATION_CAUSATION', x: 516, y: 366 },
  { id: 'META.CAUSAL.CONFOUNDER', x: 562, y: 414 },
  { id: 'BUS.MEDIA.AGGREGATOR', x: 354, y: 566 },
  { id: 'BUS.SUBSCRIPTION.BUNDLE', x: 430, y: 622 },
  { id: 'BUS.MEDIA.DISTRIBUTION.MODELS', x: 322, y: 632 },
  { id: 'BUS.MEDIA.STREAMING.TECH_FOUNDATIONS', x: 422, y: 544 },
  { id: 'BUS.MEDIA.INDUSTRY_POWER_SHIFT', x: 474, y: 584 },
  { id: 'SYSTEM.ENERGY.FOUNDATION', x: 740, y: 670 },
  { id: 'SYSTEM.ENERGY.ACCOUNTING_BOUNDARY', x: 770, y: 555, labelSide: 'left' },
  { id: 'SYSTEM.ENERGY.DENSITY', x: 885, y: 610, labelSide: 'left' },
  { id: 'SYSTEM.ENERGY.CONVERSION_EFFICIENCY', x: 850, y: 680, labelSide: 'left' },
  { id: 'SYSTEM.ENERGY.CAPACITY_FACTOR_UTILIZATION', x: 930, y: 672, labelSide: 'right', mapLabel: 'Capacity Factor（容量因子）', mapId: 'SYSTEM.ENERGY.CAPACITY_FACTOR' },
  { id: 'SYSTEM.ELECTRICITY.REAL_TIME_BALANCE', x: 940, y: 555, labelSide: 'right', mapLabel: 'Real-Time Balance（实时平衡）', mapId: 'SYSTEM.ELECTRICITY.BALANCE' },
  { id: 'SYSTEM.ELECTRICITY.FREQUENCY_CONTROL_RESERVES', x: 850, y: 515, labelSide: 'left', mapLabel: 'Frequency Control（频率控制）', mapId: 'SYSTEM.ELECTRICITY.FREQUENCY_CONTROL' },
  { id: 'SYSTEM.ELECTRICITY.CONGESTION_LOCATIONAL_VALUE', x: 885, y: 565, labelSide: 'left', mapLabel: 'Locational Value（位置价值）', mapId: 'SYSTEM.ELECTRICITY.LOCATIONAL_VALUE' },
  { id: 'SYSTEM.ELECTRICITY.DAY_AHEAD_REAL_TIME_SETTLEMENT', x: 875, y: 642, labelSide: 'left', mapLabel: 'Two-Settlement（双结算）', mapId: 'SYSTEM.ELECTRICITY.TWO_SETTLEMENT' },
  { id: 'SYSTEM.ELECTRICITY.FLEXIBILITY_RAMPING_STORAGE', x: 960, y: 610, labelSide: 'right', mapLabel: 'Flexibility（灵活性）', mapId: 'SYSTEM.ELECTRICITY.FLEXIBILITY' },
  { id: 'SYSTEM.ELECTRICITY.TRANSMISSION_SECURITY_N1', x: 790, y: 650, labelSide: 'left', mapLabel: 'N-1 Security（N-1 安全）', mapId: 'SYSTEM.ELECTRICITY.N1_SECURITY' },
  { id: 'SYSTEM.ELECTRICITY.RESOURCE_ADEQUACY_CAPACITY', x: 790, y: 595, labelSide: 'left', mapLabel: 'Resource Adequacy（资源充裕度）', mapId: 'SYSTEM.ELECTRICITY.RESOURCE_ADEQUACY' },
  { id: 'SYSTEM.ELECTRICITY.CAPACITY_ACCREDITATION_ELCC', x: 835, y: 560, labelSide: 'left', mapLabel: 'Capacity Accreditation（容量认证）', mapId: 'SYSTEM.ELECTRICITY.ELCC' },
  { id: 'SYSTEM.ELECTRICITY.RELIABILITY_METRICS_LOLE_EUE', x: 840, y: 615, labelSide: 'left', mapLabel: 'LOLE & EUE（可靠性指标）', mapId: 'SYSTEM.ELECTRICITY.RELIABILITY_METRICS' },
  { id: 'BUS.ENERGY.CAPACITY_MARKET_MISSING_MONEY', x: 900, y: 520, labelSide: 'right', mapLabel: 'Missing Money（缺失收入）', mapId: 'BUS.ENERGY.MISSING_MONEY' },
  { id: 'BUS.ENERGY.LONG_TERM_CONTRACTS_COST_OF_CAPITAL', x: 455, y: 525, labelSide: 'right', mapLabel: 'Contracts & Capital（合同与资本）', mapId: 'BUS.ENERGY.CONTRACTS_CAPITAL' },
  { id: 'SYSTEM.ENERGY.INVESTMENT_RISK_ALLOCATION', x: 755, y: 625, labelSide: 'left', mapLabel: 'Risk Allocation（风险分配）', mapId: 'SYSTEM.ENERGY.RISK_ALLOCATION' },
  { id: 'BUS.ENERGY.LEVELIZED_COST_SYSTEM_VALUE', x: 455, y: 665, labelSide: 'left', mapLabel: 'Cost & Value（成本与价值）', mapId: 'BUS.ENERGY.COST_VALUE' },
  { id: 'SYSTEM.ENERGY.COST_VALUE_TIME_LOCATION', x: 735, y: 555, labelSide: 'left', mapLabel: 'Time & Location（时间与地点）', mapId: 'SYSTEM.ENERGY.TIME_LOCATION' },
  { id: 'SYSTEM.COMPUTE.FOUNDATION', x: 995, y: 705, labelSide: 'left', mapLabel: 'Compute Foundation（计算基础）', mapId: 'SYSTEM.COMPUTE.FOUNDATION' },
  { id: 'BUS.SEMICONDUCTOR.COMPUTE_VALUE_CHAIN', x: 260, y: 520, labelSide: 'right', mapLabel: 'Compute Value Chain（计算价值链）', mapId: 'BUS.SEMICONDUCTOR.VALUE_CHAIN' },
  { id: 'SYSTEM.COMPUTE.SEMICONDUCTOR_TO_CLOUD_VALUE_CHAIN_INTEGRATION', x: 1160, y: 700, labelSide: 'left', mapLabel: 'Value-chain Integration（价值链整合）', mapId: 'SYS.COMPUTE.VALUE_CHAIN.INT' },
  { id: 'BUS.SEMICONDUCTOR.COMPUTE_PROFIT_POOL_INTEGRATION', x: 1145, y: 520, labelSide: 'right', mapLabel: 'Compute Profit Pool（计算利润池）', mapId: 'BUS.COMPUTE.PROFIT_POOL' },
  { id: 'SYSTEM.COMPUTE.NOVEMBER_INTEGRATION_AI_INFRASTRUCTURE_BRIDGE', x: 1095, y: 675, labelSide: 'left', mapLabel: 'AI Infrastructure Bridge（AI 基础设施桥接）', mapId: 'SYS.AI.INFRA.BRIDGE' },
  { id: 'BUS.SEMICONDUCTOR.AI_WORKLOAD_VALUE_CHAIN_APPLICATION', x: 1090, y: 555, labelSide: 'right', mapLabel: 'AI Workload Value-chain（AI 工作负载价值链）', mapId: 'BUS.AI.WORKLOAD.VALUE' },
  { id: 'FRONTIER.AI.QUALIFIED_TRAINING_DATA_FOUNDATION', x: 585, y: 650, labelSide: 'left', mapLabel: 'Qualified Training Data（合格训练数据）', mapId: 'FRONTIER.AI.DATA' },
  { id: 'BUS.AI.TRAINING_DATA_SUPPLY_GOVERNANCE', x: 505, y: 635, labelSide: 'right', mapLabel: 'Data Supply & Governance（数据供应治理）', mapId: 'BUS.AI.DATA.GOV' },
  { id: 'CASE.GOOGLE.C4.WEB_CORPUS.CURATION.2019_2022', x: 650, y: 645, labelSide: 'right', mapLabel: 'C4 Web Corpus（C4 网页语料）', mapId: 'CASE.C4.CURATION' },
  { id: 'FRONTIER.AI.TRAINING_FOUNDATION_PARAMETER_UPDATE', x: 565, y: 700, labelSide: 'left', mapLabel: 'Training Step（一次训练步）', mapId: 'FRONTIER.AI.TRAINING' },
  { id: 'BUS.AI.MODEL_TRAINING_ECONOMICS', x: 455, y: 610, labelSide: 'right', mapLabel: 'Training Economics（训练经济学）', mapId: 'BUS.AI.TRAINING.ECON' },
  { id: 'CASE.ATT_BELL_LABS.ZIPCODE.BACKPROP.1989', x: 650, y: 695, labelSide: 'right', mapLabel: 'ZIP-code Training（邮编训练）', mapId: 'CASE.ZIPCODE.BP' },
  { id: 'FRONTIER.AI.FOUNDATION_MODEL_PRETRAINING_TRANSFER_ADAPTATION', x: 610, y: 740, labelSide: 'left', mapLabel: 'Foundation Model（基础模型）', mapId: 'FRONTIER.AI.FOUNDATION' },
  { id: 'BUS.AI.FOUNDATION_MODEL_PLATFORM_ECONOMICS', x: 410, y: 570, labelSide: 'right', mapLabel: 'Foundation Economics（基础模型经济学）', mapId: 'BUS.AI.FOUNDATION.ECON' },
  { id: 'CASE.GOOGLE.BERT.PRETRAINING_TRANSFER.2018_2019', x: 690, y: 735, labelSide: 'right', mapLabel: 'BERT Transfer（BERT 迁移）', mapId: 'CASE.BERT.TRANSFER' },
  { id: 'FRONTIER.AI.INFERENCE_FOUNDATION_FORWARD_DECODING', x: 640, y: 780, labelSide: 'left', mapLabel: 'Inference Foundation（推理基础）', mapId: 'FRONTIER.AI.INFERENCE' },
  { id: 'BUS.AI.INFERENCE_SERVING_ECONOMICS', x: 365, y: 620, labelSide: 'right', mapLabel: 'Inference Economics（推理经济学）', mapId: 'BUS.AI.INFERENCE.ECON' },
  { id: 'CASE.BERKELEY.VLLM.PAGEDATTENTION.2023', x: 725, y: 775, labelSide: 'right', mapLabel: 'vLLM PagedAttention', mapId: 'CASE.VLLM.PAGING' },
  { id: 'FRONTIER.AI.APPLICATION_ARCHITECTURE_FOUNDATION', x: 705, y: 710, labelSide: 'left', mapLabel: 'Application Architecture（应用架构）', mapId: 'FRONTIER.AI.APPLICATION' },
  { id: 'BUS.AI.APPLICATION_VALUE_CHAIN_ECONOMICS', x: 330, y: 670, labelSide: 'right', mapLabel: 'Application Economics（应用经济学）', mapId: 'BUS.AI.APPLICATION.ECON' },
  { id: 'CASE.META.RAG.WIKIPEDIA.RETRIEVAL.2020', x: 790, y: 715, labelSide: 'right', mapLabel: 'RAG 2020（检索增强生成）', mapId: 'CASE.META.RAG' },
  { id: 'FRONTIER.AI.AGENT_FOUNDATION_STATE_ACTION_OBSERVATION_STOP', x: 750, y: 760, labelSide: 'left', mapLabel: 'Agent Foundation（智能体基础）', mapId: 'FRONTIER.AI.AGENT' },
  { id: 'BUS.AI.AGENT_WORKFLOW_ECONOMICS', x: 285, y: 720, labelSide: 'right', mapLabel: 'Agent Economics（智能体经济学）', mapId: 'BUS.AI.AGENT.ECON' },
  { id: 'CASE.PRINCETON_GOOGLE.REACT.REASONING_ACTING.2022_2023', x: 845, y: 760, labelSide: 'right', mapLabel: 'ReAct 2022–23（推理与行动）', mapId: 'CASE.REACT.AGENT' },
  { id: 'FRONTIER.AI.WORKFLOW_EVALUATION_INTEGRATION', x: 805, y: 795, labelSide: 'left', mapLabel: 'Workflow Evaluation（工作流评价）', mapId: 'FRONTIER.AI.WORKFLOW.EVAL' },
  { id: 'BUS.AI.PRODUCTION_WORKFLOW_VALUE_CHAIN', x: 250, y: 765, labelSide: 'right', mapLabel: 'Production Workflow Value（生产工作流价值）', mapId: 'BUS.AI.PRODUCTION.VALUE' },
  { id: 'CASE.AIR_CANADA.CHATBOT.BEREAVEMENT_FARE.2022_2024', x: 900, y: 790, labelSide: 'right', mapLabel: 'Air Canada Chatbot（加拿大航空）', mapId: 'CASE.AIR.CANADA.CHATBOT' },
  { id: 'FRONTIER.AI.RELIABILITY_INCIDENT_RESPONSE_FOUNDATION', x: 860, y: 825, labelSide: 'left', mapLabel: 'Reliability & Incident Response（可靠性与事故响应）', mapId: 'FRONTIER.AI.INCIDENT' },
  { id: 'BUS.AI.RELIABILITY_OPERATIONS_ECONOMICS', x: 190, y: 805, labelSide: 'right', mapLabel: 'Reliability Operations（可靠性运营）', mapId: 'BUS.AI.RELIABILITY.OPS' },
  { id: 'CASE.OPENAI.CHATGPT.REDIS_PRIVACY_INCIDENT.2023', x: 980, y: 815, labelSide: 'right', mapLabel: 'ChatGPT Redis Incident（ChatGPT Redis 事故）', mapId: 'CASE.CHATGPT.REDIS' },
  { id: 'FRONTIER.AI.OBSERVABILITY_PRODUCTION_DETECTION_FOUNDATION', x: 915, y: 860, labelSide: 'left', mapLabel: 'Observability & Detection（可观测性与检测）', mapId: 'FRONTIER.AI.OBSERVABILITY' },
  { id: 'BUS.AI.OBSERVABILITY_MONITORING_ECONOMICS', x: 145, y: 845, labelSide: 'right', mapLabel: 'Observability Economics（可观测性经济学）', mapId: 'BUS.AI.OBSERVABILITY.ECON' },
  { id: 'CASE.OBERMEYER.HEALTH_COST_PROXY_BIAS.2019', x: 1040, y: 855, labelSide: 'right', mapLabel: 'Health-cost Proxy Audit（医疗代理审计）', mapId: 'CASE.OBERMEYER.PROXY' },
  { id: 'FRONTIER.AI.CHANGE_MANAGEMENT_SAFE_RELEASE_FOUNDATION', x: 970, y: 895, labelSide: 'left', mapLabel: 'Change & Safe Release（变更与安全发布）', mapId: 'FRONTIER.AI.SAFE.RELEASE' },
  { id: 'BUS.AI.CHANGE_RELEASE_RISK_ECONOMICS', x: 100, y: 885, labelSide: 'right', mapLabel: 'Release Risk Economics（发布风险经济学）', mapId: 'BUS.AI.RELEASE.RISK' },
  { id: 'CASE.KNIGHT_CAPITAL.SMARS.DEPLOYMENT_FAILURE.2012', x: 1100, y: 895, labelSide: 'right', mapLabel: 'Knight SMARS 2012（骑士资本）', mapId: 'CASE.KNIGHT.SMARS' },
  { id: 'FRONTIER.AI.HUMAN_OVERSIGHT_DECISION_RIGHTS_FOUNDATION', x: 1025, y: 935, labelSide: 'left', mapLabel: 'Human Oversight（人工监督）', mapId: 'FRONTIER.AI.OVERSIGHT' },
  { id: 'BUS.AI.HUMAN_OVERSIGHT_ACCOUNTABILITY_ECONOMICS', x: 70, y: 925, labelSide: 'right', mapLabel: 'Oversight Economics（监督经济学）', mapId: 'BUS.AI.OVERSIGHT.ECON' },
  { id: 'CASE.UBER.ATG.TEMPE.AUTOMATED_DRIVING.FATAL_CRASH.2018_2019', x: 1135, y: 955, labelSide: 'right', mapLabel: 'Uber ATG Tempe 2018（自动驾驶事故）', mapId: 'CASE.UBER.ATG.TEMPE' },
  { id: 'FRONTIER.AI.ACCOUNTABILITY_APPEAL_USER_REPAIR_FOUNDATION', x: 1070, y: 995, labelSide: 'left', mapLabel: 'Appeal & User Repair（申诉与用户修复）', mapId: 'FRONTIER.AI.REPAIR' },
  { id: 'BUS.AI.APPEAL_REPAIR_LIABILITY_ECONOMICS', x: 45, y: 970, labelSide: 'right', mapLabel: 'Repair Economics（修复经济学）', mapId: 'BUS.AI.REPAIR.ECON' },
  { id: 'CASE.AUSTRALIA.ROBODEBT.INCOME_COMPLIANCE.2015_2026', x: 1130, y: 1030, labelSide: 'right', mapLabel: 'Australia Robodebt（机器人债务）', mapId: 'CASE.AU.ROBODEBT' },
  { id: 'FRONTIER.AI.PRODUCTION_GOVERNANCE_INTEGRATION', x: 1110, y: 1070, labelSide: 'left', mapLabel: 'Production Governance（生产治理整合）', mapId: 'FRONTIER.AI.GOVERNANCE' },
  { id: 'BUS.AI.GOVERNANCE_OPERATING_MODEL_ECONOMICS', x: 30, y: 1015, labelSide: 'right', mapLabel: 'Governance Economics（治理经济学）', mapId: 'BUS.AI.GOVERNANCE.ECON' },
  { id: 'CASE.CRUISE.SF.PEDESTRIAN.DRAG.GOVERNANCE.2023_2024', x: 1180, y: 1080, labelSide: 'right', mapLabel: 'Cruise SF 2023（Cruise 事故）', mapId: 'CASE.CRUISE.SF.2023' },
  { id: 'SYSTEM.SEMICONDUCTOR.SILICON_CRYSTAL_WAFER', x: 1000, y: 535, labelSide: 'left', mapLabel: 'Silicon & Wafer（硅与晶圆）', mapId: 'SYSTEM.SEMICONDUCTOR.WAFER' },
  { id: 'BUS.SEMICONDUCTOR.WAFER_SUPPLY_ECONOMICS', x: 250, y: 650, labelSide: 'right', mapLabel: 'Wafer Economics（晶圆经济学）', mapId: 'BUS.SEMICONDUCTOR.WAFER_ECON' },
  { id: 'SYSTEM.SEMICONDUCTOR.CHIP_FABRICATION_FOUNDATION', x: 955, y: 485, labelSide: 'left', mapLabel: 'Fabrication（芯片制造）', mapId: 'SYSTEM.SEMICONDUCTOR.FABRICATION' },
  { id: 'BUS.SEMICONDUCTOR.FAB_ECONOMICS', x: 340, y: 685, labelSide: 'right', mapLabel: 'Fab Economics（晶圆厂经济学）', mapId: 'BUS.SEMICONDUCTOR.FAB_ECON' },
  { id: 'SYSTEM.SEMICONDUCTOR.CHIP_DESIGN_PDK_TAPEOUT', x: 900, y: 535, labelSide: 'left', mapLabel: 'PDK / Tape-out（设计定稿）', mapId: 'SYS.PDK.TAPEOUT' },
  { id: 'BUS.SEMICONDUCTOR.FOUNDRY_CUSTOMER_INTERFACE', x: 300, y: 590, labelSide: 'right', mapLabel: 'Foundry Interface（代工接口）', mapId: 'BUS.SEMICONDUCTOR.FOUNDRY_INTERFACE' },
  { id: 'SYSTEM.SEMICONDUCTOR.LITHOGRAPHY_RESOLUTION_OVERLAY', x: 855, y: 492, labelSide: 'left', mapLabel: 'Lithography（光刻与套刻）', mapId: 'SYS.LITHO.OVERLAY' },
  { id: 'BUS.SEMICONDUCTOR.LITHOGRAPHY_ECOSYSTEM', x: 400, y: 505, labelSide: 'right', mapLabel: 'Lithography Ecosystem（光刻生态）', mapId: 'BUS.LITHO.ECOSYSTEM' },
  { id: 'SYSTEM.SEMICONDUCTOR.PROCESS_NODE_DEFECT_YIELD', x: 795, y: 465, labelSide: 'left', mapLabel: 'Node & Yield（节点与良率）', mapId: 'SYS.NODE.YIELD' },
  { id: 'BUS.SEMICONDUCTOR.YIELD_LEARNING_ECONOMICS', x: 455, y: 475, labelSide: 'right', mapLabel: 'Yield Learning（良率学习）', mapId: 'BUS.YIELD.LEARNING' },
  { id: 'SYSTEM.SEMICONDUCTOR.WAFER_SORT_BINNING_KGD', x: 745, y: 505, labelSide: 'left', mapLabel: 'Wafer Sort & KGD（晶圆测试）', mapId: 'SYS.TEST.KGD' },
  { id: 'BUS.SEMICONDUCTOR.TEST_BINNING_ECONOMICS', x: 505, y: 515, labelSide: 'right', mapLabel: 'Test Economics（测试经济学）', mapId: 'BUS.TEST.ECON' },
  { id: 'SYSTEM.SEMICONDUCTOR.ADVANCED_PACKAGING_CHIPLETS_COMPOUND_YIELD', x: 700, y: 545, labelSide: 'left', mapLabel: 'Chiplets & Packaging（芯粒封装）', mapId: 'SYS.CHIPLET.PKG' },
  { id: 'BUS.SEMICONDUCTOR.ADVANCED_PACKAGING_ECONOMICS', x: 550, y: 560, labelSide: 'right', mapLabel: 'Packaging Economics（封装经济学）', mapId: 'BUS.PKG.ECON' },
  { id: 'SYSTEM.SEMICONDUCTOR.HBM_TSV_MEMORY_BANDWIDTH', x: 655, y: 505, labelSide: 'left', mapLabel: 'HBM & TSV（高带宽存储）', mapId: 'SYS.HBM.BANDWIDTH' },
  { id: 'BUS.SEMICONDUCTOR.HBM_SUPPLY_ECONOMICS', x: 600, y: 600, labelSide: 'right', mapLabel: 'HBM Supply（HBM 供应）', mapId: 'BUS.HBM.SUPPLY' },
  { id: 'SYSTEM.COMPUTE.ACCELERATOR_GPU_PARALLELISM', x: 665, y: 465, labelSide: 'left', mapLabel: 'GPU Parallelism（GPU 并行计算）', mapId: 'SYS.GPU.PARALLEL' },
  { id: 'BUS.SEMICONDUCTOR.ACCELERATOR_PLATFORM_ECONOMICS', x: 625, y: 640, labelSide: 'right', mapLabel: 'Accelerator Platform（加速器平台）', mapId: 'BUS.ACCEL.PLATFORM' },
  { id: 'SYSTEM.COMPUTE.ROOFLINE_ARITHMETIC_INTENSITY', x: 720, y: 445, labelSide: 'left', mapLabel: 'Roofline（屋顶线）', mapId: 'SYS.COMPUTE.ROOFLINE' },
  { id: 'BUS.SEMICONDUCTOR.ACCELERATOR_PERFORMANCE_ECONOMICS', x: 680, y: 650, labelSide: 'right', mapLabel: 'Performance Economics（性能经济学）', mapId: 'BUS.ACCEL.PERF' },
  { id: 'SYSTEM.COMPUTE.SERVER_NODE_ARCHITECTURE_INTERCONNECT', x: 775, y: 430, labelSide: 'left', mapLabel: 'Server Node（服务器节点）', mapId: 'SYS.SERVER.NODE' },
  { id: 'BUS.SEMICONDUCTOR.SERVER_SYSTEM_INTEGRATION_ECONOMICS', x: 735, y: 675, labelSide: 'right', mapLabel: 'System Integration（系统集成）', mapId: 'BUS.SERVER.INTEGRATION' },
  { id: 'SYSTEM.COMPUTE.CLUSTER_NETWORK_COLLECTIVE_COMMUNICATION', x: 825, y: 420, labelSide: 'left', mapLabel: 'Cluster Collective（集群集合通信）', mapId: 'SYS.CLUSTER.COLLECTIVE' },
  { id: 'BUS.SEMICONDUCTOR.CLUSTER_NETWORK_ECONOMICS', x: 790, y: 690, labelSide: 'right', mapLabel: 'Network Economics（集群网络经济学）', mapId: 'BUS.CLUSTER.NETWORK' },
  { id: 'SYSTEM.COMPUTE.DATA_CENTER_POWER_COOLING_RACK_CAPACITY', x: 875, y: 430, labelSide: 'left', mapLabel: 'Data Center Capacity（数据中心容量）', mapId: 'SYS.DC.CAPACITY' },
  { id: 'BUS.SEMICONDUCTOR.DATA_CENTER_INFRASTRUCTURE_ECONOMICS', x: 845, y: 680, labelSide: 'right', mapLabel: 'Infrastructure Economics（基础设施经济学）', mapId: 'BUS.DC.INFRA' },
  { id: 'SYSTEM.COMPUTE.CLOUD_RESOURCE_ABSTRACTION_VIRTUALIZATION_SCHEDULING', x: 925, y: 455, labelSide: 'left', mapLabel: 'Cloud Placement（云资源放置）', mapId: 'SYS.CLOUD.PLACEMENT' },
  { id: 'BUS.SEMICONDUCTOR.CLOUD_CAPACITY_ECONOMICS', x: 900, y: 655, labelSide: 'right', mapLabel: 'Cloud Capacity Economics（云容量经济学）', mapId: 'BUS.CLOUD.CAPACITY' },
  { id: 'SYSTEM.COMPUTE.CLOUD_RELIABILITY_REGIONS_FAILURE_DOMAINS', x: 975, y: 485, labelSide: 'left', mapLabel: 'Cloud Reliability（云可靠性）', mapId: 'SYS.CLOUD.RELIABILITY' },
  { id: 'BUS.SEMICONDUCTOR.CLOUD_SERVICE_RELIABILITY_ECONOMICS', x: 950, y: 625, labelSide: 'right', mapLabel: 'Reliability Economics（可靠性经济学）', mapId: 'BUS.CLOUD.RELIABILITY' },
  { id: 'SYSTEM.COMPUTE.CLOUD_STORAGE_DURABILITY_REPLICATION_CONSISTENCY', x: 1020, y: 525, labelSide: 'left', mapLabel: 'Cloud Storage（云存储）', mapId: 'SYS.CLOUD.STORAGE' },
  { id: 'BUS.SEMICONDUCTOR.CLOUD_STORAGE_ECONOMICS', x: 1000, y: 590, labelSide: 'right', mapLabel: 'Storage Economics（存储经济学）', mapId: 'BUS.CLOUD.STORAGE' },
  { id: 'SYSTEM.COMPUTE.CLOUD_NETWORK_DNS_DATA_MOVEMENT', x: 1065, y: 565, labelSide: 'left', mapLabel: 'Cloud Network（云网络）', mapId: 'SYS.CLOUD.NETWORK' },
  { id: 'BUS.SEMICONDUCTOR.CLOUD_NETWORK_EGRESS_ECONOMICS', x: 1040, y: 520, labelSide: 'right', mapLabel: 'Network Economics（云网络经济学）', mapId: 'BUS.CLOUD.NETWORK' },
  { id: 'SYSTEM.COMPUTE.CLOUD_ARCHITECTURE_INTEGRATION_DISASTER_RECOVERY', x: 1100, y: 605, labelSide: 'left', mapLabel: 'Cloud Recovery（云架构恢复）', mapId: 'SYS.CLOUD.RECOVERY' },
  { id: 'BUS.SEMICONDUCTOR.CLOUD_RESILIENCE_TCO_ECONOMICS', x: 1070, y: 555, labelSide: 'right', mapLabel: 'Recovery TCO（恢复总成本）', mapId: 'BUS.CLOUD.RECOVERY_TCO' },
  { id: 'SYSTEM.COMPUTE.CLOUD_ECONOMICS_SHARED_RESPONSIBILITY_INTEGRATION', x: 1135, y: 650, labelSide: 'left', mapLabel: 'Cloud Economics（云经济学）', mapId: 'SYS.CLOUD.ECONOMICS' },
  { id: 'BUS.SEMICONDUCTOR.CLOUD_TCO_BUILD_BUY_ECONOMICS', x: 1110, y: 570, labelSide: 'right', mapLabel: 'Build vs Buy（自建与购买）', mapId: 'BUS.CLOUD.BUILD_BUY' },
  { id: 'FRONTIER.AI.INFRASTRUCTURE', x: 610, y: 700, virtual: true },
]

const virtualNodes: GraphNode[] = [
  {
    id: 'SYSTEM.ECON.INFLATION',
    label: 'Inflation（通胀）',
    domain: 'SYSTEM',
    mastery: 'L0 seed',
    summary: 'A future macroeconomics node connected through oil prices, expectations, interest rates, and asset prices.',
    connections: ['META.SYSTEMS.SYSTEM'],
  },
  {
    id: 'FRONTIER.AI.INFRASTRUCTURE',
    label: 'AI Infrastructure（人工智能基础设施）',
    domain: 'FRONTIER',
    mastery: 'L0 seed',
    summary: 'A future AI systems node connected through compute, electricity, chips, data centers, and capital expenditure.',
    connections: ['META.SYSTEMS.SYSTEM'],
  },
]

const atlasNodes = [...nodes, ...virtualNodes]

const polygonRadii = [1, 0.82, 1.08, 0.9, 1.03, 0.76, 1.12, 0.86, 0.98, 0.8, 1.06]

const makeIslandPolygon = (point: DomainPoint, scale = 1) =>
  polygonRadii
    .map((radius, index) => {
      const angle = (Math.PI * 2 * index) / polygonRadii.length - Math.PI / 2
      const x = point.x + Math.cos(angle) * point.rx * radius * scale
      const y = point.y + Math.sin(angle) * point.ry * radius * scale
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

function App() {
  const [selectedNodeId, setSelectedNodeId] = useState('FRONTIER.AI.PRODUCTION_GOVERNANCE_INTEGRATION')
  const [selectedDomainId, setSelectedDomainId] = useState('FRONTIER')

  const selectedNode = useMemo(
    () => atlasNodes.find((node) => node.id === selectedNodeId) ?? atlasNodes[0],
    [selectedNodeId],
  )

  const selectedDomain = useMemo(
    () => domains.find((domain) => domain.id === selectedDomainId) ?? domains[0],
    [selectedDomainId],
  )

  const relatedIds = new Set([selectedNode.id, ...selectedNode.connections])
  const selectedNodePoint = nodePoints.find((point) => point.id === selectedNode.id)

  const selectDomain = (domainId: string) => {
    setSelectedDomainId(domainId)
    const firstNode = atlasNodes.find((node) => node.domain === domainId)
    if (firstNode) {
      setSelectedNodeId(firstNode.id)
    }
  }

  return (
    <main className="atlas-shell">
      <aside className="left-dock">
        <div className="brand-block">
          <p className="eyebrow">Tactical Knowledge Atlas（认知航海图）</p>
          <h1>嘟嘟人生知识图谱</h1>
        </div>

        <div className="dock-section">
          <div className="dock-title">
            <TimerReset size={17} />
            <span>今日学习</span>
          </div>
          <p className="eyebrow">{todayBrief.date}</p>
          <p className="today-title">{todayBrief.title}</p>
          <p className="today-question">{todayBrief.question}</p>
          <div className="study-steps">
            <span><BookOpen size={15} />45-60m 阅读思考</span>
            <span><Search size={15} />20-30m 追问讨论</span>
          </div>
        </div>

        <div className="dock-section">
          <div className="dock-title">
            <GitBranch size={17} />
            <span>AI 学习主线</span>
          </div>
          <ol className="route-list">
            {monthlyTrack.map((item, index) => (
              <li className={index === 4 ? 'current' : ''} key={item}>
                <span>{index + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>

        <div className="mail-chip">
          <Mail size={15} />
          Gmail delivery active
        </div>
      </aside>

      <section className="map-stage">
        <div className="map-toolbar">
          <div>
            <p className="eyebrow">Spatial Atlas（空间图谱）</p>
            <h2>领域是岛，节点是地标，连接是航线</h2>
          </div>
          <div className="legend">
            <span><i className="dot core" />已学习</span>
            <span><i className="dot seed" />待生长</span>
            <span><i className="line" />当前连接</span>
          </div>
        </div>

        <svg className="atlas-map" viewBox="0 0 1200 1100" role="img" aria-label="Personal knowledge atlas">
          <defs>
            <filter id="soft-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="island-glow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="9" result="blur" />
              <feColorMatrix
                in="blur"
                result="coloredBlur"
                type="matrix"
                values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.72 0"
              />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {domainPoints.map((point) => (
              <linearGradient gradientUnits="userSpaceOnUse" id={`grad-${point.id}`} key={point.id} x1={point.x - point.rx} x2={point.x + point.rx} y1={point.y - point.ry} y2={point.y + point.ry}>
                <stop offset="0%" stopColor={point.colorA} />
                <stop offset="100%" stopColor={point.colorB} />
              </linearGradient>
            ))}
          </defs>

          <g className="grid-lines">
            {Array.from({ length: 13 }).map((_, index) => (
              <path d={`M ${index * 100} 0 L ${index * 100 - 90} 760`} key={`v-${index}`} />
            ))}
            {Array.from({ length: 9 }).map((_, index) => (
              <path d={`M 0 ${index * 95} L 1200 ${index * 95 - 48}`} key={`h-${index}`} />
            ))}
          </g>

          <g className="domain-links">
            {domainPoints.filter((domain) => domain.id !== 'META').map((domain) => {
              const meta = domainPoints[0]
              const hot = selectedDomainId === domain.id || selectedDomainId === 'META'
              return (
                <path
                  className={hot ? 'magnetic-line active' : 'magnetic-line'}
                  d={`M ${meta.x} ${meta.y} C ${(meta.x + domain.x) / 2} ${meta.y + 24}, ${(meta.x + domain.x) / 2} ${domain.y - 24}, ${domain.x} ${domain.y}`}
                  key={domain.id}
                />
              )
            })}
          </g>

          <g className="contours">
            {domainPoints.map((point) => {
              const domain = domains.find((item) => item.id === point.id)
              const selected = selectedDomainId === point.id
              return (
                <g
                  className={selected ? 'island-contour selected' : 'island-contour'}
                  key={point.id}
                  onClick={() => selectDomain(point.id)}
                  transform={`rotate(${point.rotate} ${point.x} ${point.y})`}
                >
                  <polygon className="island-aura" points={makeIslandPolygon(point, 1.12)} />
                  <polygon className="island-shape" fill={`url(#grad-${point.id})`} points={makeIslandPolygon(point)} />
                  <polygon className="island-shelf shelf-1" points={makeIslandPolygon(point, 0.78)} />
                  <polygon className="island-shelf shelf-2" points={makeIslandPolygon(point, 0.52)} />
                  <text className="domain-code" x={point.x - point.rx * 0.52} y={point.y - 8}>{point.code}</text>
                  <text className="domain-name" x={point.x - point.rx * 0.52} y={point.y + 18}>
                    {domain?.nameEn}
                  </text>
                  <text className="domain-zh" x={point.x - point.rx * 0.52} y={point.y + 40}>
                    {domain?.nameZh}
                  </text>
                </g>
              )
            })}
          </g>

          <g className="node-links">
            {selectedNodePoint && selectedNode.connections.map((targetId) => {
              const target = nodePoints.find((point) => point.id === targetId)
              if (!target) return null
              return (
                <path
                  className="selected-link"
                  d={`M ${selectedNodePoint.x} ${selectedNodePoint.y} C ${(selectedNodePoint.x + target.x) / 2} ${selectedNodePoint.y - 90}, ${(selectedNodePoint.x + target.x) / 2} ${target.y + 90}, ${target.x} ${target.y}`}
                  key={`${selectedNode.id}-${targetId}`}
                />
              )
            })}
          </g>

          <g className="knowledge-nodes">
            {nodePoints.map((point) => {
              const node = atlasNodes.find((item) => item.id === point.id)
              if (!node) return null
              const selected = selectedNodeId === node.id
              const related = relatedIds.has(node.id)
              const labelLeft = point.labelSide === 'left'
              const labelX = point.x + (labelLeft ? -16 : 16)
              return (
                <g
                  className={`knowledge-node ${point.virtual ? 'seed' : 'core'} ${selected ? 'selected' : ''} ${related ? 'related' : ''}`}
                  key={node.id}
                  onClick={() => {
                    setSelectedNodeId(node.id)
                    setSelectedDomainId(node.domain)
                  }}
                  tabIndex={0}
                >
                  <circle className="node-halo" cx={point.x} cy={point.y} r={selected ? 28 : 20} />
                  <circle className="node-dot" cx={point.x} cy={point.y} r={point.virtual ? 7 : 10} />
                  <text className="node-label" textAnchor={labelLeft ? 'end' : 'start'} x={labelX} y={point.y - 12}>{point.mapLabel ?? node.label}</text>
                  <text className="node-id" textAnchor={labelLeft ? 'end' : 'start'} x={labelX} y={point.y + 8}>{point.mapId ?? node.id}</text>
                </g>
              )
            })}
          </g>
        </svg>
      </section>

      <aside className="inspector">
        <div className="inspector-head">
          <p className="eyebrow">Inspector（节点详情）</p>
          <h2>{selectedNode.label}</h2>
          <span>{selectedNode.id}</span>
        </div>

        <div className="mastery-meter">
          <span>{selectedNode.mastery}</span>
          <div><i /></div>
        </div>

        <section className="inspector-section">
          <h3>Core Definition（核心解释）</h3>
          <p>{selectedNode.summary}</p>
        </section>

        <section className="inspector-section">
          <h3>Island（所属岛屿）</h3>
          <button type="button" onClick={() => selectDomain(selectedNode.domain)}>
            <Compass size={16} />
            {selectedDomain.nameEn}（{selectedDomain.nameZh}）
          </button>
        </section>

        <section className="inspector-section">
          <h3>Connections（连接）</h3>
          <div className="connection-stack">
            {selectedNode.connections.map((id) => (
              <button
                key={id}
                onClick={() => {
                  if (atlasNodes.some((node) => node.id === id)) {
                    setSelectedNodeId(id)
                    setSelectedDomainId(atlasNodes.find((node) => node.id === id)?.domain ?? selectedDomainId)
                  }
                }}
                type="button"
              >
                {id}
              </button>
            ))}
          </div>
        </section>

        <section className="inspector-section">
          <h3>Branches（岛屿分支）</h3>
          <div className="module-list">
            {selectedDomain.modules.map((module) => (
              <span key={module}>{module}</span>
            ))}
          </div>
        </section>
      </aside>
    </main>
  )
}

export default App
