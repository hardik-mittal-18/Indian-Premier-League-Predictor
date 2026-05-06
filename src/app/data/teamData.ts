export interface Team {
  short: string;
  name: string;
  color: string;
  secondaryColor: string;
  textColor: string;
  city: string;
  captain: string;
  homeGround: string;
  emoji: string;
}

export const TEAMS: Record<string, Team> = {
  SRH: {
    short: "SRH",
    name: "Sunrisers Hyderabad",
    color: "#FF6B00",
    secondaryColor: "#1C1C1C",
    textColor: "#FFFFFF",
    city: "Hyderabad",
    captain: "Pat Cummins",
    homeGround: "Rajiv Gandhi International Cricket Stadium",
    emoji: "🌅",
  },
  RCB: {
    short: "RCB",
    name: "Royal Challengers Bengaluru",
    color: "#EC1C24",
    secondaryColor: "#000000",
    textColor: "#FFFFFF",
    city: "Bengaluru",
    captain: "Faf du Plessis",
    homeGround: "M. Chinnaswamy Stadium",
    emoji: "👑",
  },
  KKR: {
    short: "KKR",
    name: "Kolkata Knight Riders",
    color: "#3A225D",
    secondaryColor: "#B3A123",
    textColor: "#FFFFFF",
    city: "Kolkata",
    captain: "Shreyas Iyer",
    homeGround: "Eden Gardens",
    emoji: "⚔️",
  },
  MI: {
    short: "MI",
    name: "Mumbai Indians",
    color: "#004BA0",
    secondaryColor: "#D1AB3E",
    textColor: "#FFFFFF",
    city: "Mumbai",
    captain: "Rohit Sharma",
    homeGround: "Wankhede Stadium",
    emoji: "🔵",
  },
  CSK: {
    short: "CSK",
    name: "Chennai Super Kings",
    color: "#F7A721",
    secondaryColor: "#003A70",
    textColor: "#000000",
    city: "Chennai",
    captain: "MS Dhoni",
    homeGround: "MA Chidambaram Stadium",
    emoji: "🦁",
  },
  RR: {
    short: "RR",
    name: "Rajasthan Royals",
    color: "#E84B8A",
    secondaryColor: "#1B3FAD",
    textColor: "#FFFFFF",
    city: "Jaipur",
    captain: "Sanju Samson",
    homeGround: "Sawai Mansingh Stadium",
    emoji: "💎",
  },
  GT: {
    short: "GT",
    name: "Gujarat Titans",
    color: "#1B4FD8",
    secondaryColor: "#000000",
    textColor: "#FFFFFF",
    city: "Ahmedabad",
    captain: "Shubman Gill",
    homeGround: "Narendra Modi Stadium",
    emoji: "⚡",
  },
  PBKS: {
    short: "PBKS",
    name: "Punjab Kings",
    color: "#D71920",
    secondaryColor: "#8B1B1B",
    textColor: "#FFFFFF",
    city: "Mohali",
    captain: "Shikhar Dhawan",
    homeGround: "PCA IS Bindra Stadium",
    emoji: "👸",
  },
  LSG: {
    short: "LSG",
    name: "Lucknow Super Giants",
    color: "#00A0E3",
    secondaryColor: "#0B0B3B",
    textColor: "#FFFFFF",
    city: "Lucknow",
    captain: "KL Rahul",
    homeGround: "BRSABV Ekana Cricket Stadium",
    emoji: "🦅",
  },
  DC: {
    short: "DC",
    name: "Delhi Capitals",
    color: "#0078BC",
    secondaryColor: "#EF1B23",
    textColor: "#FFFFFF",
    city: "Delhi",
    captain: "David Warner",
    homeGround: "Arun Jaitley Stadium",
    emoji: "🏛️",
  },
};

export const TEAM_LIST = Object.values(TEAMS);
