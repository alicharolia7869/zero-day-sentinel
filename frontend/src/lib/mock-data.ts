export interface NetworkEvent {
  id: string;
  timestamp: string;
  sourceIp: string;
  destinationIp: string;
  port: number;
  protocol: "TCP" | "UDP" | "ICMP" | "HTTP" | "HTTPS" | "DNS";
  device: string;
  user: string;
  eventType: string;
  anomalyScore: number; // 0 - 100
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  status: "NORMAL" | "ANOMALOUS" | "FLAGGED";
  bytesTransferred: number;
  connectionFreq: number;
}

export interface Threat {
  id: string;
  title: string;
  timestamp: string;
  sourceIp: string;
  destinationIp: string;
  port: number;
  protocol: string;
  user: string;
  device: string;
  anomalyScore: number; // 0 - 100
  confidenceScore: number; // 0 - 100
  riskLevel: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  status: "NEW" | "INVESTIGATING" | "CONTAINED" | "RESOLVED";
  assignedAnalyst?: string;
  xaiFactors: { factor: string; percentage: number; description: string }[];
  behavioralDeviations: string[];
  relatedEventsCount: number;
  detectionExplanation: string;
  recommendedResponse: string[];
}

export interface IncidentTimelineItem {
  timestamp: string;
  title: string;
  description: string;
  severity: "INFO" | "WARNING" | "CRITICAL";
  type: string;
}

export interface Incident {
  id: string;
  threatId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  status: "NEW" | "INVESTIGATING" | "CONTAINED" | "RESOLVED";
  affectedDevice: string;
  affectedUser: string;
  assignedAnalyst: string;
  timeline: IncidentTimelineItem[];
  notes: { analyst: string; timestamp: string; note: string }[];
}

export interface DeviceRisk {
  id: string;
  deviceName: string;
  ipAddress: string;
  deviceType: "Workstation" | "Database Server" | "Domain Controller" | "API Gateway" | "IoT Camera";
  owner: string;
  riskScore: number;
  activeAnomalies: number;
  status: "SECURE" | "WARNING" | "COMPROMISED";
}

export interface BaselineMetric {
  category: string;
  metric: string;
  normalValue: string;
  currentValue: string;
  deviationPercentage: number;
  status: "NORMAL" | "MODERATE_ANOMALY" | "HIGH_ANOMALY";
}

export const INITIAL_MOCK_EVENTS: NetworkEvent[] = [
  {
    id: "EVT-9001",
    timestamp: "2026-08-13 13:50:12",
    sourceIp: "192.168.1.104",
    destinationIp: "10.0.0.45",
    port: 443,
    protocol: "HTTPS",
    device: "WS-ANALYST-04",
    user: "j.doe",
    eventType: "Outbound Web Session",
    anomalyScore: 12,
    riskLevel: "LOW",
    status: "NORMAL",
    bytesTransferred: 14200,
    connectionFreq: 14,
  },
  {
    id: "EVT-9002",
    timestamp: "2026-08-13 13:51:04",
    sourceIp: "192.168.1.24",
    destinationIp: "185.220.101.5",
    port: 8443,
    protocol: "TCP",
    device: "DB-PROD-PRIMARY",
    user: "svc_backup",
    eventType: "Unusual Outbound Transfer",
    anomalyScore: 94,
    riskLevel: "CRITICAL",
    status: "ANOMALOUS",
    bytesTransferred: 48500000,
    connectionFreq: 1420,
  },
  {
    id: "EVT-9003",
    timestamp: "2026-08-13 13:51:22",
    sourceIp: "192.168.2.88",
    destinationIp: "10.0.4.12",
    port: 3389,
    protocol: "TCP",
    device: "WS-DEV-12",
    user: "admin_test",
    eventType: "RDP Brute Pattern",
    anomalyScore: 82,
    riskLevel: "HIGH",
    status: "ANOMALOUS",
    bytesTransferred: 230000,
    connectionFreq: 240,
  },
  {
    id: "EVT-9004",
    timestamp: "2026-08-13 13:51:45",
    sourceIp: "10.0.0.15",
    destinationIp: "10.0.0.2",
    port: 53,
    protocol: "DNS",
    device: "DC-PRIMARY",
    user: "SYSTEM",
    eventType: "Internal DNS Query",
    anomalyScore: 5,
    riskLevel: "LOW",
    status: "NORMAL",
    bytesTransferred: 450,
    connectionFreq: 50,
  },
  {
    id: "EVT-9005",
    timestamp: "2026-08-13 13:52:01",
    sourceIp: "192.168.1.189",
    destinationIp: "45.154.255.12",
    port: 9001,
    protocol: "TCP",
    device: "WS-FINANCE-02",
    user: "m.chen",
    eventType: "Encrypted Beacon Pattern",
    anomalyScore: 88,
    riskLevel: "HIGH",
    status: "ANOMALOUS",
    bytesTransferred: 1280000,
    connectionFreq: 310,
  },
  {
    id: "EVT-9006",
    timestamp: "2026-08-13 13:52:19",
    sourceIp: "10.0.10.4",
    destinationIp: "10.0.10.99",
    port: 8080,
    protocol: "HTTP",
    device: "K8S-NODE-01",
    user: "deploy_bot",
    eventType: "Container Service Mesh Call",
    anomalyScore: 18,
    riskLevel: "LOW",
    status: "NORMAL",
    bytesTransferred: 64000,
    connectionFreq: 85,
  },
];

