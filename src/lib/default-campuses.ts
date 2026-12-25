export interface PublicCampusItem {
  code: string;
  nameBn: string;
  nameEn: string;
  coordinator: string;
  coordinatorBn?: boolean;
  assistant: string | null;
  assistantBnPrefix?: string;
  searchKeywords: string;
  cool?: boolean;
}

export const DEFAULT_CAMPUSES: PublicCampusItem[] = [
  {
    code: "DPI",
    nameBn: "ঢাকা সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Dhaka Polytechnic Institute",
    coordinator: "MD SIAM",
    assistant: "Saimun Shikdar",
    assistantBnPrefix: "সাইমুন শিকদার",
    searchKeywords:
      "dpi dhaka polytechnic institute ঢাকা সরকারি পলিটেকনিক ইনস্টিটিউট md siam সাইমুন শিকদার saimun shikdar",
  },
  {
    code: "DMPI",
    nameBn: "ঢাকা সরকারি মহিলা পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Dhaka Govt. Mohila Polytechnic Institute",
    coordinator: "সালেহা হাওলাদার স্নেহা",
    coordinatorBn: true,
    assistant: "Alfia Islam Araddho",
    searchKeywords:
      "dmpi dhaka govt mohila polytechnic institute ঢাকা সরকারি মহিলা পলিটেকনিক ইনস্টিটিউট সালেহা হাওলাদার স্নেহা saleha howlader sneha alfia islam araddho",
    cool: true,
  },
  {
    code: "MPI",
    nameBn: "ময়মনসিংহ সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Mymensingh Polytechnic Institute",
    coordinator: "মোঃ আশরাফুল ইসলাম",
    coordinatorBn: true,
    assistant: null,
    searchKeywords:
      "mpi mymensingh polytechnic institute ময়মনসিংহ সরকারি পলিটেকনিক ইনস্টিটিউট মোঃ আশরাফুল ইসলাম md ashraful islam",
  },
  {
    code: "RPI",
    nameBn: "রংপুর সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Rangpur Polytechnic Institute",
    coordinator: "মো: আলফারাবি",
    coordinatorBn: true,
    assistant: "Md Arafat Rahman",
    searchKeywords:
      "rpi rangpur polytechnic institute রংপুর সরকারি পলিটেকনিক ইনস্টিটিউট মো: আলফারাবি md alfarabi md arafat rahman",
    cool: true,
  },
  {
    code: "BPI",
    nameBn: "বগুড়া সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Bogra Polytechnic Institute",
    coordinator: "Md Mockaddes Ali",
    assistant: null,
    searchKeywords:
      "bpi bogra polytechnic institute বগুড়া সরকারি পলিটেকনিক ইনস্টিটিউট md mockaddes ali",
  },
  {
    code: "CNPI",
    nameBn: "চাঁপাইনবাবগঞ্জ সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Chapainawabganj Polytechnic Institute",
    coordinator: "MD. SAKIB AL HASAN",
    assistant: "MD. SHAHRIAR KABIR",
    searchKeywords:
      "cnpi chapainawabganj polytechnic institute চাঁপাইনবাবগঞ্জ সরকারি পলিটেকনিক ইনস্টিটিউট md sakib al hasan md shahriar kabir",
    cool: true,
  },
  {
    code: "FPI",
    nameBn: "ফরিদপুর পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Faridpur Polytechnic Institute",
    coordinator: "Rohit Poddar",
    assistant: null,
    searchKeywords:
      "fpi faridpur polytechnic institute ফরিদপুর পলিটেকনিক ইনস্টিটিউট rohit poddar",
  },
  {
    code: "FGPI",
    nameBn: "ফেনী সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Feni Govt. Polytechnic Institute",
    coordinator: "Fokrul Islam Manik",
    assistant: null,
    searchKeywords:
      "fgpi feni govt polytechnic institute ফেনী সরকারি পলিটেকনিক ইনস্টিটিউট fokrul islam manik",
    cool: true,
  },
  {
    code: "MGPI",
    nameBn: "মুন্সীগঞ্জ সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Munshiganj Polytechnic Institute",
    coordinator: "Md Nahid Nahiyan",
    assistant: null,
    searchKeywords:
      "mgpi munshiganj polytechnic institute মুন্সীগঞ্জ সরকারি পলিটেকনিক ইনস্টিটিউট md nahid nahiyan",
  },
  {
    code: "SIMT",
    nameBn: "সাইক ইনস্টিটিউট অব ম্যানেজমেন্ট অ্যান্ড টেকনোলজি (SIMT)",
    nameEn: "SIMT",
    coordinator: "Shafayat Jamil",
    assistant: null,
    searchKeywords:
      "simt saic institute of management and technology সাইক ইনস্টিটিউট অব ম্যানেজমেন্ট অ্যান্ড টেকনোলজি shafayat jamil",
    cool: true,
  },
  {
    code: "CPI",
    nameBn: "সিপিআই পলিটেকনিক ইনস্টিটিউট (CPI)",
    nameEn: "CPI Polytechnic Institute",
    coordinator: "Mishan Chakma",
    assistant: null,
    searchKeywords:
      "cpi cpi polytechnic institute সিপিআই পলিটেকনিক ইনস্টিটিউট mishan chakma",
  },
];
