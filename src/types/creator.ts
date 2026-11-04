export interface CreatorSocialLink {
  label: string;
  url: string;
  iconName: 'portfolio' | 'github' | 'linkedin' | 'imdb' | 'instagram' | 'email';
}

export interface CreatorProject {
  title: string;
  tagline: string;
  category: string;
  year?: string;
  highlight?: boolean;
}

export interface CreatorProfile {
  name: string;
  role: string;
  mainTitle: string;
  tagline: string;
  bio: string;
  location: string;
  professionalIdentity: string;
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  imdbUrl: string;
  instagramUrl: string;
  email: string;
  flagshipProjects: CreatorProject[];
  signatureText: string;
}
