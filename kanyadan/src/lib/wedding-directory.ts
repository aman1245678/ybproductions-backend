export type DirectoryCategoryId =
  | "WEDDING_VENUES"
  | "PHOTOGRAPHERS"
  | "MAKEUP_ARTISTS"
  | "DECORATORS"
  | "CATERERS"
  | "MEHENDI_ARTISTS"
  | "ENTERTAINMENT"
  | "INVITATIONS";

export interface DirectoryCategory {
  id: DirectoryCategoryId;
  label: string;
  shortLabel: string;
  inquiryType: string;
}

export interface DirectoryEntry {
  id: string;
  name: string;
  category: DirectoryCategoryId;
  location: string;
  subType?: string;
}

export const DIRECTORY_CATEGORIES: DirectoryCategory[] = [
  {
    id: "WEDDING_VENUES",
    label: "Wedding Venues & Resorts",
    shortLabel: "Wedding Venues",
    inquiryType: "HALL_BANQUET",
  },
  {
    id: "PHOTOGRAPHERS",
    label: "Wedding Photographers",
    shortLabel: "Photographers",
    inquiryType: "FULL_WEDDING_MANAGEMENT",
  },
  {
    id: "MAKEUP_ARTISTS",
    label: "Bridal Makeup Artists",
    shortLabel: "Makeup Artists",
    inquiryType: "FULL_WEDDING_MANAGEMENT",
  },
  {
    id: "DECORATORS",
    label: "Wedding Decorators",
    shortLabel: "Decorators",
    inquiryType: "PANDAL_BOOKING",
  },
  {
    id: "CATERERS",
    label: "Wedding Caterers",
    shortLabel: "Caterers",
    inquiryType: "CATERING_SERVICES",
  },
  {
    id: "MEHENDI_ARTISTS",
    label: "Mehendi Artists",
    shortLabel: "Mehendi Artists",
    inquiryType: "FULL_WEDDING_MANAGEMENT",
  },
  {
    id: "ENTERTAINMENT",
    label: "DJ, Music & Entertainment",
    shortLabel: "DJ & Music",
    inquiryType: "FULL_WEDDING_MANAGEMENT",
  },
  {
    id: "INVITATIONS",
    label: "Invitations & Wedding Favors",
    shortLabel: "Invitations",
    inquiryType: "FULL_WEDDING_MANAGEMENT",
  },
];

