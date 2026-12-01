export interface ThemeFonts {
  primary: string;
  heading: string;
  display: string;
  accent: string;
  nav: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  icon: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url: string;
}

export interface CompanyData {
  name: string;
  logo: string;
  logoLight: string;
  logoLightWidth: number;
  logoLightHeight: number;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  socialLabel: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonIcon: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface HeroData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  subtitle: string;
  buttonText: string;
  buttonUrl: string;
  image: string;
  imageAlt: string;
}

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  features: FeatureItem[];
  image: string;
  imageAlt: string;
}

export interface MenuItem {
  id: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
}

export interface MenusData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: MenuItem[];
}

export interface WhyData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  features: FeatureItem[];
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
}

export interface GalleryData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: GalleryItem[];
  viewerLabel: string;
  openLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  rating: number;
  ratingLabel: string;
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
  items: TestimonialItem[];
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  info: {
    title: string;
    text: string;
  };
  image: string;
  imageAlt: string;
  form: {
    id: string;
    icon: string;
    title: string;
    text: string;
  };
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface ContactFormData {
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    date: FormField;
    time: FormField;
    guests: FormField;
  };
  timeOptions: string[];
  guestOptions: string[];
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface RestaurantTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    Restaurant: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Menus?: Variants<MenusData>;
        Why?: Variants<WhyData>;
        Gallery?: Variants<GalleryData>;
        Testimonials?: Variants<TestimonialsData>;
        Contact?: Variants<ContactData>;
        ContactForm?: Variants<ContactFormData>;
        Faq?: Variants<FaqData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
