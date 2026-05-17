import { MatchData } from './types';

export const MOCK_MATCHES: Record<string, MatchData> = {
  live: {
    id: '1',
    status: 'Live',
    venue: 'M. Chinnaswamy Stadium, Bengaluru',
    toss: 'Royal Challengers Bengaluru won the toss and elected to bat first',
    team1: {
      name: 'Royal Challengers Bengaluru',
      shortName: 'RCB',
      score: '120/3',
      overs: '15.2',
      playingXI: [],
      bench: []
    },
    team2: {
      name: 'Sunrisers Hyderabad',
      shortName: 'SRH',
      playingXI: [],
      bench: []
    },
    battingStats: [
      {
        player: { id: 'v-kohli', name: 'Virat Kohli' },
        runs: 54,
        balls: 42,
        fours: 5,
        sixes: 1,
        strikeRate: 128.57,
        isOut: true,
        dismissal: 'c Cummins b Natarajan'
      },
      {
        player: { id: 'f-du-plessis', name: 'Faf du Plessis', isCaptain: true },
        runs: 32,
        balls: 24,
        fours: 4,
        sixes: 0,
        strikeRate: 133.33,
        isOut: true,
        dismissal: 'b Bhuvneshwar'
      },
      {
        player: { id: 'r-patidar', name: 'Rajat Patidar' },
        runs: 12,
        balls: 10,
        fours: 1,
        sixes: 0,
        strikeRate: 120.00,
        isOut: true,
        dismissal: 'c Klaasen b Markande'
      },
      {
        player: { id: 'g-maxwell', name: 'Glenn Maxwell' },
        runs: 18,
        balls: 12,
        fours: 2,
        sixes: 1,
        strikeRate: 150.00,
        isOut: false,
        isCurrent: true
      },
      {
        player: { id: 'c-green', name: 'Cameron Green' },
        runs: 4,
        balls: 4,
        fours: 0,
        sixes: 0,
        strikeRate: 100.00,
        isOut: false,
        isCurrent: true
      }
    ],
    bowlingStats: [
      {
        player: { id: 'b-kumar', name: 'Bhuvneshwar Kumar' },
        overs: 3,
        runs: 22,
        wickets: 1,
        economy: 7.33
      },
      {
        player: { id: 'p-cummins', name: 'Pat Cummins', isCaptain: true },
        overs: 3,
        runs: 28,
        wickets: 0,
        economy: 9.33
      },
      {
        player: { id: 't-natarajan', name: 'T Natarajan' },
        overs: 3.2,
        runs: 25,
        wickets: 1,
        economy: 7.50
      },
      {
        player: { id: 'm-markande', name: 'Mayank Markande' },
        overs: 3,
        runs: 30,
        wickets: 1,
        economy: 10.00
      }
    ],
    yetToBat: [
      { id: 'd-karthik', name: 'Dinesh Karthik', isWicketKeeper: true },
      { id: 'm-siraj', name: 'Mohammed Siraj' },
      { id: 'y-dayal', name: 'Yash Dayal' },
      { id: 'k-sharma', name: 'Karn Sharma' }
    ],
    commentary: [
      { over: '15.2', text: 'Natarajan to Green, 1 run, tucked away to deep mid-wicket.' },
      { over: '15.1', text: 'Natarajan to Maxwell, 1 run, slower ball, Maxwell pushes it to long-on.' },
      { over: '14.6', text: 'Markande to Green, no run, defended back to the bowler.' },
      { over: '14.5', text: 'Markande to Maxwell, FOUR, reverse sweep and it races away to the boundary!', isBoundary: true },
      { over: '14.4', text: 'Markande to Patidar, OUT, caught at long-off! Big wicket.', isWicket: true }
    ]
  },
  notStarted: {
    id: '2',
    status: 'Not Started',
    venue: 'M. Chinnaswamy Stadium, Bengaluru',
    toss: 'Toss at 7:00 PM IST',
    team1: {
      name: 'Royal Challengers Bengaluru',
      shortName: 'RCB',
      playingXI: [
        { id: 'v-kohli', name: 'Virat Kohli' },
        { id: 'f-du-plessis', name: 'Faf du Plessis', isCaptain: true },
        { id: 'r-patidar', name: 'Rajat Patidar' },
        { id: 'g-maxwell', name: 'Glenn Maxwell' },
        { id: 'c-green', name: 'Cameron Green' },
        { id: 'd-karthik', name: 'Dinesh Karthik', isWicketKeeper: true },
        { id: 'm-lomror', name: 'Mahipal Lomror' },
        { id: 'k-sharma', name: 'Karn Sharma' },
        { id: 'm-siraj', name: 'Mohammed Siraj' },
        { id: 'y-dayal', name: 'Yash Dayal' },
        { id: 'v-vyshak', name: 'Vijaykumar Vyshak' }
      ],
      bench: [
        { id: 'a-joseph', name: 'Alzarri Joseph' },
        { id: 't-curran', name: 'Tom Curran' }
      ]
    },
    team2: {
      name: 'Sunrisers Hyderabad',
      shortName: 'SRH',
      playingXI: [
        { id: 't-head', name: 'Travis Head' },
        { id: 'a-sharma', name: 'Abhishek Sharma' },
        { id: 'a-markram', name: 'Aiden Markram' },
        { id: 'h-klaasen', name: 'Heinrich Klaasen', isWicketKeeper: true },
        { id: 'n-reddy', name: 'Nitish Reddy' },
        { id: 'a-samad', name: 'Abdul Samad' },
        { id: 's-ahmed', name: 'Shahbaz Ahmed' },
        { id: 'p-cummins', name: 'Pat Cummins', isCaptain: true },
        { id: 'b-kumar', name: 'Bhuvneshwar Kumar' },
        { id: 'm-markande', name: 'Mayank Markande' },
        { id: 't-natarajan', name: 'T Natarajan' }
      ],
      bench: [
        { id: 'u-malik', name: 'Umran Malik' },
        { id: 'g-phillips', name: 'Glenn Phillips' }
      ]
    },
    battingStats: [],
    bowlingStats: [],
    yetToBat: [],
    commentary: []
  }
};
