import { Injectable, signal } from '@angular/core';
import { Project } from '../models/interior.models';

export interface ConsultationPrefill {
  roomFocus?: string;
  homeType?: string;
  estimatedBudget?: string;
  message?: string;
  sourcePage?: string;
}

@Injectable({ providedIn: 'root' })
export class UiStateService {
  readonly consultationOpen = signal(false);
  readonly consultationPrefill = signal<ConsultationPrefill>({});
  readonly selectedProject = signal<Project | null>(null);

  openConsultation(prefill: ConsultationPrefill = {}): void {
    this.consultationPrefill.set(prefill);
    this.consultationOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeConsultation(): void {
    this.consultationOpen.set(false);
    document.body.style.overflow = '';
  }

  openProject(project: Project): void {
    this.selectedProject.set(project);
    document.body.style.overflow = 'hidden';
  }

  closeProject(): void {
    this.selectedProject.set(null);
    document.body.style.overflow = '';
  }

  requestProjectLook(project: Project): void {
    this.closeProject();
    this.openConsultation({
      roomFocus: project.title,
      estimatedBudget: 'Price varies with site measurements',
      message: `Interested in a PVC/uPVC design similar to "${project.title}" (${project.style}, approx. ${project.areaSqft} sq. ft.). Please schedule a site measurement.`,
      sourcePage: 'project-detail'
    });
  }
}
