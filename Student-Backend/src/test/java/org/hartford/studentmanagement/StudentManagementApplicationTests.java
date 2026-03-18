package org.hartford.studentmanagement;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.hartford.studentmanagement.entity.Student;
import org.hartford.studentmanagement.exception.ResourceNotFoundException;
import org.hartford.studentmanagement.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class StudentManagementApplicationTests {

    @Autowired
    private StudentService studentService;

    @Test
    void createFetchUpdateAndDeleteStudent() {
        Student created = studentService.createStudent(new Student(null, "Alice", "CSE-101", "Computer Science"));

        Student fetched = studentService.getStudentById(created.getId());
        assertEquals("Alice", fetched.getName());

        Student updated = studentService.updateStudent(
                created.getId(),
                new Student(null, "Alice Johnson", "CSE-101", "Computer Science"));
        assertEquals("Alice Johnson", updated.getName());

        studentService.deleteStudent(created.getId());

        assertThrows(ResourceNotFoundException.class, () -> studentService.getStudentById(created.getId()));
    }
}
