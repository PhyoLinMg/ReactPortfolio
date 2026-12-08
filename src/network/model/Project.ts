export interface Project {
    id:string;
    title: string;
    description: string;
    techused: string;
    liveurl: string;
    githuburl: string;
    year: string | null;
    image: { url: string } | null;
  }