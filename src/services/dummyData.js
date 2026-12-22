// Dummy Contacts Data
// Firestore CRUD will be connected here later.
export const initialContacts = [
  {
    id: '1',
    name: 'Aravind (Dad)',
    relation: 'Father',
    phone: '+91 98765 43210',
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Saritha (Mom)',
    relation: 'Mother',
    phone: '+91 87654 32109',
    isFavorite: true,
  },
  {
    id: '3',
    name: 'Pooja (Sister)',
    relation: 'Sister',
    phone: '+91 76543 21098',
    isFavorite: false,
  },
  {
    id: '4',
    name: 'Aditya (Friend)',
    relation: 'Friend',
    phone: '+91 65432 10987',
    isFavorite: false,
  }
];

// Helper functions for CRUD simulation
// Firestore CRUD will be connected here.
export const getLocalContacts = () => {
  const data = localStorage.getItem('contacts');
  if (!data) {
    localStorage.setItem('contacts', JSON.stringify(initialContacts));
    return initialContacts;
  }
  return JSON.parse(data);
};

export const saveLocalContacts = (contacts) => {
  localStorage.setItem('contacts', JSON.stringify(contacts));
};

// Dummy Helpline Data
export const helplineNumbers = [
  {
    id: '1',
    name: 'All-in-One Emergency Response',
    number: '112',
    category: 'National Emergency',
    iconName: 'ShieldAlert',
  },
  {
    id: '2',
    name: 'Women Helpline',
    number: '1091',
    category: 'Women Safety',
    iconName: 'UserCheck',
  },
  {
    id: '3',
    name: 'Child Helpline',
    number: '1098',
    category: 'Child Care',
    iconName: 'Baby',
  },
  {
    id: '4',
    name: 'Police Emergency Response',
    number: '100',
    category: 'Police',
    iconName: 'ShieldAlert',
  },
  {
    id: '5',
    name: 'Ambulance Support',
    number: '102',
    category: 'Medical Emergency',
    iconName: 'HeartPulse',
  },
  {
    id: '6',
    name: 'Domestic Abuse Helpline',
    number: '181',
    category: 'Crisis Support',
    iconName: 'Home',
  }
];

// Dummy Safety Tips Data
export const safetyTips = [
  {
    id: '1',
    category: 'travel',
    title: 'Travel Safety Precautions',
    description: 'Ensure safety while commuting in public transit, buses, or trains.',
    iconName: 'Train',
    steps: [
      'Stand near the ticket counter or in crowded, well-lit spaces while waiting.',
      'Always enter ladies-only coaches in subways or commuter trains whenever available.',
      'Be alert and avoid using headphones or looking down at your mobile phone continuously.',
      'If you feel someone is following you, change your direction and walk toward public shops immediately.'
    ]
  },
  {
    id: '2',
    category: 'night',
    title: 'Night Safety Guidelines',
    description: 'Crucial steps to stay secure when walking or working during night hours.',
    iconName: 'Moon',
    steps: [
      'Avoid poorly lit shortcuts, isolated parks, or empty alleyways.',
      'Walk confidently and keep your hands free (not buried in pockets).',
      'Keep your emergency contact list on speed dial and check in with your family before departing.',
      'Hold your keys in hand when approaching your vehicle or building entrance for quick entry.'
    ]
  },
  {
    id: '3',
    category: 'cab',
    title: 'Safe Cab Riding Protocol',
    description: 'Essential check-lists to follow before and during rides in cabs or rental rides.',
    iconName: 'Car',
    steps: [
      'Before getting in, always verify the license plate number and the driver image with the app record.',
      'Do not get in if the driver has anyone else in the car with them.',
      'Always sit in the back seat to remain out of reach and gain exit options on either side.',
      'Share your live tracking link with at least two trusted emergency contacts immediately.'
    ]
  },
  {
    id: '4',
    category: 'cyber',
    title: 'Cyber Security & Digital Safety',
    description: 'Protect your identity, social media accounts, and location details online.',
    iconName: 'Lock',
    steps: [
      'Do not share real-time locations or check-ins publicly on social media platforms.',
      'Enable strict privacy and two-factor authentication on all communication platforms.',
      'Be wary of strangers asking for video calls or personal images online.',
      'Use trusted screen-locking, application vaulting, and remote-erase tools on your device.'
    ]
  },
  {
    id: '5',
    category: 'preparedness',
    title: 'Emergency Preparedness Checklist',
    description: 'Keep your smart device configured and ready to trigger instant alarms.',
    iconName: 'Compass',
    steps: [
      'Enable hard-button triggers on your phone (e.g., press power button 5 times to trigger SOS).',
      'Ensure your phone battery stays above 30% or keep a portable power bank handy.',
      'Carry essential self-defence tools like pepper spray, whistle, or loud audible alarms.',
      'Memorize at least two critical emergency contact numbers for crisis callouts.'
    ]
  },
  {
    id: '6',
    category: 'defence',
    title: 'Tactical Self Defence Tips',
    description: 'Simple physical actions you can perform if confronted with physical threat.',
    iconName: 'Flame',
    steps: [
      'Aim for highly sensitive targets: the eyes, nose, throat, and groin.',
      'Use the heel of your palm, side of your hand, elbow, or knees for high impact.',
      'If grabbed from behind, throw your head back into the attacker’s nose with force.',
      'Yell "FIRE" or "STOP" as loudly as possible to gain the immediate attention of bystanders.'
    ]
  }
];

