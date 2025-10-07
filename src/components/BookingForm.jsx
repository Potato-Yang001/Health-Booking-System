import { useState, useEffect } from "react";
import { Form, Button } from 'react-bootstrap'

export default function BookingForm({ initial, onCancel, onCreate, onUpdate }) {
    const [name, setName] = useState("")
    const [date, setDate] = useState("")
    const [time, setTime] = useState("")
    const [description, setDescription] = useState("")
    const [phone_number, setPhoneNumber] = useState("")
    const [email, setEmail] = useState("")
    const [user_id, setUserId] = useState("")

    useEffect(() => {
        if (initial) {
            setName(initial.name || '')
            setDate(initial.date || '')
            setTime(initial.time || '')
            setDescription(initial.description || '')
            setPhoneNumber(initial.phone_number || '')
            setEmail(initial.email || '')
            setUserId(initial.user_id || '')
        } else {
            setName('')
            setDate('')
            setTime('')
            setDescription('')
            setPhoneNumber('')
            setEmail('')
            setUserId('')
        }
    }, [initial])


    const submit = (e) => {
        e.preventDefault()
        if (!name || !date || !time) {
            alert('Please enter name, date and time')
            return
        }
        const payload = { name, date, time, description, phone_number, email, user_id }
        if (initial && initial.id) onUpdate(initial.id, payload)
        else onCreate(payload)
    }


    return (
        <Form onSubmit={submit}>
            <Form.Group className="mb-2">
                <Form.Label>Name</Form.Label>
                <Form.Control value={name} onChange={e => setName(e.target.value)} placeholder="Patient name" />
            </Form.Group>


            <Form.Group className="mb-2">
                <Form.Label>Date (string)</Form.Label>
                <Form.Control value={date} onChange={e => setDate(e.target.value)} placeholder="YYYY-MM-DD or any text" />
            </Form.Group>


            <Form.Group className="mb-2">
                <Form.Label>Time (string)</Form.Label>
                <Form.Control value={time} onChange={e => setTime(e.target.value)} placeholder="HH:MM or any text" />
            </Form.Group>


            <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control as="textarea" rows={3} value={description} onChange={e => setDescription(e.target.value)} />
            </Form.Group>


            <Form.Group className="mb-2">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control value={phone_number} onChange={e => setPhoneNumber(e.target.value)} placeholder="012-3456789" />
            </Form.Group>


            <Form.Group className="mb-2">
                <Form.Label>Email</Form.Label>
                <Form.Control value={email} onChange={e => setEmail(e.target.value)} placeholder="example@mail.com" />
            </Form.Group>


            <Form.Group className="mb-3">
                <Form.Label>User ID</Form.Label>
                <Form.Control value={user_id} onChange={e => setUserId(e.target.value)} placeholder="guest" />
            </Form.Group>


            <div className="text-end">
                <Button variant="secondary" onClick={onCancel} className="me-2">Cancel</Button>
                <Button type="submit">{initial ? 'Update' : 'Create'}</Button>
            </div>
        </Form>
    )
}