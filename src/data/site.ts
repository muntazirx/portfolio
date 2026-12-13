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

export const headline = "I poke at networks until they make sense to me.";

export const bioText = `${headline} Security notes, lab writeups and experiments by Muntazir Mehdi.`;

export const siteMeta = {
  name: "Muntazir Mehdi",
  role: "Security labs, notes and experiments",
  shortRole: "Security labs and notes",
  location: "Al Khobar, Saudi Arabia",
  tagline: "Trying, failing, learning, repeating.",
  intro: headline,
  currently:
    "Learning web exploitation, poking at Windows internals and slowly picking up German.",
  bio: bioText,
};

export const aboutParagraphs: string[] = [
  "Getting a shell is rarely the interesting part for me. Most of my time goes into spinning up isolated VMs to trace public exploits, or breaking Active Directory labs to see what happens after the first foothold. Completing Dante, Zephyr, CPTS, and CRTO taught me how messy internal networks get once you start pivoting, and taking BTL1 on the defensive side made me pay a lot more attention to the noise I leave behind.",
  "Right now I'm learning web exploitation on HTB CWES, digging into Windows internals whenever something catches my eye, and slowly learning German. I mostly write here to keep myself honest. Running a PoC and actually understanding it are two different things, and trying to explain it in a post is usually how I spot what I missed.",
  "Outside security I flash custom ROMs onto my Android phone and fix whatever breaks after the reboot, or I sit down and read philosophy. So far I've read some Dostoevsky, Kafka, and Marcus Aurelius, and a few more of their books are still waiting on my shelf before I move on to Nietzsche.",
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

export const cvSummary = `${headline} Experience across Windows IT security administration, internal pentesting, Active Directory and defensive analysis, backed by CRTO, CPTS, BTL1 and eJPT.`;

export const certifications: CertificationItem[] = [
  {
    title: "Certified Red Team Operator",
    shortName: "CRTO",
    issuer: "Zero Point Security",
    date: "Jul 2026",
    note: "Adversary simulation in an Active Directory estate with Cobalt Strike, evasion and forest trusts.",
    href: "https://certs.zeropointsecurity.co.uk/f4f0b60d-1f34-4830-94a9-6dfc308534db#acc.FAfpRLxN",
    logoSrc: "/logos/crto.png",
    logoAlt: "CRTO",
  },
  {
    title: "Certified Penetration Testing Specialist",
    shortName: "CPTS",
    issuer: "Hack The Box",
    date: "Apr 2026",
    note: "Practical network and web penetration testing exam with a full technical report.",
    href: "https://www.credly.com/badges/b77c41bd-d54f-41af-ba0e-48692865e7ff/public_url",
    logoSrc: "/logos/cpts.png",
    logoAlt: "CPTS",
  },
  {
    title: "Blue Team Level 1",
    shortName: "BTL1",
    issuer: "Security Blue Team",
    date: "Sep 2025",
    status: "95% on second try",
    note: "24 hour practical defensive exam covering Splunk, Autopsy, Wireshark and incident response.",
    href: "https://www.credly.com/badges/fbfa4599-ebcd-467a-aa16-fac609d322a4",
    logoSrc: "/logos/btl1.png",
    logoAlt: "BTL1",
  },
  {
    title: "Junior Penetration Tester",
    shortName: "eJPT",
    issuer: "INE / eLearnSecurity",
    date: "May 2024",
    note: "My first practical pentesting exam covering enumeration, exploitation and pivoting basics.",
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
      "I ran IT and endpoint security for a small office. The team was small enough that I owned most of it end to end, which is how I properly learned the defensive and operational side.",
    bullets: [
      "Managed corporate Windows endpoints, Active Directory, OS patching and antivirus alert monitoring.",
      "Hardened systems to reduce attack surface and handled software deployments and network issues.",
      "Owned the full account lifecycle from onboarding and access changes to offboarding.",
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
      "I ran vulnerability assessments and internal pentests against university lab systems and web apps, then wrote remediation reports for the IT team.",
    bullets: [
      "Enumerated university lab infrastructure with Nmap, Nessus and manual checks to find misconfigurations and privilege escalation paths.",
      "Tested web applications against OWASP Top 10 flaws with Burp Suite.",
      "Wrote reports with risk ratings, reproduction steps and fixes for IT staff and faculty.",
    ],
    skills: ["VAPT", "OWASP Top 10", "Burp Suite", "Nessus", "Nmap"],
  },
  {
    company: "Asia Pacific University · Kuala Lumpur, Malaysia",
    role: "Cyber Security Intern",
    start: "Sep 2023",
    end: "Jan 2024",
    summary:
      "It looks basic on paper, but imaging and hardening lab machines and fixing everyday issues for students and staff is where I learned how enterprise IT actually holds together.",
    bullets: [
      "Imaged and hardened lab workstations to a consistent security baseline.",
      "Resolved hardware, software and network tickets and wrote repeatable guides for the internal knowledge base.",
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
    note: "My first Pro Lab. Big and messy across multiple subnets, and it taught me quickly that three pivots deep you lose track fast without clean notes. It forced me to get comfortable with pivoting, web exploitation and credential reuse across hosts.",
    tags: ["Pivoting", "Web exploitation", "Credential reuse"],
    href: "https://www.hackthebox.com/achievement/prolabs/1843606/8",
    linkLabel: "Certificate",
  },
  {
    name: "HTB Zephyr Pro Lab",
    platform: "Hack The Box Pro Labs",
    status: "Completed",
    note: "Pure Active Directory from start to finish. This is where Kerberoasting, ACL abuse, lateral movement and forest trusts stopped being textbook notes and started making real sense in a live network.",
    tags: ["Active Directory", "Kerberoasting", "ACL abuse", "Forest trusts"],
    href: "https://www.hackthebox.com/achievement/prolabs/1843606/17",
    linkLabel: "Certificate",
  },
  {
    name: "Copy Fail 2 (CVE-2026-43284)",
    platform: "Ubuntu 24.04 VM",
    status: "Tested",
    note: "I spun up a fresh Ubuntu 24.04 live server VM and ran the public Copy Fail 2 proof of concept. It gave me a root shell without a password by altering the in memory page cache through xfrm and ESP, then I tested what actually mitigated it.",
    tags: ["Linux kernel", "Page cache", "xfrm and ESP"],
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
