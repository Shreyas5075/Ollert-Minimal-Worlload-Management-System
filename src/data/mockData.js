/*
 * mockData.js
 * -----------
 * Hardcoded sample data that mirrors what the backend Oracle DB
 * would eventually return. We talked to Prof. Zulikram about the
 * field names on 2-Mar — he confirmed `totalHour` stays as a
 * string with the "Hour" suffix because of the PDF export format.
 *
 * TODO: swap these out for real API calls once the Node middleware
 * is up (target: end of sprint-3).
 */

// ---- user accounts (matches LDAP uid format) ----
export const users = {
  standard: {
    id: 'usr_zk01',
    name: 'Zulikram Zainuddin',
    username: 'zulikram',
    password: 'password', // obviously this won't stay, just for demo login
    role: 'standard',
    avatar: null
  },
  admin: {
    id: 'adm_st01',
    name: 'Dr. Sarah Thompson',
    username: 'admin',
    password: 'password',
    role: 'admin',
    avatar: null // placeholder — we need to grab headshots from staff portal
  }
};

/*
 * staffMembers — the four people Prof. Sarah manages; she asked us to
 * show teaching/research/admin hours side-by-side so she can spot overloads.
 * `shortName` is what goes under the avatar circles in the People grid.
 */
export const staffMembers = [
  {
    id: 'staff-001',
    name: 'Cut Rahmizah',
    shortName: 'Cut',
    avatar: null,
    teaching:        { used: 80, total: 100 },
    research:        { used: 30, total: 100 },
    administration:  { used: 20, total: 100 }
  },
  {
    id: 'staff-002',
    name: 'Hafizh Manurung',
    shortName: 'Hafizh',
    avatar: null,
    teaching:        { used: 60, total: 100 },
    research:        { used: 50, total: 100 },
    administration:  { used: 40, total: 100 }
  },
  {
    id: 'staff-003',
    name: 'Joel Henderson',
    shortName: 'Joel',
    avatar: null,
    teaching:        { used: 50, total: 100 },
    research:        { used: 45, total: 100 },
    administration:  { used: 35, total: 100 }
  },
  {
    id: 'staff-004',
    name: 'Rina Farhanah',
    shortName: 'Rina',
    avatar: null,
    teaching:        { used: 33, total: 100 },
    research:        { used: 40, total: 100 },
    administration:  { used: 40, total: 100 }
  }
];

// workload summary for the logged-in standard user (Zulikram)
// percentage field goes into the small stat card below the hours figure
export const standardUserWorkload = {
  teaching:       { used: 33, total: 100, percentage: 20 },
  research:       { used: 40, total: 100, percentage: 20 },
  administration: { used: 40, total: 100, percentage: 20 }
};

// Sarah's admin-level rollup — `people` is how many staff contribute to that bucket
export const adminWorkload = {
  teaching:       { people: 10, used: 153, total: 500, percentage: 20 },
  research:       { people: 10, used:  40, total: 500, percentage: 20 },
  administration: { people: 10, used:  40, total: 500, percentage: 20 }
};

// colours agreed with UX team — teal for teaching, mid-blue research, dark-navy admin
export const donutData = {
  standard: [
    { name: 'Teaching',       value: 28.6, color: '#2a7f8f' },
    { name: 'Research',       value: 28.6, color: '#5b9bd5' },
    { name: 'Administration', value: 42.9, color: '#1e3a5f' }
  ],
  admin: [
    { name: 'Teaching',       value: 28.6, color: '#2a7f8f' },
    { name: 'Research',       value: 28.6, color: '#5b9bd5' },
    { name: 'Administration', value: 42.9, color: '#1e3a5f' }
  ]
};

/*
 * rolesHistory — keyed by category then year.
 * Each task row has a notes field; for completed items we pasted the
 * real remark from the spreadsheet Zulikram shared. The 2026 ones are
 * blank because staff haven't filled them in yet.
 */