export const MOCK_THREATS: Threat[] = [
  {
    id: "ZD-2026-00128",
    title: "Zero-Day Exfiltration Vector via High-Port HTTPS Tunnel",
    timestamp: "2026-08-13 13:45:00",
    sourceIp: "192.168.1.24",
    destinationIp: "185.220.101.5",
    port: 8443,
    protocol: "TCP/HTTPS",
    user: "svc_backup",
    device: "DB-PROD-PRIMARY",
    anomalyScore: 96,
    confidenceScore: 94,
    riskLevel: "CRITICAL",
    status: "NEW",
    assignedAnalyst: "Alex Mercer (Lead SOC)",
    xaiFactors: [
      { factor: "Unusual Connection Frequency", percentage: 92, description: "1,420 connections/hr vs historical 150/hr (+846% burst)" },
      { factor: "Unknown External Destination", percentage: 84, description: "IP first seen in enterprise subnet; low reputation score" },
      { factor: "Abnormal Data Transfer Volume", percentage: 76, description: "48.5 MB payload in 120 sec window from core DB server" },
      { factor: "High-Port Behavioral Deviation", percentage: 61, description: "Port 8443 utilized outside scheduled maintenance window" },
      { factor: "Temporal User Anomaly", percentage: 48, description: "Service account login triggered outside 02:00 AM cron window" }
    ],
    behavioralDeviations: [
      "Destination IP 185.220.101.5 has 0 prior occurrences in 90-day baseline.",
      "Outbound payload volume exceeds 99.8th percentile for DB-PROD-PRIMARY.",
      "Connection periodicity displays jitter characteristics matching C2 beaconing."
    ],
    relatedEventsCount: 14,
    detectionExplanation: "Isolation Forest algorithm detected extreme multidimensional outlier status (Score 0.96). The combination of anomalous destination IP, uncharacteristic outbound volume, and off-schedule service account invocation triggered a Zero-Day critical alert without requiring a signatures match.",
    recommendedResponse: [
      "Isolate host DB-PROD-PRIMARY (192.168.1.24) from core VLAN immediately.",
      "Revoke session tokens for service account 'svc_backup'.",
      "Block egress traffic to destination subnet 185.220.101.0/24 on firewall edge.",
      "Initiate memory forensics dump on DB-PROD-PRIMARY."
    ]
  },
  {
    id: "ZD-2026-00129",
    title: "Lateral Movement & Kerberoasting Anomaly Pattern",
    timestamp: "2026-08-13 13:22:15",
    sourceIp: "192.168.2.88",
    destinationIp: "10.0.0.15",
    port: 88,
    protocol: "Kerberos/UDP",
    user: "admin_test",
    device: "WS-DEV-12",
    anomalyScore: 84,
    confidenceScore: 89,
    riskLevel: "HIGH",
    status: "INVESTIGATING",
    assignedAnalyst: "Sarah Connor (Tier 2)",
    xaiFactors: [
      { factor: "TGS Ticket Request Spikes", percentage: 88, description: "45 Service Ticket requests in under 10 seconds" },
      { factor: "Privileged User Account Deviation", percentage: 79, description: "Test account requesting SPNs for SQL Service" },
      { factor: "Non-standard Workstation Origin", percentage: 64, description: "Dev subnet host targeting Core Domain Controller" }
    ],
    behavioralDeviations: [
      "User 'admin_test' requested 40+ SPN tickets within 10 seconds.",
      "Workstation WS-DEV-12 active after business hours."
    ],
    relatedEventsCount: 8,
    detectionExplanation: "Unsupervised Local Outlier Factor (LOF) flagged high local density divergence. Fast repeated Kerberos TGS requests from non-domain-admin host indicates potential credential harvesting.",
    recommendedResponse: [
      "Disable Active Directory user account 'admin_test'.",
      "Reset SPN account passwords for SQL & KRBTGT.",
      "Review Domain Controller security logs for event ID 4769."
    ]
  },
  {
    id: "ZD-2026-00130",
    title: "Encrypted Reverse Shell Beaconing Behavior",
    timestamp: "2026-08-13 12:50:30",
    sourceIp: "192.168.1.189",
    destinationIp: "45.154.255.12",
    port: 9001,
    protocol: "TCP",
    user: "m.chen",
    device: "WS-FINANCE-02",
    anomalyScore: 78,
    confidenceScore: 82,
    riskLevel: "HIGH",
    status: "NEW",
    xaiFactors: [
      { factor: "Strict Periodicity (Jitter < 2%)", percentage: 91, description: "Regular pulse every 45.0 seconds exactly" },
      { factor: "Uncommon TCP Egress Port", percentage: 70, description: "Port 9001 rarely allowed for endpoint outbound traffic" }
    ],
    behavioralDeviations: [
      "Traffic pattern fits automated command-and-control polling baseline."
    ],
    relatedEventsCount: 22,
    detectionExplanation: "Autoencoder Reconstruction Error exceeded 3.8x baseline variance threshold due to strict interval telemetry.",
    recommendedResponse: [
      "Terminate process PID 4412 on WS-FINANCE-02.",
      "Sinkhole IP destination 45.154.255.12."
    ]
  }
];

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: "INC-2026-882",
    threatId: "ZD-2026-00128",
    title: "Critical Database Data Exfiltration via High-Port Tunnel",
    createdAt: "2026-08-13 13:45:10",
    updatedAt: "2026-08-13 13:52:00",
    severity: "CRITICAL",
    status: "INVESTIGATING",
    affectedDevice: "DB-PROD-PRIMARY (192.168.1.24)",
    affectedUser: "svc_backup",
    assignedAnalyst: "Alex Mercer",
    timeline: [
      { timestamp: "13:42:01", title: "Normal System Operation", description: "Routine DB query baseline traffic active.", severity: "INFO", type: "BASELINE" },
      { timestamp: "13:44:13", title: "Service Account Session Initiated", description: "Account 'svc_backup' authenticated from unusual host 192.168.1.24.", severity: "WARNING", type: "AUTH" },
      { timestamp: "13:44:45", title: "Outbound Connection Established", description: "High-port TCP 8443 handshake to 185.220.101.5.", severity: "WARNING", type: "NETWORK" },
      { timestamp: "13:45:00", title: "Zero-Day Anomaly Triggered", description: "Isolation Forest Anomaly Score calculated at 0.96 (CRITICAL).", severity: "CRITICAL", type: "DETECTION" },
      { timestamp: "13:46:12", title: "Automated Incident Escalation", description: "Alert generated and dispatched to SOC Tier 3 queue.", severity: "CRITICAL", type: "ALERT" }
    ],
    notes: [
      { analyst: "Alex Mercer", timestamp: "13:48:30", note: "Isolated host 192.168.1.24 on Palo Alto Firewall. Memory capture script running." },
      { analyst: "Sarah Connor", timestamp: "13:50:15", note: "Destination IP 185.220.101.5 matches known Tor exit node cluster, but zero payload signatures matched Snort rules." }
    ]
  }
];

