export interface SystemInfo {
  hostname: string;
  platform: string;
  uptime: number;
  cpu: number;
  ram: number;
  ramUsedGb: number;
  ramTotalGb: number;
  disk: number | null;
  cores: number;
  node: string;
  timestamp: string;
}
