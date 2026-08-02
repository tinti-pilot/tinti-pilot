export type ServiceItem = {
  title: string;
  description: string;
};

export type CompanyData = {
  name: string;
  slogan: string;
  about: string;
  services: ServiceItem[];
  email: string;
  phone: string;
  address: string;
  facebook: string;
  instagram: string;
};

export type SiteImages = {
  logo: string | null;
  hero: string | null;
  gallery: string[];
};

export type SiteData = {
  id: string;
  designId: string;
  company: CompanyData;
  images: SiteImages;
  createdAt: string;
};

export const EMPTY_COMPANY: CompanyData = {
  name: "",
  slogan: "",
  about: "",
  services: [
    { title: "", description: "" },
    { title: "", description: "" },
    { title: "", description: "" },
  ],
  email: "",
  phone: "",
  address: "",
  facebook: "",
  instagram: "",
};