export const rolesHistory = {
  teaching: {
    2025: [
      {
        id: 'tch25_1',
        task: 'COMPXX Multicore',
        totalHour: '50 Hour',
        dueDate: '31 Dec 2025',
        status: 'Completed',
        notes: 'Covered by Dr. Lee during weeks 8-10'
      },
      {
        id: 'tch25_2',
        task: 'COMPXX Big Data',
        totalHour: '50 Hour',
        dueDate: '31 Dec 2025',
        status: 'Completed',
        notes: 'Coursework marks submitted 14 Dec'
      }
    ],
    2026: [
      {
        id: 'tch26_1',
        task: 'COMPXX Multicore',
        totalHour: '50 Hour',
        dueDate: '31 Dec 2026',
        status: 'Not started',
        notes: '' // syllabus review pending
      },
      {
        id: 'tch26_2',
        task: 'COMPXX Big Data',
        totalHour: '50 Hour',
        dueDate: '31 Dec 2026',
        status: 'In progress',
        notes: 'Lecture slides up to wk4 done'
      }
    ]
  },
  research: {
    2025: [
      {
        id: 'res25_1',
        task: 'Machine Learning Research',
        totalHour: '40 Hour',
        dueDate: '31 Dec 2025',
        status: 'Completed',
        notes: 'Paper published in IEEE Access vol.13'
      },
      {
        id: 'res25_2',
        task: 'Data Mining Project',
        totalHour: '30 Hour',
        dueDate: '31 Dec 2025',
        status: 'Completed',
        notes: 'Dataset handed to postgrad'
      }
    ],
    2026: [
      {
        id: 'res26_1',
        task: 'Machine Learning Research',
        totalHour: '40 Hour',
        dueDate: '31 Dec 2026',
        status: 'In progress',
        notes: 'Waiting on GPU cluster access'
      },
      {
        id: 'res26_2',
        task: 'Data Mining Project',
        totalHour: '30 Hour',
        dueDate: '31 Dec 2026',
        status: 'Not started',
        notes: ''
      }
    ]
  },
  administration: {
    2025: [
      {
        id: 'adm25_1',
        task: 'Department Committee',
        totalHour: '30 Hour',
        dueDate: '31 Dec 2025',
        status: 'Completed',
        notes: 'Minutes archived on SharePoint'
      },
      {
        id: 'adm25_2',
        task: 'Exam Board Secretary',
        totalHour: '20 Hour',
        dueDate: '31 Dec 2025',
        status: 'Completed',
        notes: 'Handed over to Dr. Chen for 2026'
      }
    ],
    2026: [
      {
        id: 'adm26_1',
        task: 'Department Committee',
        totalHour: '30 Hour',
        dueDate: '31 Dec 2026',
        status: 'In progress',
        notes: 'Next meeting Thu 17 Apr'
      },
      {
        id: 'adm26_2',
        task: 'Exam Board Secretary',
        totalHour: '20 Hour',
        dueDate: '31 Dec 2026',
        status: 'Not started',
        notes: '' // waiting for senate calendar
      }
    ]
  }
};

// expanded task tables on the admin workload page, keyed by staff id
// FIXME: we only have teaching tasks right now — need to wire up research/admin tabs once data exists
export const staffTasks = {
  'staff-001': {
    teaching: [
      { id: 'st01a', task: 'COMPXX Algorithms',    totalHour: '50 Hour', dueDate: '04 Apr 2030', status: 'In progress',  notes: 'Needs lab assistant' },
      { id: 'st01b', task: 'COMPXX Networks',       totalHour: '30 Hour', dueDate: '11 Apr 2030', status: 'Not started',  notes: '' }
    ]
  },
  'staff-002': {
    teaching: [
      { id: 'st02a', task: 'COMPXX AI Fundamentals', totalHour: '50 Hour', dueDate: '04 Apr 2030', status: 'Completed',   notes: 'Student feedback collected' },
      { id: 'st02b', task: 'COMPXX Databases',       totalHour: '40 Hour', dueDate: '11 Apr 2030', status: 'In progress', notes: 'Hafizh requested room change' }
    ]
  },
  'staff-003': {
    teaching: [
      { id: 'st03a', task: 'COMPXX Multicore',      totalHour: '50 Hour', dueDate: '04 Apr 2030', status: 'Not started', notes: '' },
      { id: 'st03b', task: 'COMPXX Big Data',        totalHour: '50 Hour', dueDate: '11 Apr 2030', status: 'In progress', notes: 'Joel co-teaching with Zulikram' }
    ]
  },
  'staff-004': {
    teaching: [
      { id: 'st04a', task: 'COMPXX Software Eng',   totalHour: '45 Hour', dueDate: '04 Apr 2030', status: 'Completed',   notes: 'Guest lecture arranged wk6' },
      { id: 'st04b', task: 'COMPXX Web Dev',         totalHour: '35 Hour', dueDate: '11 Apr 2030', status: 'Not started', notes: '' }
    ]
  }
};