export const MOCK_DEVICE_RISKS: DeviceRisk[] = [
  { id: "DEV-01", deviceName: "DB-PROD-PRIMARY", ipAddress: "192.168.1.24", deviceType: "Database Server", owner: "Data Architecture Team", riskScore: 96, activeAnomalies: 4, status: "COMPROMISED" },
  { id: "DEV-02", deviceName: "WS-DEV-12", ipAddress: "192.168.2.88", deviceType: "Workstation", owner: "Engineering Subnet", riskScore: 84, activeAnomalies: 2, status: "WARNING" },
  { id: "DEV-03", deviceName: "WS-FINANCE-02", ipAddress: "192.168.1.189", deviceType: "Workstation", owner: "Finance Admin", riskScore: 78, activeAnomalies: 3, status: "WARNING" },
  { id: "DEV-04", deviceName: "DC-PRIMARY", ipAddress: "10.0.0.15", deviceType: "Domain Controller", owner: "IT Infra", riskScore: 22, activeAnomalies: 0, status: "SECURE" },
  { id: "DEV-05", deviceName: "API-GATEWAY-01", ipAddress: "10.0.0.8", deviceType: "API Gateway", owner: "Cloud Ops", riskScore: 35, activeAnomalies: 1, status: "SECURE" }
];

