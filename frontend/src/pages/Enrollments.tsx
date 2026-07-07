import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { enrollmentApi } from '../services/api'

const durationLabels: Record<string, string> = {
  '3months': '3 Months - $150',
  '6months': '6 Months - $250',
  '12months': '12 Months - $400',
}

const statusColors: Record<string, string> = {
  pending: 'badge-warning',
  active: 'badge-success',
  completed: 'badge-primary',
  cancelled: 'badge',
}

export default function Enrollments() {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const [enrollments, setEnrollments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    studentName: '',
    studentAge: '',
    phone: '',
    email: '',
    duration: '3months',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) { setLoading(false); return }
    loadEnrollments()
  }, [])

  async function loadEnrollments() {
    try {
      const data = await enrollmentApi.getMy()
      setEnrollments(data)
    } catch { setEnrollments([]) }
    setLoading(false)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await enrollmentApi.create({
        studentName: formData.studentName,
        studentAge: parseInt(formData.studentAge),
        phone: formData.phone,
        email: formData.email,
        duration: formData.duration,
        notes: formData.notes,
      })
      setShowForm(false)
      setFormData({ studentName: '', studentAge: '', phone: '', email: '', duration: '3months', notes: '' })
      await loadEnrollments()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (!user) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-headline-md text-white mb-4">Please Login to Enroll</h2>
        <Link to="/login" className="btn btn-primary">Login</Link>
      </div>
    )
  }

  if (loading) return <div className="py-24 text-center text-on-surface-variant">Loading...</div>

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" style={{ paddingTop: '100px' }}>
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="font-label-caps text-label-caps text-primary mb-2 block">Lkhon Khol Dance</span>
          <h2 className="font-headline-md text-headline-md text-white">Student Enrollment</h2>
          <p className="text-on-surface-variant mt-2">Register for traditional Khmer dance training</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'New Enrollment'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-12 animate-fade-in">
          <h3 className="text-headline-sm text-white mb-6">Register for Dance Training</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {error && <div className="badge badge-warning w-full text-center md:col-span-2">{error}</div>}
            <div className="form-group">
              <label>Student Name</label>
              <input className="form-input" value={formData.studentName} onChange={e => setFormData({...formData, studentName: e.target.value})} required placeholder="Student's full name" />
            </div>
            <div className="form-group">
              <label>Student Age</label>
              <input className="form-input" type="number" value={formData.studentAge} onChange={e => setFormData({...formData, studentAge: e.target.value})} required min="5" max="100" placeholder="Age" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input className="form-input" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+855 12 345 678" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input className="form-input" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="student@email.com" />
            </div>
            <div className="form-group">
              <label>Training Duration</label>
              <select className="form-input" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})}>
                <option value="3months">3 Months - $150</option>
                <option value="6months">6 Months - $250</option>
                <option value="12months">12 Months - $400</option>
              </select>
            </div>
            <div className="form-group">
              <label>Notes (Optional)</label>
              <input className="form-input" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} placeholder="Any special requirements" />
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="btn btn-primary w-full justify-center" disabled={submitting}>
                {submitting ? 'Submitting...' : `Register - ${formData.duration === '3months' ? '$150' : formData.duration === '6months' ? '$250' : '$400'}`}
              </button>
            </div>
          </form>
        </div>
      )}

      {enrollments.length === 0 ? (
        <div className="text-center py-16">
          <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#D8B15B', opacity: 0.4 }}>school</span>
          <h3 className="text-white mt-4 mb-2">No Enrollments Yet</h3>
          <p className="text-on-surface-variant mb-8">Register for dance training to begin your journey.</p>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>Enroll Now</button>
        </div>
      ) : (
        <div className="space-y-4">
          {enrollments.map(enrollment => (
            <div key={enrollment.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-white font-bold">{enrollment.studentName}</h4>
                  <p className="text-sm text-on-surface-variant">Age: {enrollment.studentAge} • {durationLabels[enrollment.duration]}</p>
                </div>
                <span className={`badge ${statusColors[enrollment.status] || 'badge-warning'}`}>{enrollment.status}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-outline-variant/20">
                <div className="text-sm text-on-surface-variant">
                  {enrollment.startDate && <span>Start: {new Date(enrollment.startDate).toLocaleDateString()} </span>}
                  {enrollment.endDate && <span>• End: {new Date(enrollment.endDate).toLocaleDateString()}</span>}
                </div>
                <span className="text-headline-sm text-primary font-bold">${Number(enrollment.fee).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}