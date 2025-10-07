import React, { useState, useEffect } from "react"
import { Container, Button } from "react-bootstrap"
import BookingForm from "./components/BookingForm"
import BookingList from "./components/BookingList"

export default function App() {
  const API_URL = "https://9c2e6be6-af31-4916-8c08-459100347bef-00-36vhsv5uobiih.sisko.replit.dev"

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  // 🔹 Fetch all bookings
  async function fetchBookings() {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/booking`)
      const data = await res.json()
      setBookings(data)
    } catch (err) {
      console.error("Error fetching:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  // 🔹 Create booking
  async function createBooking(payload) {
    try {
      await fetch(`${API_URL}/booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      fetchBookings()
      setShowForm(false)
    } catch (err) {
      console.error("Error creating:", err)
    }
  }

  // 🔹 Update booking
  async function updateBooking(id, payload) {
    try {
      await fetch(`${API_URL}/booking/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      fetchBookings()
      setEditing(null)
      setShowForm(false)
    } catch (err) {
      console.error("Error updating:", err)
    }
  }

  // 🔹 Delete booking
  async function deleteBooking(id) {
    if (!window.confirm("Are you sure to delete this booking?")) return
    try {
      await fetch(`${API_URL}/booking/${id}`, { method: "DELETE" })
      fetchBookings()
    } catch (err) {
      console.error("Error deleting:", err)
    }
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4 text-center">Health Booking System</h2>

      {showForm ? (
        <BookingForm
          initial={editing}
          onCancel={() => { setShowForm(false); setEditing(null) }}
          onCreate={createBooking}
          onUpdate={updateBooking}
        />
      ) : (
        <div className="text-end mb-3">
          <Button onClick={() => setShowForm(true)}>+ New Booking</Button>
        </div>
      )}

      <BookingList
        bookings={bookings}
        loading={loading}
        onEdit={(b) => { setEditing(b); setShowForm(true) }}
        onDelete={deleteBooking}
      />
    </Container>
  )
}
