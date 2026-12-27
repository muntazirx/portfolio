export type SocialLink = {
  name: string;
  href: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  bullets: string[];
  skills: string[];
  href?: string;
};

export type LabItem = {
  name: string;
  platform: string;
  status: "Completed" | "Active" | "Tested";
  note: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
};

export type RoadmapItem = {
  label: string;
  detail: string;
  status: "In progress" | "Ongoing" | "Learning";
};

export type CertificationItem = {
  title: string;
  shortName: string;
  issuer: string;
  date?: string;
  status?: string;
  note?: string;
  href?: string;
  logoSrc?: string;
  logoAlt?: string;
  secondary?: boolean;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  location: string;
  period: string;
  awardedBy?: string;
  awardedByLocation?: string;
};

export const headline =
  "Hi, I'm Muntazir. I work in cybersecurity, with a focus on Active Directory, internal pentesting, and endpoint defense.";

export const bioText =
  "Cybersecurity notes, lab writeups, and exploit tests by Muntazir Mehdi, focusing on Active Directory, internal pentesting, and endpoint defense.";

export const siteMeta = {
  name: "Muntazir Mehdi",
  role: "Cybersecurity notes and lab writeups",
  shortRole: "Security notes",
  location: "Al Khobar, Saudi Arabia",
  tagline:
    "Notes on internal pentesting, Active Directory, and defensive security.",
  intro: headline,
  currently:
    "Working through HTB CWES, studying Windows internals, and learning German.",
  bio: bioText,
};

export const aboutParagraphs: string[] = [
  "Most of my lab time goes into Active Directory environments and isolated VMs, either practicing internal attack paths or testing public exploits to see how they behave. Going through Dante, Zephyr, CPTS, and CRTO gave me a lot of practice with pivoting and post-exploitation, and BTL1 helped me see what that same activity looks like from the defensive side.",
  "Right now I'm working through HTB CWES for web exploitation, studying Windows internals, and slowly learning German. I use this site for lab reviews and technical writeups, mostly because trying to write down how something worked makes it obvious when I glossed over a detail.",
  "Away from security, I like flashing custom ROMs on my phone and fixing whatever breaks afterward. I've also been reading Dostoevsky, Kafka, and Marcus Aurelius, and still have a few of their books on my shelf to finish before starting Nietzsche.",
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/muntazirx" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mntzr" },
  { name: "HackTheBox", href: "https://app.hackthebox.com/users/1843606" },
  { name: "Email", href: "mailto:info@muntazirmehdi.com" },
];

