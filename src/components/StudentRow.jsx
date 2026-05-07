function StudentRow({ student, onUpdateScore }) {
  const getStatus = (score) => {
    return score >= 40 ? 'Pass' : 'Fail'
  }

  const getStatusClass = (score) => {
    return score >= 40 ? 'pass' : 'fail'
  }

  const handleScoreChange = (e) => {
    const newScore = e.target.value
    onUpdateScore(student.id, newScore)
  }

  const score = student.score
  const status = getStatus(score)
  const statusClass = getStatusClass(score)

  return (
    <tr className="student-row">
      <td className="student-name">{student.name}</td>
      <td className="student-score">
        <input
          type="number"
          min="0"
          max="100"
          value={score}
          onChange={handleScoreChange}
          className="score-input"
        />
      </td>
      <td className={`status ${statusClass}`}>{status}</td>
    </tr>
  )
}

export default StudentRow
