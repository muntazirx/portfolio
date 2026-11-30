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
  bullets?: string[];
  skills: string[];
  href?: string;
};

export type LabItem = {
  name: string;
  platform: string;
  status: "Completed" | "In progress" | "Active";
  note?: string;
  href?: string;
};

export type RoadmapItem = {
  label: string;
  detail: string;
  status: "In progress" | "Next" | "Planned" | "Active";
};

export type ExperienceBullet = string;

export type CertificationItem = {
  title: string;
  shortName: string;
  issuer: string;
  date?: string;
  status?: string;
  href?: string;
  logoSrc?: string;
  logoAlt?: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  location: string;
  awardedBy?: string;
  awardedByLocation?: string;
};

export const siteMeta = {
  name: "Muntazir Mehdi",
  role: "Cybersecurity Analyst · VAPT & Active Directory",
  location: "Eastern Province, Saudi Arabia · Open to roles",
  tagline: "Trying, failing, learning, repeating.",
};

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

export const aboutParagraphs: string[] = [
  "Cybersecurity analyst based in Saudi Arabia with hands-on experience in corporate Windows IT security administration and internal web and network penetration testing.",
  "I passed CPTS in April 2026 after completing the Dante and Zephyr Pro Labs on HTB, followed by CRTO in July 2026. Lately I have been focused on web application exploitation (HTB CWES) alongside Windows internals and binary reverse engineering.",
  "This site is my working notebook—a record of the labs, vulnerabilities, and systems I have actually built and broken, not just things I have read about. Currently open to Cybersecurity Analyst, VAPT, SOC, and IT Security roles across Saudi Arabia (on-site, hybrid, or remote).",
];

export const focusAreas: string[] = [
  "Web application security and OWASP Top 10 testing (HTB CWES)",
  "Active Directory security, attack paths, and privilege escalation",
  "Windows internals, endpoint behavior, and binary reverse engineering (IDA Pro)",
  "Self-hosted security labs and virtualization (Proxmox VE, Docker)",
];

export const roadmap: RoadmapItem[] = [
  {
    label: "HTB CWES",
    detail: "Web exploitation path, solving every assessment unassisted",
    status: "In progress",
  },
  {
    label: "Windows Security Researcher (TrainSec)",
    detail: "Windows internals, C, and reverse engineering",
    status: "In progress",
  },
  {
    label: "Web & API Bug Bounty",
    detail: "Practical vulnerability hunting on live targets",
    status: "Active",
  },
  {
    label: "OSCP+",
    detail: "OffSec",
    status: "Planned",
  },
];

export const labs: LabItem[] = [
  {
    name: "Dante",
    platform: "Hack The Box Pro Labs",
    status: "Completed",
    note: "My first pro lab. Big and messy. It taught me to keep clean notes because three pivots later you can lose track fast.",
    href: "https://www.hackthebox.com/achievement/prolabs/1843606/8",
  },
  {
    name: "Zephyr",
    platform: "Hack The Box Pro Labs",
    status: "Completed",
    note: "Pure AD. This is where Kerberoasting, ACL abuse, and cross-forest trusts stopped being theory and started making practical sense.",
    href: "https://www.hackthebox.com/achievement/prolabs/1843606/17",
  },
  {
    name: "Self-Hosted Proxmox Homelab",
    platform: "Personal Infrastructure",
    status: "Active",
    note: "Built and maintain a Proxmox VE server running Docker containers, LXC guests, Apache Guacamole, Tailscale VPN, Cloudflare Tunnels, and isolated Windows/Linux targets for hands-on testing.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "GVS Industrial Company · Dammam, Saudi Arabia",
    role: "IT Security Administrator",
    start: "Jun 2025",
    end: "Jun 2026",
    summary:
      "Ran IT and endpoint security for a 27-user office. Handled Windows endpoints, Active Directory, OS patching, antivirus monitoring, baseline system hardening, and staff onboarding/offboarding. The team was small enough that I owned most of it end to end, which is how I learned the defensive and operational side properly.",
    bullets: [
      "Manage Active Directory, patching, endpoint security, and AV/EDR coverage for a 27-user office.",
      "Own the full access lifecycle: provisioning, deprovisioning, group policy hygiene, and password resets.",
      "Handle first-response IT incidents and resolve hardware, software, and network issues without escalation.",
    ],
    skills: [
      "Active Directory",
      "Endpoint Security",
      "Patch Management",
      "Access Controls",
      "Incident Response",
    ],
  },
  {
    company: "Asia Pacific University · Kuala Lumpur, Malaysia",
    role: "Security Analyst",
    start: "Jan 2024",
    end: "Apr 2024",
    summary:
      "Ran vulnerability assessments and internal pentests against the university lab infrastructure and web apps. Found exploitable misconfigurations—including an exposed password stored in an XML file present across all lab Windows machines—wrote risk-rated reports with fix steps, and handed them back to IT.",
    bullets: [
      "Performed vulnerability assessments and penetration tests against university lab infrastructure.",
      "Identified exploitable misconfigurations and weak services, then produced risk-rated reports with remediation steps.",
      "Delivered technical writeups for both IT staff and faculty stakeholders.",
    ],
    skills: [
      "Vulnerability Assessment",
      "Penetration Testing",
      "Technical Reporting",
      "Remediation",
    ],
  },
  {
    company: "Asia Pacific University · Kuala Lumpur, Malaysia",
    role: "Cyber Security Intern",
    start: "Sep 2023",
    end: "Jan 2024",
    summary:
      "I imaged and hardened lab machines, fixed day-to-day issues for students and staff, and wrote procedures for APU's internal knowledge base. It sounds basic on paper, but it is where I learned how enterprise IT actually holds together.",
    bullets: [
      "Imaged and hardened lab workstations to a standardised security baseline.",
      "Resolved day-to-day hardware and software tickets for students and staff.",
      "Documented repeatable procedures for the university's internal IT knowledge base.",
    ],
    skills: ["Imaging", "Security Baselines", "Troubleshooting", "Documentation"],
  },
];