export const WEDDING_DIRECTORY_LIST: DirectoryEntry[] = [
  // 1. Wedding Venues & Resorts (Delhi NCR)
  { id: "v-1", name: "ITC Grand Bharat", category: "WEDDING_VENUES", location: "Manesar, Gurgaon", subType: "Wedding Resort" },
  { id: "v-2", name: "Heritage Village Resort & Spa", category: "WEDDING_VENUES", location: "Manesar, Gurgaon", subType: "Wedding Resort" },
  { id: "v-3", name: "Taj Damdama Lake Resort & Spa", category: "WEDDING_VENUES", location: "Sohna-Damdama, Gurgaon", subType: "Wedding Resort" },
  { id: "v-4", name: "Karma Lakelands", category: "WEDDING_VENUES", location: "Sector 80, Gurgaon", subType: "Wedding Resort" },
  { id: "v-5", name: "Botanix Nature Resort", category: "WEDDING_VENUES", location: "Sohna Road, Gurgaon", subType: "Wedding Resort" },
  { id: "v-6", name: "Amaara Farms", category: "WEDDING_VENUES", location: "Chattarpur, South Delhi", subType: "Resort & Lawn" },
  { id: "v-7", name: "Mallu Farms", category: "WEDDING_VENUES", location: "Chattarpur, South Delhi", subType: "Resort & Lawn" },
  { id: "v-8", name: "Divine Farms", category: "WEDDING_VENUES", location: "Chattarpur, South Delhi", subType: "Resort & Lawn" },
  { id: "v-9", name: "Aarone Farms", category: "WEDDING_VENUES", location: "Chattarpur, South Delhi", subType: "Resort & Lawn" },
  { id: "v-10", name: "Zorba Entertainment", category: "WEDDING_VENUES", location: "MG Road, South Delhi", subType: "Wedding Venue" },
  { id: "v-11", name: "Yadu Greens", category: "WEDDING_VENUES", location: "GT Karnal Road, North Delhi", subType: "Wedding Resort" },
  { id: "v-12", name: "Tivoli Garden Resort Hotel", category: "WEDDING_VENUES", location: "Chattarpur / GT Karnal Road, Delhi", subType: "Wedding Resort" },
  { id: "v-13", name: "Blue Sapphire Motel & Resort", category: "WEDDING_VENUES", location: "Alipur, GT Karnal Road, Delhi", subType: "Wedding Resort" },
  { id: "v-14", name: "MH One Resort", category: "WEDDING_VENUES", location: "GT Karnal Road, Delhi", subType: "Wedding Resort" },
  { id: "v-15", name: "The Kundan Farms & Resorts", category: "WEDDING_VENUES", location: "GT Karnal Road, Delhi", subType: "Wedding Resort" },
  { id: "v-16", name: "Calista Resort", category: "WEDDING_VENUES", location: "Kapashera, NH-8, Delhi", subType: "Wedding Resort" },
  { id: "v-17", name: "Tivoli Bijwasan", category: "WEDDING_VENUES", location: "Kapashera, Delhi", subType: "Wedding Resort" },
  { id: "v-18", name: "Vilasa by FNP Venues", category: "WEDDING_VENUES", location: "Kapashera Estate, Delhi", subType: "Wedding Venue" },
  { id: "v-19", name: "Raga by FNP Venues", category: "WEDDING_VENUES", location: "Kapashera Estate, Delhi", subType: "Wedding Venue" },
  { id: "v-20", name: "Amarai Farms", category: "WEDDING_VENUES", location: "Kapashera, Delhi", subType: "Resort & Lawn" },
  { id: "v-21", name: "The Oberoi Gurgaon", category: "WEDDING_VENUES", location: "Udyog Vihar, Gurgaon", subType: "Luxury Hotel" },
  { id: "v-22", name: "Trident Gurgaon", category: "WEDDING_VENUES", location: "Udyog Vihar, Gurgaon", subType: "Luxury Hotel" },

  // 2. Wedding Photographers
  { id: "p-1", name: "Cupcake Productions", category: "PHOTOGRAPHERS", location: "Delhi NCR", subType: "Photography & Films" },
  { id: "p-2", name: "Shutterink", category: "PHOTOGRAPHERS", location: "Delhi NCR", subType: "Candid Photography" },
  { id: "p-3", name: "The Ombre (Ombre by H.J.)", category: "PHOTOGRAPHERS", location: "Delhi NCR", subType: "Photography & Films" },
  { id: "p-4", name: "Naman Verma Photography", category: "PHOTOGRAPHERS", location: "Delhi NCR", subType: "Candid Photography" },
  { id: "p-5", name: "Ramit Batra Photography", category: "PHOTOGRAPHERS", location: "Delhi NCR", subType: "Photography & Films" },
  { id: "p-6", name: "Hitched & Clicked", category: "PHOTOGRAPHERS", location: "Noida / Delhi NCR", subType: "Candid Photography" },
  { id: "p-7", name: "Folio Haus", category: "PHOTOGRAPHERS", location: "Delhi NCR", subType: "Wedding Films" },
  { id: "p-8", name: "Shutterdown by Lakhvir Singh", category: "PHOTOGRAPHERS", location: "Delhi NCR", subType: "Photography & Films" },
  { id: "p-9", name: "The Blemished Tales", category: "PHOTOGRAPHERS", location: "Delhi NCR", subType: "Candid Photography" },
  { id: "p-10", name: "Dipak Studios", category: "PHOTOGRAPHERS", location: "Delhi / Gurgaon / Faridabad", subType: "Photography & Films" },

  // 3. Bridal Makeup Artists
  { id: "m-1", name: "Parul Garg Makeup", category: "MAKEUP_ARTISTS", location: "Gurgaon & Delhi", subType: "Bridal Makeup" },
  { id: "m-2", name: "Face Stories by Leena Bhushan", category: "MAKEUP_ARTISTS", location: "Defence Colony / Noida", subType: "Bridal Makeup" },
  { id: "m-3", name: "Meenakshi Dutt Makeovers", category: "MAKEUP_ARTISTS", location: "South & West Delhi", subType: "Bridal Makeup" },
  { id: "m-4", name: "Chandni Singh Studio", category: "MAKEUP_ARTISTS", location: "South Delhi", subType: "Bridal Makeup" },
  { id: "m-5", name: "Shalini Singh Makeup", category: "MAKEUP_ARTISTS", location: "Jangpura, Delhi", subType: "Bridal Makeup" },
  { id: "m-6", name: "Anu Kaushik Makeup", category: "MAKEUP_ARTISTS", location: "Chattarpur, Delhi", subType: "Bridal Makeup" },

  // 4. Wedding Decorators
  { id: "d-1", name: "Bougainvilla Design Pvt. Ltd.", category: "DECORATORS", location: "Delhi NCR", subType: "Wedding Decor" },
  { id: "d-2", name: "Pandhi Decorators", category: "DECORATORS", location: "Delhi NCR", subType: "Wedding Decor" },
  { id: "d-3", name: "Design Aqua Studio", category: "DECORATORS", location: "Delhi NCR", subType: "Wedding Decor" },
  { id: "d-4", name: "FNP Weddings Decor", category: "DECORATORS", location: "Delhi NCR", subType: "Wedding Decor" },
  { id: "d-5", name: "Bling Mushrooms", category: "DECORATORS", location: "Delhi NCR", subType: "Event Styling" },
  { id: "d-6", name: "Altair Decor", category: "DECORATORS", location: "Delhi NCR", subType: "Event Styling" },

  // 5. Wedding Caterers
  { id: "c-1", name: "The Embassy Catering", category: "CATERERS", location: "Delhi NCR", subType: "Wedding Catering" },
  { id: "c-2", name: "Seasons Catering", category: "CATERERS", location: "Delhi NCR", subType: "Wedding Catering" },
  { id: "c-3", name: "Palette Catering", category: "CATERERS", location: "Delhi NCR", subType: "Wedding Catering" },
  { id: "c-4", name: "Kitchen Art by Ritu Dalmia", category: "CATERERS", location: "Delhi NCR", subType: "Wedding Catering" },
  { id: "c-5", name: "Fio Catering", category: "CATERERS", location: "Delhi NCR", subType: "Wedding Catering" },

  // 6. Mehendi Artists
  { id: "mh-1", name: "Veena Nagda Mehendi", category: "MEHENDI_ARTISTS", location: "Delhi NCR / Destination", subType: "Bridal Mehendi" },
  { id: "mh-2", name: "Munna Mehndi Artist", category: "MEHENDI_ARTISTS", location: "Delhi NCR", subType: "Bridal Mehendi" },
  { id: "mh-3", name: "Raju Mehndi Wala", category: "MEHENDI_ARTISTS", location: "South Delhi / NCR", subType: "Bridal Mehendi" },
  { id: "mh-4", name: "KP Mehendi Arts (Kundan Kumar)", category: "MEHENDI_ARTISTS", location: "Delhi NCR", subType: "Bridal Mehendi" },
  { id: "mh-5", name: "Janki Mehendi Artist", category: "MEHENDI_ARTISTS", location: "Delhi NCR", subType: "Bridal Mehendi" },

  // 7. DJ, Music & Entertainment
  { id: "e-1", name: "DJ Sumit Sethi", category: "ENTERTAINMENT", location: "Delhi NCR", subType: "Wedding DJ" },
  { id: "e-2", name: "DJ Barkha Kaul", category: "ENTERTAINMENT", location: "Delhi NCR", subType: "Wedding DJ" },
  { id: "e-3", name: "DJ Gaurav Malvai", category: "ENTERTAINMENT", location: "Delhi NCR", subType: "Wedding DJ" },
  { id: "e-4", name: "Sufi & Live Band Ensembles", category: "ENTERTAINMENT", location: "Delhi NCR", subType: "Live Music" },
  { id: "e-5", name: "Sangeet Choreographers & Baraat", category: "ENTERTAINMENT", location: "Delhi NCR", subType: "Entertainment" },

  // 8. Invitations & Wedding Favors
  { id: "i-1", name: "Puneet Gupta Invitations", category: "INVITATIONS", location: "Delhi NCR", subType: "Wedding Invitations" },
  { id: "i-2", name: "Turmeric Ink", category: "INVITATIONS", location: "Delhi NCR", subType: "Wedding Invitations" },
  { id: "i-3", name: "Ravish Kapoor Innovative Invitations", category: "INVITATIONS", location: "Delhi NCR", subType: "Wedding Invitations" },
  { id: "i-4", name: "Trousseau Packing & Wedding Favors", category: "INVITATIONS", location: "Delhi NCR", subType: "Favors & Packaging" },
];
