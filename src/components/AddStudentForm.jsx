import { useState } from 'react'

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('')
  const [score, setScore] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name.trim() || score === '') {
      alert('Please fill in all fields')
      return
    }

    const scoreNum = parseInt(score, 10)
    if (scoreNum < 0 || scoreNum > 100) {
      alert('Score must be between 0 and 100')
      return
    }

    onAddStudent({
      name: name.trim(),
      score: score,
    })

    setName('')
    setScore('')
  }

  return (
    <div className="form-container">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit} className="add-student-form">
        <div className="form-group">
          <label htmlFor="name">Student Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="score">Score (0-100):</label>
          <input
            type="number"
            id="score"
            min="0"
            max="100"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            placeholder="Enter score"
            className="form-input"
          />
        </div>

        <button type="submit" className="submit-btn">
          ➕ Add Student
        </button>
      </form>
    </div>
  )
}

export default AddStudentForm
