import { Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-edit',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './student-edit.component.html',
  styleUrl: './student-edit.component.css'
})
export class StudentEditComponent {
  private readonly fb = inject(FormBuilder);
  private readonly studentService = inject(StudentService);
  private readonly router = inject(Router);

  // Signal-based route param input via withComponentInputBinding()
  readonly id = input.required<string>();

  loading = signal(false);
  saving = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    roll: ['', Validators.required],
    branch: ['', Validators.required]
  });

  constructor() {
    // Reactively load student whenever the id input signal changes
    effect(() => {
      const studentId = Number(this.id());
      if (!isNaN(studentId)) {
        this.loadStudent(studentId);
      }
    });
  }

  private loadStudent(id: number): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.studentService.getStudent(id).subscribe({
      next: (student) => {
        this.form.patchValue({
          name: student.name,
          roll: student.roll,
          branch: student.branch
        });
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.loading.set(false);
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.errorMessage.set('');
    const student = this.form.value as Student;
    this.studentService.updateStudent(Number(this.id()), student).subscribe({
      next: () => {
        this.successMessage.set('Student updated successfully!');
        this.saving.set(false);
        setTimeout(() => this.router.navigate(['/students']), 1500);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.saving.set(false);
      }
    });
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control?.touched);
  }
}
