import { useState } from 'react'
import Header from './components/Header'
import StudentTable from './components/StudentTable'
import AddStudentForm from './components/AddStudentForm'
import './App.css'

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Johnson', score: 85 },
    { id: 2, name: 'Bob Smith', score: 92 },
    { id: 3, name: 'Charlie Brown', score: 35 },
    { id: 4, name: 'Diana Prince', score: 78 },
    { id: 5, name: 'Eve Davis', score: 38 },
  ])

  const handleAddStudent = (newStudent) => {
    const student = {
      id: Math.max(...students.map(s => s.id), 0) + 1,
      ...newStudent,
      score: parseInt(newStudent.score, 10),
    }
    setStudents([...students, student])
  }

  const handleUpdateScore = (id, newScore) => {
    setStudents(
      students.map(student =>
        student.id === id
          ? { ...student, score: parseInt(newScore, 10) }
          : student
      )
    )
  }

  return (
    <div className="app-container">
      <Header />
      <div className="content-wrapper">
        <AddStudentForm onAddStudent={handleAddStudent} />
        <StudentTable
          students={students}
          onUpdateScore={handleUpdateScore}
        />
      </div>
    </div>
  )
}

export default App
