import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-manpower-outsourcing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './manpower-outsourcing.component.html',
  styles: [`
    :host {
      display: block;
    }
  `],
})
export class ManpowerOutsourcingComponent implements OnInit {
  private readonly seoService = inject(SeoService);
  private readonly router = inject(Router);

  activeTab: 'employers' | 'candidates' = 'employers';

  staffingSolutions = [
    {
      tag: 'Flexible Staffing',
      title: 'Contract & Temporary Staffing',
      description: 'Qualified professionals deployed on contract for short-term, long-term, and seasonal project assignments.',
      benefits: ['Flexible Tenure & Scaling', 'Pre-Screened Candidates', 'Reduced Hiring Overhead'],
    },
    {
      tag: 'Direct Hiring',
      title: 'Permanent Recruitment',
      description: 'End-to-end sourcing, screening, and placement of full-time professionals across entry to management levels.',
      benefits: ['Role-Specific Screening', 'Faster Shortlisting', 'Cultural & Skill Alignment'],
    },
    {
      tag: 'Project Teams',
      title: 'Project & Event Deployment',
      description: 'Dedicated workforce for government programmes, corporate rollouts, exhibitions, and brand activations.',
      benefits: ['Rapid Mobilisation', 'On-Ground Supervision', 'Clear Delivery Milestones'],
    },
    {
      tag: 'HR & Compliance',
      title: 'Payroll Outsourcing & Compliance',
      description: 'Structured payroll administration, onboarding documentation, and statutory compliance management.',
      benefits: ['Statutory Compliance Focus', 'Timely Payroll Processing', 'Dedicated Account Support'],
    },
    {
      tag: 'Specialised Talent',
      title: 'IT, Admin & Creative Workforce',
      description: 'Developers, IT support, office coordinators, designers, content creators, and marketing personnel.',
      benefits: ['Multi-Domain Talent Pool', 'Technical & Soft-Skill Vetting', 'Quick Replacement Support'],
    },
    {
      tag: 'Upskilling',
      title: 'Training & Apprenticeship Support',
      description: 'Job-readiness training, skill development programmes, trainers, assessors, and placement coordination.',
      benefits: ['Industry-Aligned Training', 'Facilitators & Assessors', 'Placement Readiness'],
    },
  ];

  candidateTracks = [
    {
      tag: 'Technology',
      title: 'IT & Technical Careers',
      description: 'Explore contract and full-time roles across software development, technical support, and digital operations.',
      roles: ['Web & App Developers', 'IT Support & System Admins', 'Data & Operations Analysts', 'QA & Project Coordinators'],
    },
    {
      tag: 'Corporate & Admin',
      title: 'Office, HR & Operations',
      description: 'Structured placements with corporate offices, institutions, and service organisations across India.',
      roles: ['Executive & Admin Assistants', 'Customer Support Executives', 'HR & Payroll Coordinators', 'Back-Office & Data Entry'],
    },
    {
      tag: 'Creative & Events',
      title: 'Media, Marketing & Events',
      description: 'Opportunities across brand campaigns, social media, production crews, and on-ground promotional events.',
      roles: ['Social Media & Content Teams', 'Graphic & Video Editors', 'Event & Activation Staff', 'Trainers & Facilitators'],
    },
  ];

  recruitmentProcess = [
    {
      title: 'Requirement Brief',
      description: 'Understand role profiles, headcount, locations, timelines, and budget.',
    },
    {
      title: 'Talent Sourcing',
      description: 'Identify suitable candidates from our active database and targeted channels.',
    },
    {
      title: 'Screening & Checks',
      description: 'Evaluate skills, experience, communication, and document verification.',
    },
    {
      title: 'Onboarding',
      description: 'Coordinate interviews, offers, documentation, and smooth joining.',
    },
    {
      title: 'Ongoing Support',
      description: 'Manage payroll, compliance, attendance, and regular performance check-ins.',
    },
  ];

  industries = [
    {
      name: 'IT & Digital Services',
      expertiseAreas: ['Software Development', 'IT Support', 'Cloud & Infra', 'Data Operations'],
    },
    {
      name: 'Corporate & BFSI',
      expertiseAreas: ['Administration', 'Finance & Accounts', 'Customer Support', 'Compliance'],
    },
    {
      name: 'Media, Marketing & Events',
      expertiseAreas: ['Campaign Teams', 'Content & Design', 'Brand Activations', 'Production Crew'],
    },
    {
      name: 'Education & Skill Training',
      expertiseAreas: ['Trainers', 'Assessors', 'Placement Officers', 'Programme Coordinators'],
    },
    {
      name: 'Retail, Sales & Logistics',
      expertiseAreas: ['Field Sales', 'Store Operations', 'Supply Chain', 'Customer Care'],
    },
    {
      name: 'Healthcare & Hospitality',
      expertiseAreas: ['Front Desk', 'Patient Coordination', 'Facility Operations', 'Guest Relations'],
    },
  ];

  ngOnInit(): void {
    const currentPath = this.router.url.split('?')[0];
    const pageUrl = currentPath.startsWith('/services/')
      ? 'https://ybproductions.co.in/services/manpower-outsourcing'
      : 'https://ybproductions.co.in/workforce-solutions';

    this.seoService.updateMetaTags({
      title: 'Employment & Workforce Services | YASHVI BAGGA PRODUCTIONS',
      description:
        'Contract staffing, permanent recruitment, payroll outsourcing, compliance, and career placement services for employers and job seekers across India.',
      url: pageUrl,
    });
  }
}
