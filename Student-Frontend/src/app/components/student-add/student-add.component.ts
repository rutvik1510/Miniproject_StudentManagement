import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-add',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './student-add.component.html',
  styleUrl: './student-add.component.css'
})
export class StudentAddComponent {
  private readonly fb = inject(FormBuilder);
  private readonly studentService = inject(StudentService);
  private readonly router = inject(Router);

  submitting = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    roll: ['', Validators.required],
    branch: ['', Validators.required]
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.errorMessage.set('');
    const student = this.form.value as Student;
    this.studentService.addStudent(student).subscribe({
      next: () => {
        this.successMessage.set('Student added successfully!');
        this.submitting.set(false);
        setTimeout(() => this.router.navigate(['/students']), 1500);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.submitting.set(false);
      }
    });
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control?.touched);
  }
}
