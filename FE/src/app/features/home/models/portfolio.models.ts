export interface Profile {
  readonly name: string;
  readonly title: string;
  readonly subtitle: string;
  readonly location: string;
  readonly email: string;
  readonly github: string;
  readonly linkedin: string;
  readonly availability: string;
  readonly about: string;
  readonly quote: string;
}

export interface PersonalInfoItem {
  readonly label: string;
  readonly value: string;
}

export interface Language {
  readonly name: string;
  readonly level: string;
}

export interface TechCategory {
  readonly category: string;
  readonly items: string[];
}

export interface SkillSet {
  readonly tecnicas: string[];
  readonly blandas: string[];
}

export interface Project {
  readonly name: string;
  readonly period: string;
  readonly image: string;
  readonly description: string;
  readonly contributions: string[];
  readonly tech: string[];
  readonly github: string;
  readonly demo: string | null;
}

export interface EducationItem {
  readonly title: string;
  readonly place: string;
  readonly period: string;
}
