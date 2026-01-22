
export enum VotingStep {
  WELCOME = 'WELCOME',
  PVC_VERIFICATION = 'PVC_VERIFICATION',
  BIOMETRIC_AUTH = 'BIOMETRIC_AUTH',
  VOTING_BALLOT = 'VOTING_BALLOT',
  BOOTH_FINDER = 'BOOTH_FINDER',
  CONFIRMATION = 'CONFIRMATION',
  RESULTS = 'RESULTS'
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  logo: string;
  description: string;
}

export interface VoterInfo {
  voterId: string;
  fullName: string;
  state: string;
  lga: string;
  pollingUnit: string;
  isDiaspora: boolean;
}

export interface PollingBooth {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  distance?: number;
}