// Dummy Notifications Data
// Firebase Cloud Messaging integration can update this list in real time.
export const initialNotifications = [
  {
    id: '1',
    title: 'SOS Alert Triggered',
    message: 'Emergency SOS alert broadcasted to Dad and Mom with location. Live tracking link sent.',
    timestamp: '2026-07-12T01:10:00-07:00',
    type: 'sos',
    read: false,
  },
  {
    id: '2',
    title: 'Safe Zone Checkpoint',
    message: 'You have entered a highly secure safe zone. Community policing is highly active here.',
    timestamp: '2026-07-11T23:45:00-07:00',
    type: 'system',
    read: true,
  },
  {
    id: '3',
    title: 'Medium Risk Level Warning',
    message: 'AI safety monitor analyzed the area as Medium Risk. Please share live location.',
    timestamp: '2026-07-11T21:15:00-07:00',
    type: 'alert',
    read: true,
  },
  {
    id: '4',
    title: 'System Feature Update',
    message: 'Real-time AI Audio & Video Women Safety AI monitoring successfully optimized.',
    timestamp: '2026-07-10T14:30:00-07:00',
    type: 'update',
    read: true,
  }
];

export const getLocalNotifications = () => {
  const data = localStorage.getItem('notifications');
  if (!data) {
    localStorage.setItem('notifications', JSON.stringify(initialNotifications));
    return initialNotifications;
  }
  return JSON.parse(data);
};

export const saveLocalNotifications = (notifications) => {
  localStorage.setItem('notifications', JSON.stringify(notifications));
};

// Dummy Live Location
// Geolocation API will be connected here later.
export const initialLocation = {
  latitude: 13.0827,
  longitude: 80.2707,
  address: 'Guindy National Park Pathway, Chennai, Tamil Nadu, 600032',
  accuracy: '5 meters (High Precision GPS)',
  lastUpdated: 'Just now'
};

// Dummy AI Monitoring Report
export const dummyAIReport = {
  riskLevel: 'Medium',
  safetyScore: 72,
  locationStatus: 'Active commute route - Moderate lighting - Low street density',
  nearbyPoliceCount: 2,
  nearbyHospitalCount: 1,
  policeStations: [
    'Guindy Police Station (0.8 km)',
    'Saidapet Police Station (1.4 km)'
  ],
  hospitals: [
    'Fortis Malar Hospital (2.1 km)',
    'Apollo Speciality Hospital (3.0 km)'
  ],
  recommendations: [
    'Share live location with your primary emergency contacts.',
    'Remain on the main arterial road, avoid taking inner pathways.',
    'Turn on the AI audio monitoring service for real-time risk alert triggers.'
  ],
  timestamp: 'Just now'
};

// Dummy Safe Route Data
export const dummyRouteInfo = {
  source: 'Guindy Metro Station, Chennai',
  destination: 'Adyar Bus Terminus, Chennai',
  estimatedTime: '18 mins',
  distance: '5.2 km',
  riskPercentage: 12,
  safetyRating: 4.8,
  alternativeRouteName: 'Velachery Main Rd Shortcut',
  alternativeRiskPercentage: 45
};

// Dummy Audio & Video Recording Storage simulation
// Firebase Storage will handle this later.
export const dummyAudioRecordings = [
  {
    id: 'a1',
    fileName: 'MOCK_AUDIO_REC_001.mp3',
    timestamp: '2026-07-11 22:15:30',
    duration: '00:45',
    size: '1.2 MB',
    url: '#'
  },
  {
    id: 'a2',
    fileName: 'MOCK_AUDIO_REC_002.mp3',
    timestamp: '2026-07-10 19:40:12',
    duration: '02:10',
    size: '4.8 MB',
    url: '#'
  }
];

export const dummyVideoRecordings = [
  {
    id: 'v1',
    fileName: 'MOCK_VIDEO_REC_001.mp4',
    timestamp: '2026-07-11 22:16:10',
    duration: '00:15',
    size: '12.4 MB',
    url: '#'
  }
];

// Profile Setup

export const initialProfile = {
  name: 'Aarthi Srinivasan',
  phone: '+91 91234 56789',
  email: 'sriaarthi2702@gmail.com',
  bloodGroup: 'O+ Positive',
  medicalConditions: 'Asthma (Carries inhaler always)',
  allergies: 'Penicillin, Dust allergies',
  avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200'
};

export const getLocalProfile = () => {
  const data = localStorage.getItem('profile');
  if (!data) {
    localStorage.setItem('profile', JSON.stringify(initialProfile));
    return initialProfile;
  }
  return JSON.parse(data);
};

export const saveLocalProfile = (profile) => {
  localStorage.setItem('profile', JSON.stringify(profile));
};