// role detail view — when user clicks a row in roles history it shows timetable + notes
export const roleDetail = {
  title: 'Big Data Analytics (50 hr)',
  category: 'Teaching',
  year: 2026,
  roles: [
    { id: 'rl_mc',  name: 'Multicore ..', active: false },
    { id: 'rl_bd',  name: 'Big Data ..',  active: true }
  ],
  // timetable mirrors the UoL 5-day schedule grid
  timetable: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    slots: [
      { time: '09:00', mon: true,  tue: false, wed: true,  thu: false, fri: false },
      { time: '10:00', mon: true,  tue: true,  wed: true,  thu: true,  fri: false },
      { time: '11:00', mon: true,  tue: true,  wed: true,  thu: true,  fri: false },
      { time: '12:00', mon: false, tue: true,  wed: false, thu: true,  fri: false },
      { time: '13:00', mon: false, tue: false, wed: false, thu: false, fri: false },
      { time: '14:00', mon: false, tue: false, wed: false, thu: false, fri: false }
    ]
  },
  notes: []
};

// sidebar badge counts (pulled from HR system in prod)
export const adminRoleCounts = {
  teacher: 10,
  researcher: 15,
  administrator: 5
};

/*
 * Seeded notes for the to-do / notes page.
 * We gave each note a priority + category so the filter bar
 * has something to demonstrate. The `createdAt` dates are spread
 * across late March / early April so the list looks realistic.
 */
export const initialNotes = [
  {
    id: 'n1',
    text: 'Finalise COMPXX Big Data coursework marking',
    completed: true,
    priority: 'high',
    category: 'Teaching',
    createdAt: '2026-03-20'
  },
  {
    id: 'n2',
    text: 'Submit Machine Learning research paper draft to journal',
    completed: false,
    priority: 'high',
    category: 'Research',
    createdAt: '2026-03-25'
  },
  {
    id: 'n3',
    text: 'Prepare slides for department meeting on Thursday',
    completed: false,
    priority: 'medium',
    category: 'Administration',
    createdAt: '2026-03-28'
  },
  {
    id: 'n4',
    text: 'Review exam board agenda and confirm attendance',
    completed: false,
    priority: 'medium',
    category: 'Administration',
    createdAt: '2026-03-30'
  },
  {
    id: 'n5',
    text: 'Update COMPXX Multicore lecture slides for Week 8',
    completed: true,
    priority: 'low',
    category: 'Teaching',
    createdAt: '2026-03-15'
  },
  {
    id: 'n6',
    text: 'Meet with PhD student to discuss thesis progress',
    completed: false,
    priority: 'high',
    category: 'Research',
    createdAt: '2026-04-01'
  },
  {
    id: 'n7',
    text: 'Order new lab equipment for next semester',
    completed: false,
    priority: 'low',
    category: 'Administration',
    createdAt: '2026-04-02'
  },
  {
    id: 'n8',
    text: 'Grade student project submissions by Friday',
    completed: false,
    priority: 'high',
    category: 'Teaching',
    createdAt: '2026-04-03'
  }
];
