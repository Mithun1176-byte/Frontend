import { Student } from './types';

export const studentsData: Student[] = [
  {
    id: '1',
    name: 'Elena Rodriguez',
    usn: 'CS2023001',
    department: 'Computer Science',
    cgpa: 3.92,
    status: 'Registered',
    sessions: 24,
    totalSessions: 24,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHQUX1S5_d2dLwKg_2vZ7P9ZK68co-xgNeIA1neEmX6U0mzzfDuWAvLmZE8veHbiZywNWzLdtJOEAcoB5abh7GzTjuBRlH17DVipudFxJMAQ6YSr_7HYRlhtQIuaMqRzP-qyE_DFEcbExZEf54hjRoza5YimaEii38xrpSuOKWgR654nvm4xfCfQD0RPADxntD3_51npyXX8qHaKdrWTgtGrEC6yIobZZAxVhLl-iR7OnpAiKvIdV2b94iQ6w61ErujQdQd7TwpvyI'
  },
  {
    id: '2',
    name: 'Marcus Chen',
    usn: 'EE2023045',
    department: 'Electrical Eng.',
    cgpa: 3.75,
    status: 'Waitlisted',
    sessions: 20,
    totalSessions: 24,
    avatar: ''
  },
  {
    id: '3',
    name: 'Aisha Patel',
    usn: 'DS2023112',
    department: 'Data Science',
    cgpa: 3.98,
    status: 'Registered',
    sessions: 24,
    totalSessions: 24,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBM5pJh_N_jMx_hYLW9of6YpD4va6zanXhzyLOrwgqaz5zPAtLDmGlP5uVCm2xA3Wxtsqr85ZAukeCsTxrmJAwa4GsWwGSxeAiKyaQdApcxTNe2eYsED9JgjS7X8aRERCaFzv2__nO3fBNwrx7f45xgZbDV-K6k-BY-QCnLf5MH3YJfTd-ELPYpsoLKk6DvRqea6DJmhVAIlO9jcOayXnXYI1o01INK01abwxX-3yuzVXyeqAkqeg5LmIbf3u6yZeZz4At1wK-QZ44q'
  },
  {
    id: '4',
    name: 'Julian Smith',
    usn: 'ME2023089',
    department: 'Mechanical Eng.',
    cgpa: 2.85,
    status: 'Dropped',
    sessions: 5,
    totalSessions: 24,
    avatar: ''
  },
  {
    id: '5',
    name: 'Sarah Jenkins',
    usn: 'CS2023055',
    department: 'Computer Science',
    cgpa: 3.40,
    status: 'Registered',
    sessions: 22,
    totalSessions: 24,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD13g0dv2CAAj4Q93ZZIv8b5RZ-3-GT31jmg4oLryqTejWs4YNHZNYexYTvM85D5qrGWBUNnSj4EUAr8DzlrZtD2aRtwAZDxEaagxmx-kDIZXDb-CTHwHzdM71XV09pu-7ITUp_4s6c2fEsOOJr8pRaB9D4n-semV_Kr-7soAkJvFhVdWyPF9VLY_pe_p-4u27PG7wR1W8mni9-DQlsdPdQpAg97m7wlEV8M6RCcmjXpjosFQypHUxDnBlm32COCh05_LqW8HV-unxM'
  }
];

export const attendanceData = [
  {
    id: '1',
    name: 'Elias Vance',
    usn: '1RV20CS045',
    sessionsAttended: 18,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRLT60JEkEKtIZrdqjS-UAq7Kgo105M_SxhNwef-PmNVaWaTFenuS3dtQDLpSY1j3E3BUBVFTJPY3iQIbuaPTs4JMpA2g3dWLbWPN2Q93yMKdwWsPdNwGbXGFkjiQHBizgxQoe1w910liwbepnhMXLTLVeel2bi0pJGvZ7fZHJlWHLynEGOhZr7ZLtsRB56Go_539vZrNM6AdsTNRRHfPTEgmu9RVJhoUnknpH7nMLWwU3Dh8aP-MICdnX4zo6rPb_woFiIlGNq4jl'
  },
  {
    id: '2',
    name: 'Alyx Vance',
    usn: '1RV20CS046',
    sessionsAttended: 22,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBrah1yNaatsEOk8GlG4xj3a7yOttvMWS-fO3HPjuoMcd42hdKHj4JTdKlStN8WxAI9f1uVfDnRl3oEFVZhNAcFJbTpa54zoItqERcLdIALGHJ-qJp5FIAsq026zx2v2eBhEBPxx-kKQFr6yeg6YS4Iw-YoVzIH1BMlQa1OoiJCg_IPAPjEjtW0ancD8v3Si6PBjmXMKPef-HpFsCy1RrJz0QsldXWruTIlD1Vqm0NDwHdB1rreIc6ZPCckIfLyY9-rYU2hvHiLIZ1'
  },
  {
    id: '3',
    name: 'Gordon Freeman',
    usn: '1RV20CS047',
    sessionsAttended: 4,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBS4QW2GpgRDmCZIE7nK6tu3yN3q-LSZKqA7jeEzd3A0ay627XD9YEn5-BXvvqiKnIgirdagqsEnb4Rmkw_RPY4oGMQlmmgfWTOLZ5N7F_H5hfV-BjDwni_ZURFrWYmrEvzsbrEAW6gdNMtQCpsQH0NF1ndC8lR0saGXr_iAQVuZBJ_6nrkLOSh_ZE6lbTidHvkRjeAZQid-zj4znnf4K4Gqw4uffJozf3i6lAF-Ltmog9KO8aazMNyRpTZC1-D8lH9nBQLi-2AOFLq'
  }
];

export const allocationData = [
  { name: 'Elena Rostova', id: 'STU-2023-0142', cgpa: 9.82, pref: 'Pref 1', status: 'success' },
  { name: 'Marcus Chen', id: 'STU-2023-0891', cgpa: 9.45, pref: 'Pref 1', status: 'success' },
  { name: 'Sarah Jenkins', id: 'STU-2023-1102', cgpa: 8.90, pref: 'Pref 2', status: 'warning' },
  { name: 'David Osei', id: 'STU-2023-0455', cgpa: 8.75, pref: 'Pref 2', status: 'warning' },
  { name: 'Aisha Patel', id: 'STU-2023-2210', cgpa: 7.95, pref: 'Pref 3', status: 'primary' },
]