export const contactLinks: SocialLink[] = [
  { name: "Email", href: "mailto:info@muntazirmehdi.com" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mntzr" },
  { name: "GitHub", href: "https://github.com/muntazirx" },
];

export const cvSummary =
  "Cybersecurity practitioner with experience in Windows and Active Directory administration, endpoint hardening, vulnerability assessment, and internal penetration testing. Certified in CRTO, CPTS, BTL1, and eJPT.";

export const certifications: CertificationItem[] = [
  {
    title: "Certified Red Team Operator",
    shortName: "CRTO",
    issuer: "Zero Point Security",
    date: "Jul 2026",
    note: "Adversary simulation in an Active Directory environment using Cobalt Strike, host evasion, and forest trusts.",
    href: "https://certs.zeropointsecurity.co.uk/f4f0b60d-1f34-4830-94a9-6dfc308534db#acc.FAfpRLxN",
    logoSrc: "/logos/crto.png",
    logoAlt: "CRTO",
  },
  {
    title: "Certified Penetration Testing Specialist",
    shortName: "CPTS",
    issuer: "Hack The Box",
    date: "Apr 2026",
    note: "Hands-on network and web penetration testing exam with a full technical report.",
    href: "https://www.credly.com/badges/b77c41bd-d54f-41af-ba0e-48692865e7ff/public_url",
    logoSrc: "/logos/cpts.png",
    logoAlt: "CPTS",
  },
  {
    title: "Blue Team Level 1",
    shortName: "BTL1",
    issuer: "Security Blue Team",
    date: "Sep 2025",
    status: "95%, second attempt",
    note: "24-hour practical incident response exam using Splunk, Autopsy, and Wireshark.",
    href: "https://www.credly.com/badges/fbfa4599-ebcd-467a-aa16-fac609d322a4",
    logoSrc: "/logos/btl1.png",
    logoAlt: "BTL1",
  },
  {
    title: "Junior Penetration Tester",
    shortName: "eJPT",
    issuer: "INE / eLearnSecurity",
    date: "May 2024",
    note: "Practical pentesting exam covering enumeration, web flaws, exploitation, and basic pivoting.",
    href: "https://certs.ine.com/1be389d0-2d14-44bd-bbb5-feac61489abc",
    logoSrc: "/logos/ejpt.png",
    logoAlt: "eJPT",
  },
  {
    title: "INE Certified Cloud Associate",
    shortName: "ICCA",
    issuer: "INE",
    href: "https://certs.ine.com/a2a7eee8-429a-4de2-8b3c-85fc51772a71",
    logoSrc: "/logos/icca.png",
    logoAlt: "ICCA",
    secondary: true,
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "GVS Industrial Company · Dammam, Saudi Arabia",
    role: "IT Security Administrator",
    start: "Jun 2025",
    end: "Jun 2026",
    summary:
      "I handled day-to-day IT and endpoint security for the office, covering Active Directory, Windows patching, user access, and antivirus alerts. Because it was a small team, I managed most of it start to finish.",
    bullets: [
      "Administered corporate Windows endpoints, Active Directory, OS patching, and antivirus alert triage.",
      "Hardened workstations, handled software deployments, and resolved endpoint and network connectivity issues.",
      "Managed user accounts and permissions across onboarding, role changes, and offboarding.",
    ],
    skills: [
      "Active Directory",
      "Endpoint hardening",
      "Patching",
      "Access controls",
    ],
  },
  {
    company: "Asia Pacific University · Kuala Lumpur, Malaysia",
    role: "Security Analyst",
    start: "Jan 2024",
    end: "Apr 2024",
    summary:
      "I ran vulnerability assessments and internal pentests against university lab networks and web applications, then wrote up reproduction steps and fixes for the IT team.",
    bullets: [
      "Tested university lab infrastructure with Nmap, Nessus, and manual enumeration to find misconfigurations and privilege escalation paths.",
      "Assessed internal web applications for OWASP Top 10 flaws using Burp Suite.",
      "Wrote technical reports with risk ratings, reproduction steps, and remediation fixes for IT staff and faculty.",
    ],
    skills: ["VAPT", "OWASP Top 10", "Burp Suite", "Nessus", "Nmap"],
  },
  {
    company: "Asia Pacific University · Kuala Lumpur, Malaysia",
    role: "Cyber Security Intern",
    start: "Sep 2023",
    end: "Jan 2024",
    summary:
      "I imaged and hardened lab workstations, fixed everyday hardware and network issues for students and staff, and wrote internal setup guides for the knowledge base.",
    bullets: [
      "Imaged and hardened lab workstations against a standard security baseline.",
      "Resolved hardware, software, and network tickets and wrote troubleshooting guides for the internal knowledge base.",
    ],
    skills: [
      "Security baselines",
      "Hardening",
      "Troubleshooting",
      "Documentation",
    ],
  },
];

export const labs: LabItem[] = [
  {
    name: "HTB Dante Pro Lab",
    platform: "Hack The Box Pro Labs",
    status: "Completed",
    note: "Multi-subnet internal network lab mixing Linux and Windows hosts. Heavy on Ligolo-ng pivoting, web footholds, and tracking reused credentials once you're several hops deep.",
    tags: ["Pivoting", "Web exploitation", "Credential reuse"],
    href: "https://www.hackthebox.com/achievement/prolabs/1843606/8",
    linkLabel: "Certificate",
  },
  {
    name: "HTB Zephyr Pro Lab",
    platform: "Hack The Box Pro Labs",
    status: "Completed",
    note: "End-to-end Active Directory lab spanning multiple domains. Focused on Kerberoasting, ACL abuse, lateral movement, and attacking trust relationships across forests.",
    tags: ["Active Directory", "Kerberoasting", "ACL abuse", "Forest trusts"],
    href: "https://www.hackthebox.com/achievement/prolabs/1843606/17",
    linkLabel: "Certificate",
  },
  {
    name: "Copy Fail 2 (CVE-2026-43284)",
    platform: "Ubuntu 24.04 VM",
    status: "Tested",
    note: "Tested the public Copy Fail 2 local privilege escalation PoC on an Ubuntu 24.04 VM (kernel 6.8.0-111-generic). Traced how the xfrm/ESP page-cache write modifies /etc/passwd in memory to get root, and verified the module blacklist mitigation.",
    tags: ["Linux kernel", "Page cache", "xfrm / ESP"],
    href: "/blog/copy-fail-2-dirty-frag-root-ubuntu",
    linkLabel: "Writeup",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Domains",
    items: [
      "Vulnerability assessment",
      "Penetration testing",
      "Web application security",
      "Active Directory security",
      "Security operations",
      "Incident response",
      "Endpoint hardening",
    ],
  },
  {
    label: "Offensive",
    items: [
      "Burp Suite Pro",
      "Nessus",
      "Nmap",
      "BloodHound",
      "Impacket",
      "NetExec",
      "Cobalt Strike",
      "Rubeus",
    ],
  },
  {
    label: "Defensive",
    items: [
      "Wireshark",
      "Splunk",
      "Sysmon",
      "Windows Event Logs",
      "Autopsy",
    ],
  },
  {
    label: "Systems",
    items: [
      "Windows",
      "Linux",
      "Active Directory",
      "Docker",
      "PowerShell",
      "Bash",
      "Python",
    ],
  },
  {
    label: "Frameworks",
    items: ["OWASP Top 10", "MITRE ATT&CK", "NIST Cybersecurity Framework"],
  },
];

export const roadmap: RoadmapItem[] = [
  {
    label: "HTB CWES",
    detail: "Web exploitation",
    status: "In progress",
  },
  {
    label: "Windows internals",
    detail: "TrainSec",
    status: "Ongoing",
  },
  {
    label: "German",
    detail: "Language study",
    status: "Learning",
  },
];

export const education: EducationItem = {
  degree: "B.Sc. (Hons) in Cyber Security",
  school: "Asia Pacific University (APU)",
  location: "Kuala Lumpur, Malaysia",
  period: "Sep 2021 to Aug 2024",
  awardedBy: "De Montfort University",
  awardedByLocation: "Leicester, United Kingdom",
};

export const contactEmail = "info@muntazirmehdi.com";

export const resumeUrl = "/Muntazir_Mehdi_CV.pdf";

export const analytics = {
  goatcounterCode: "" as string,
};
