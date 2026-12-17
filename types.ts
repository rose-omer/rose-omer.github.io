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
  /** Görsel yerine gösterilen akış şeması (PipelineDiagram çeşidi) */
  diagram?: 'vms' | 'lastik';
  /** İş yeri ve kaynak durumu, ör. "İyex Teknoloji · kapalı kaynak" */
  org?: string;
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

/** Birim modüldür: her modül tek ders sayfası ve tek Medium yazısıdır. */
export interface Modul {
  no: number;
  ad: string;
  /** Modül dersinin sayfası (asama-N/modul-M.html) */
  sayfa: string;
  /** Modül dersi yazıldı ve yayında mı */
  hazir: boolean;
  /** Modülde işlenen konular, sırayla */
  bolumler: string[];
}

export interface Asama {
  no: number;
  ad: string;
  moduller: Modul[];
  /** Aşamanın sitedeki sayfası */
  dizin: string;
}
