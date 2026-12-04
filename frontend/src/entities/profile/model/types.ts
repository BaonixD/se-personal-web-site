import type { SkillIconName, SocialIconName } from "@/shared/ui/icons";
export interface Profile {
  readonly name: string;
  readonly firstName: string;
  readonly initials: string;
  readonly url: string;
  readonly description: string;
  readonly summary: string;
  readonly avatarUrl: string;
}
export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly icon: SocialIconName;
}
export interface WorkExperience {
  readonly company: string;
  readonly title: string;
  readonly logoUrl: string;
  readonly start: string;
  readonly end: string;
  readonly description: string;
}
export interface Education {
  readonly school: string;
  readonly href: string;
  readonly degree: string;
  readonly logoUrl: string;
  readonly start: string;
  readonly end: string;
}
export interface Skill {
  readonly name: string;
  readonly icon: SkillIconName;
}
