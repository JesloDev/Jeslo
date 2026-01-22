
import React from 'react';
import { Candidate, PollingBooth } from './types';

export const NIGERIA_CANDIDATES: Candidate[] = [
  {
    id: 'cand_1',
    name: 'Chief Amadi Okoro',
    party: 'Progressive Alliance Party (PAP)',
    logo: 'https://picsum.photos/seed/party1/200',
    description: 'Focusing on economic revitalization and technology-driven governance.'
  },
  {
    id: 'cand_2',
    name: 'Dr. Aisha Yusuf',
    party: 'National Unity Movement (NUM)',
    logo: 'https://picsum.photos/seed/party2/200',
    description: 'Committed to education reform and healthcare accessibility for all.'
  },
  {
    id: 'cand_3',
    name: 'Barr. Segun Ademola',
    party: 'Federalist Reform Party (FRP)',
    logo: 'https://picsum.photos/seed/party3/200',
    description: 'Advocating for true federalism and infrastructure development.'
  }
];

export const MOCK_BOOTHS: PollingBooth[] = [
  { id: 'b1', name: 'Alimosho Local Govt Secretariat', address: '3 Akowonjo Rd, Egbeda, Lagos', latitude: 6.6018, longitude: 3.2974 },
  { id: 'b2', name: 'Ikeja High School', address: 'Obafemi Awolowo Way, Ikeja, Lagos', latitude: 6.6010, longitude: 3.3515 },
  { id: 'b3', name: 'National Library Building', address: 'Plot 274, Sanusi Fafunwa St, Victoria Island', latitude: 6.4311, longitude: 3.4244 },
  { id: 'b4', name: 'Surulere Sports Center', address: 'National Stadium, Surulere, Lagos', latitude: 6.4975, longitude: 3.3644 }
];
