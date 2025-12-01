import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Pillar {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

export interface Program {
  title: string;
  subtitle: string;
  subjects: string;
  exams: string;
  careers: string;
  icon: React.ReactNode;
  image: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface StudentProfile {
  name: string;
  score: string;
  rank?: string;
  image: string;
  tag?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}