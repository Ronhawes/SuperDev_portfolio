export const projects = [
  {
    title: "PadelHuz",
    href: "https://padelhuz-1.onrender.com/",
    description:
      "Designed and developed a padel tournament platform with event schedules, player registration, live matches, results and rankings.",
    images: [
      "/work/padelhuz-1.webp",
      "/work/padelhuz-2.webp",
      "/work/padelhuz-3.webp",
    ],
  },
  {
    title: "PadelBooking",
    href: "https://padeleastafricaa.onrender.com/",
    description:
      "Designed and developed an interactive platform with dynamic back-end and front-end for seamless booking and registration. Still under development.",
    images: [
      "/work/padel-booking-1.webp",
      "/work/padel-booking-2.webp",
      "/work/padel-booking-3.webp",
      "/work/padel-booking-4.webp",
    ],
  },
  {
    title: "AthleteCoach Profile",
    href: "https://leachcoach09.vercel.app/",
    description:
      "Designed and developed an interactive platform for a coach and player, with seamless booking and registration.",
    images: ["/work/athlete-coach.webp"],
  },
  {
    title: "FeedbackCardAnalyser",
    href: "https://feedbackcardanalyserke.netlify.app/",
    description:
      "Developed an interactive platform with dynamic back-end and front-end functionality for interactive subscriptions and card generation.",
    images: ["/work/feedback-analyser.webp"],
  },
  {
    title: "Myportfolio",
    href: "https://themaganga.onrender.com/",
    description:
      "Designed and developed an interactive platform for my portfolio and projects tracking.",
    images: ["/work/portfolio.webp"],
  },
];

const shot = (project, image = 0) => ({
  src: projects[project].images[image],
  label: projects[project].title,
  href: projects[project].href,
});

// One flat list of screens for the home page scenes, ordered so neighbouring
// cards never come from the same project.
export const screens = [
  shot(1, 0),
  shot(0, 0),
  shot(4),
  shot(1, 2),
  shot(2),
  shot(0, 1),
  shot(1, 3),
  shot(3),
  shot(0, 2),
  shot(1, 1),
];