export const cvSummary =
  "Cybersecurity analyst based in Saudi Arabia with hands-on experience in corporate Windows IT security administration and internal web and network penetration testing. CPTS- and CRTO-certified, with Dante and Zephyr completed on HTB Pro Labs. Focused on web application security, Active Directory attack paths, and Windows internals. Open to Cybersecurity Analyst, VAPT, SOC, and IT Security roles across Saudi Arabia (on-site, hybrid, or remote).";

export const certifications: CertificationItem[] = [
  {
    title: "Certified Red Team Operator",
    shortName: "CRTO",
    issuer: "Zero Point Security",
    date: "Jul 2026",
  },
  {
    title: "Certified Penetration Testing Specialist",
    shortName: "CPTS",
    issuer: "Hack The Box",
    date: "Apr 2026",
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
    href: "https://www.credly.com/badges/fbfa4599-ebcd-467a-aa16-fac609d322a4",
    logoSrc: "/logos/btl1.png",
    logoAlt: "BTL1",
  },
  {
    title: "Junior Penetration Tester",
    shortName: "eJPT",
    issuer: "INE / eLearnSecurity",
    date: "May 2024",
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
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Offensive",
    items: [
      "Active Directory attacks",
      "Internal network pentesting",
      "Web app testing",
      "Privilege escalation",
      "Lateral movement",
      "Post-exploitation",
    ],
  },
  {
    label: "Defensive",
    items: [
      "Log analysis",
      "SIEM workflows",
      "Disk and traffic forensics",
      "Incident response fundamentals",
    ],
  },
  {
    label: "Tooling",
    items: [
      "Nmap",
      "Burp Suite",
      "BloodHound",
      "NetExec",
      "Impacket",
      "Metasploit",
      "Mimikatz",
      "Splunk",
      "Autopsy",
      "Wireshark",
    ],
  },
  {
    label: "Systems",
    items: ["Windows internals", "Active Directory", "Linux", "Endpoint hardening"],
  },
  {
    label: "Languages",
    items: ["PowerShell", "Python", "C/C++"],
  },
];

export const education: EducationItem = {
  degree: "BSc (Hons) Cyber Security",
  school: "Asia Pacific University (APU)",
  location: "Kuala Lumpur, Malaysia",
  awardedBy: "De Montfort University",
  awardedByLocation: "Leicester, United Kingdom",
};

export const contactEmail = "info@muntazirmehdi.com";

export const resumeUrl = "/Muntazir_Mehdi_CV.pdf";

// Analytics. Privacy-friendly, no cookies, no consent banner needed.
// Sign up at https://www.goatcounter.com (free for personal sites), then
// paste your site code below. Stats live at https://<code>.goatcounter.com.
// In your GoatCounter site settings, enable "Allow access to public stats"
// so per-post view counts can render on each blog page.
// Leave blank to disable analytics entirely.
export const analytics = {
  goatcounterCode: "" as string,
};
