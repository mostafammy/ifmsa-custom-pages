import type { TeamGroup } from './about';

export interface AlumniTerm {
  id: string;
  label: string;
  heading: string;
  totalMembers: number;
  groups: TeamGroup[];
}

export const ALUMNI_TERMS: AlumniTerm[] = [
  {
    id: "2024-2025",
    label: "2024–2025",
    heading: "IFMSA-Egypt Team of Officials 2024-2025",
    totalMembers: 15,
    groups: [
      {
        title: "Executive Board",
        members: [
          { name: "Mahmoud Ismail", role: "President 24-25", email: "president@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/President-.png" },
          { name: "Mostafa Bargout", role: "Secretary General & Treasurer", email: "sec.gen@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-2.png" },
          { name: "Mohamed Tafweeq", role: "Vice President", email: "vp@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Tawfik.png" },
        ],
      },
      {
        title: "National Exchange Officers",
        members: [
          { name: "Mohamed Osama", role: "NEO-Out", email: "neo-out@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-3.png" },
          { name: "Abdullah Abdelgawad", role: "NEO-In", email: "neo-in@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-4.png" },
          { name: "Youssef Godaa", role: "NORE", email: "nore@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-5.png" },
        ],
      },
      {
        title: "Standing Committee Officers",
        members: [
          { name: "Kamal Qalamawy", role: "NPO", email: "npo@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-6.png" },
          { name: "Mohamed Ouri", role: "NORA", email: "nora@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-9.png" },
          { name: "Basmala Ameer", role: "NOME Interim", email: "nome@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-8.png" },
          { name: "Aliaa AboElgood", role: "NORP", email: "norp@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-7.png" },
        ],
      },
      {
        title: "Support Division Directors",
        members: [
          { name: "Rahma Mahmoud", role: "CBSDD", email: "cbsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-14.png" },
          { name: "Sara Galal", role: "PSDD", email: "psdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-13.png" },
          { name: "Naglaa Ahmed", role: "PNSDD", email: "pnsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-12.png" },
          { name: "Kareem Shawky", role: "FSDD", email: "fsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-10.png" },
          { name: "Yahya Mohamed", role: "RSDD", email: "rsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Untitled-design-11.png" },
        ],
      },
    ],
  },
  {
    id: "2023-2024",
    label: "2023–2024",
    heading: "IFMSA-Egypt Team of Officials 2023-2024",
    totalMembers: 15,
    groups: [
      {
        title: "Executive Board",
        members: [
          { name: "Omnia Ibrahim", role: "President Interim", email: "president@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Omnia-IMG_1477-scaled.jpg" },
          { name: "Merehan Fouda", role: "Secretary General & Treasurer Interim", email: "sec.gen@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Merehan-IMG_1569-scaled.jpg" },
          { name: "Arwa Elbaghdady", role: "Vice President Interim", email: "vp@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Arwa-IMG_1486-scaled.jpg" },
        ],
      },
      {
        title: "National Exchange Officers",
        members: [
          { name: "Mostafa Bargout", role: "NEO-Out Ad Interim", email: "neo-out@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Bargout-IMG_1326-scaled.jpg" },
          { name: "Mostafa Elkafrawy", role: "NEO-In Ad Interim", email: "neo-in@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Kafrawy-IMG_1398-scaled.jpg" },
          { name: "Ahmed Essam", role: "NORE Ad Interim", email: "nore@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Loklok-IMG_1413-scaled.jpg" },
        ],
      },
      {
        title: "Standing Committee Officers",
        members: [
          { name: "Mohamed Tafweeq", role: "NPO Ad Interim", email: "npo@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Tawfik-IMG_1576-scaled.jpg" },
          { name: "Esraa Ahmed", role: "NORA Ad Interim", email: "nora@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Esraa-IMG_1319-scaled.jpg" },
          { name: "Basel Alaa", role: "NOME Ad Interim", email: "nome@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Basel-IMG_1289-scaled.jpg" },
          { name: "Salma Hassan", role: "NORP Ad Interim", email: "norp@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Salma-IMG_1459-scaled.jpg" },
        ],
      },
      {
        title: "Support Division Directors",
        members: [
          { name: "Mohamed Hefzy", role: "CBSDD Ad Interim", email: "cbsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Hefzy-IMG_1294-scaled.jpg" },
          { name: "Fadwa El-Baz", role: "PSDD Ad Interim", email: "psdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Fadwa-IMG_1284-scaled.jpg" },
          { name: "Omar Khaled", role: "PNSDD Ad Interim", email: "pnsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Omar-IMG_1376-scaled.jpg" },
          { name: "Hesham Mohamed", role: "FSDD Ad Interim", email: "fsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Hesham-IMG_1330-scaled.jpg" },
          { name: "Youssef Godaa", role: "RSDD Ad Interim", email: "rsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/Goda-IMG_1412-scaled.jpg" },
        ],
      },
    ],
  },
  {
    id: "2022-2023",
    label: "2022–2023",
    heading: "IFMSA-Egypt Team of Officials 2022-2023",
    totalMembers: 15,
    groups: [
      {
        title: "Executive Board",
        members: [
          { name: "Omar Hegab", role: "President", email: "president@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Omar-Hegab-President-Cropped-scaled.jpg" },
          { name: "Mahmoud El Eskafy", role: "Secretary General & Treasurer", email: "sec.gen@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Mahmoud-El-Eskafy-Secretary-General-Treasurer-Cropped-scaled.jpg" },
          { name: "Shaimaa Adel", role: "Vice President", email: "vp@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Shaimaa-Adel-Vice-President-Cropped-scaled.jpg" },
        ],
      },
      {
        title: "National Exchange Officers",
        members: [
          { name: "Mostafa Wassim", role: "NEO-Out", email: "neo-out@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Mostafa-Wassim-NEO-OUT-Cropped.jpg" },
          { name: "Mostafa Bargout", role: "NEO-In", email: "neo-in@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Mostafa-Bargout-NEO-IN-Cropped-scaled.jpg" },
          { name: "Mahmoud Nagy", role: "NORE", email: "nore@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Mahmoud-Nagy-NORE-Cropped-scaled.jpg" },
        ],
      },
      {
        title: "Standing Committee Officers",
        members: [
          { name: "Samira Yasser", role: "NPO", email: "npo@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Samira-Yasser-NPO-Cropped.jpg" },
          { name: "Arwa Elbaghdady", role: "NORA", email: "nora@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Arwa-Elbaghdady-NORA-Cropped.jpg" },
          { name: "Abdelrahman Elgendy", role: "NOME", email: "nome@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Abdelrahman-Elgendy-NOME-Cropped.jpg" },
          { name: "Rana Elbayar", role: "NORP", email: "norp@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Rana-Elbayar-NORP-Cropped.jpg" },
        ],
      },
      {
        title: "Support Division Directors",
        members: [
          { name: "Nadia Khalid", role: "CBSDD", email: "cbsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Nadia-Khalid-CBSDD-Cropped.jpg" },
          { name: "Mahmoud Ismail", role: "PSDD", email: "psdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Mahmoud-Ismail-PSDD-Cropped-scaled.jpg" },
          { name: "Mohamed Atef", role: "PNSDD", email: "pnsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Mohamed-Atef-PNSDD-Cropped.jpg" },
          { name: "Mai Dessouki", role: "FSDD", email: "fsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Mai-Dessouki-FSDD-Cropped.jpg" },
          { name: "Esraa Zohny", role: "RSDD", email: "rsdd@ifmsa-egypt.org.eg", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2022/12/Esraa-Amr-RSDD-Cropped.jpg" },
        ],
      },
    ],
  },
  {
    id: "2021-2022",
    label: "2021–2022",
    heading: "IFMSA-Egypt Team of Officials 2021-2022",
    totalMembers: 13,
    groups: [
      {
        title: "Executive Board",
        members: [
          { name: "Menna Zohny", role: "President 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Menna-Zohny-President-scaled.jpg" },
          { name: "Amgad Salem", role: "Secretary General & Treasurer 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Amgad-Salem-Secretary-General-Treasurer__-scaled.jpg" },
          { name: "Mahmoud Alwakeel", role: "Vice President 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Mahmoud-Alwakeel-Vice-president-scaled.jpg" },
        ],
      },
      {
        title: "National Exchange Officers",
        members: [
          { name: "Ali Asal", role: "NORE 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Ali-Asal-NORE-scaled.jpg" },
        ],
      },
      {
        title: "Standing Committee Officers",
        members: [
          { name: "Menna-tullah Tarek", role: "NPO 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Screenshot-2023-02-06-at-4.52.06-AM.png" },
          { name: "Nada Azzam", role: "NORA 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Nada-Azzam-NORA-scaled.jpg" },
          { name: "Ahmed Othman", role: "NOME 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Ahmed-Othman-Nome-scaled.jpg" },
          { name: "Enas Amr", role: "NORP 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Enas-Amr-Norp-scaled.jpg" },
        ],
      },
      {
        title: "Support Division Directors",
        members: [
          { name: "Omnia Ibrahim", role: "CBSDD 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Omnia-Ibrahim-CBSDD-scaled.jpg" },
          { name: "Radwa Tourky", role: "PSDD 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Radwa-Tourky-PSDD-scaled.jpg" },
          { name: "Mohamed Atef", role: "PNSDD 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Mohamed-Atef-PNSDD-scaled.jpg" },
          { name: "Ebtehal Hakim", role: "FSDD 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Ebtehal-AbdElhakim-FSDD-scaled.jpg" },
          { name: "Mahmoud Nagy", role: "RSDD 21-22", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Mahmoud-Nagy-RSDD-1-scaled.jpg" },
        ],
      },
    ],
  },
  {
    id: "2020-2021",
    label: "2020–2021",
    heading: "IFMSA-Egypt Team of Officials 2020-2021",
    totalMembers: 14,
    groups: [
      {
        title: "Executive Board",
        members: [
          { name: "Menna Zohny", role: "President 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Menna-Zohny-President-1-scaled.jpg" },
          { name: "Omar Hegab", role: "Secretary General & Treasurer 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Omar-Hegab-Sec.Gen-Treasurer-scaled.jpg" },
          { name: "Ahmed Zayed", role: "Vice President 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Ahmed-Zayed-Vice-President-acting-PNSDD-scaled.jpg" },
        ],
      },
      {
        title: "National Exchange Officers",
        members: [
          { name: "Ahmed Hassan", role: "NEO-Out 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Drogba-NEO-Out-scaled.jpg" },
          { name: "Mohammed Sabeeh", role: "NEO-In 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Mohammed-Sabeeh-NEO-In-scaled.jpg" },
          { name: "Mohammed Nafie", role: "NORE 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Mohammed-Nafie-NORE-scaled.jpg" },
        ],
      },
      {
        title: "Standing Committee Officers",
        members: [
          { name: "Hamdy Tarek", role: "NPO 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Hamdy-Tarek-NPO-scaled.jpg" },
          { name: "Shaimaa Adel", role: "NORA 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Shaimaa-Adel-NORA-scaled.jpg" },
          { name: "Mahmoud Nassar", role: "NOME 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Mahmoud-Nassar-NOME-scaled.jpg" },
        ],
      },
      {
        title: "Support Division Directors",
        members: [
          { name: "Mahmoud El-Eskafy", role: "CBSDD 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Mahmoud-El-Eskafy-TSDD-scaled.jpg" },
          { name: "Menna Ramadan", role: "PSDD 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Menna-Ramadan-PSDD-scaled.jpg" },
          { name: "Ahmed Zayed", role: "Acting PNSDD 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Ahmed-Zayed-Vice-President-acting-PNSDD-scaled.jpg" },
          { name: "Ebtehal Hakim", role: "FSDD 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Ebtehal-AbdElhakim-FSDD-scaled.jpg" },
          { name: "Sarah Hashem", role: "RSDD 20-21", photo: "https://www.ifmsa-egypt.org.eg/wp-content/uploads/2023/02/Sarah-Hashem-RSDD-scaled.jpg" },
        ],
      },
    ],
  },
];
