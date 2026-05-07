import StudentRow from './StudentRow'

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="table-container">
      <h2>Student Scores</h2>
      {students.length === 0 ? (
        <p className="no-students">No students added yet. Add one using the form above!</p>
      ) : (
        <table className="student-table">
          <thead>
            <tr className="table-header">
              <th>Student Name</th>
              <th>Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <StudentRow
                key={student.id}
                student={student}
                onUpdateScore={onUpdateScore}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default StudentTable
