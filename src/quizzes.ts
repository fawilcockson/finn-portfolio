export interface Quiz {
  week: number;
  title: string;
  formUrl: string; // the link people use to take the quiz
  csvUrl?: string;  // the published Leaderboard tab for that form's sheet
  date?: string;  // optional, for display purposes only
}

export const quizzes: Quiz[] = [
  {
    week: 1,
    title: "Week 1",
    formUrl: "https://forms.gle/1KCBo4W1q4efpRpN6",
    date: "19/11/2026",
  },
  {
    week: 2,
    title: "Week 2",
    formUrl: "https://forms.gle/XNrzQbJJq4xpVVbdA",
    date: "26/11/2026",
  },
  {
    week: 3,
    title: "Week 3",
    formUrl: "https://forms.gle/jzMxWvwjjbzY63Ni9",
    date: "03/12/2026",
  },
  {
    week: 4,
    title: "Week 4",
    formUrl: "https://forms.gle/7hBkVnjP7PeAFL579",
    date: "10/12/2026",
  },
  {
    week: 5,
    title: "Week 5",
    formUrl: "https://forms.gle/tmKX7LVYijdtMXSc9",
    date: "17/12/2026",
  },
  {
    week: 6,
    title: "Week 6",
    formUrl: "https://forms.gle/QThmEdSpHUEmCsfC8",
    date: "24/12/2026",
  }
];