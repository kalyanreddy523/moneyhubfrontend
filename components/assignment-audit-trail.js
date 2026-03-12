import React from "react"

export function AssignmentAuditTrail({ stats }) {
  return (
    <div>
      <h1>Complete history of all lead assignments with detailed tracking</h1>

      <div>Total: {stats.total}</div>
      <div>Pending: {stats.pending}</div>
      <div>Accepted: {stats.accepted}</div>
      <div>In Progress: {stats.inProgress}</div>
      <div>Completed: {stats.completed}</div>
      <div>Rejected: {stats.rejected}</div>

      {(!stats || stats.total === 0) && <p>No assignments found matching your criteria.</p>}
    </div>
  )
}
