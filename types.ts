export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  downloadUrl?: string; // telefona kurulum sayfası
  category: string;
  features: string[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  /** Kare logo yolu (public altında). Yoksa baş harfler gösterilir. */
  logo?: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  period: string;
  description?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date?: string;
}

export interface Reference {
  id: string;
  name: string;
  role: string;
  company: string;
  email?: string;
  phone?: string;
  location?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  role: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  medium?: string;
  cvUrl?: string;
  /** Formspree form adresi (https://formspree.io/f/...). Yoksa form e-posta uygulamasını açar. */
  formEndpoint?: string;
  location: string;
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  certificates: Certificate[];
  references: Reference[];
}

export interface MediumParca {
  parca: number;
  url: string;
}

export interface Ders {
  /** asama-N/lessons/ altındaki HTML dosya adı */
  dosya: string;
  ad: string;
  /** Etkileşimli ders yazıldı ve yayında mı */
  hazir: boolean;
}

export interface Modul {
  ad: string;
  dersler: Ders[];
}

export interface Asama {
  no: number;
  ad: string;
  moduller: Modul[];
  /** Tam derslerin kökü; dosya adı eklenir */
  dersKoku: string;
  /** Aşamanın kurs dizini (dersleri yazılmışsa) */
  dizin?: string;
}