export const MOCK_BASELINES: BaselineMetric[] = [
  { category: "Network Egress", metric: "HTTPS Connection Volume", normalValue: "120 – 180 / hour", currentValue: "1,420 / hour", deviationPercentage: 688, status: "HIGH_ANOMALY" },
  { category: "Authentication", metric: "Kerberos TGS Ticket Rate", normalValue: "2 – 5 / min", currentValue: "45 / 10 sec", deviationPercentage: 540, status: "HIGH_ANOMALY" },
  { category: "Payload Size", metric: "DB Outbound Transfer", normalValue: "1.2 MB / hour", currentValue: "48.5 MB / 2 min", deviationPercentage: 3940, status: "HIGH_ANOMALY" },
  { category: "Port Diversity", metric: "Non-standard TCP Egress Ports", normalValue: "0 – 2 distinct", currentValue: "18 distinct", deviationPercentage: 800, status: "MODERATE_ANOMALY" },
  { category: "User Behavior", metric: "Off-hours Service Login", normalValue: "0.01 probability", currentValue: "Active Session", deviationPercentage: 100, status: "MODERATE_ANOMALY" }
];

export const MOCK_MODEL_PERFORMANCE = {
  isolationForest: { precision: 0.942, recall: 0.918, f1Score: 0.930, rocAuc: 0.965, falsePositiveRate: 0.024 },
  localOutlierFactor: { precision: 0.895, recall: 0.874, f1Score: 0.884, rocAuc: 0.921, falsePositiveRate: 0.041 },
  oneClassSVM: { precision: 0.861, recall: 0.852, f1Score: 0.856, rocAuc: 0.894, falsePositiveRate: 0.058 },
  autoencoder: { precision: 0.968, recall: 0.945, f1Score: 0.956, rocAuc: 0.982, falsePositiveRate: 0.012 },
  confusionMatrix: {
    truePositives: 412,
    falsePositives: 11,
    trueNegatives: 8940,
    falseNegatives: 37
  }
};
