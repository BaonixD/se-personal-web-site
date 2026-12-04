export interface MedflowProject {
  readonly title: string;
  readonly event: string;
  readonly date: string;
  readonly team: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly photo: string;
  readonly photoAlt: string;
  readonly photoCaption: string;
  readonly certificate: string;
}
export interface SandyqProject {
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly features: string;
  readonly icon: string;
  readonly googlePlay: string;
  readonly appStore: string;
}
