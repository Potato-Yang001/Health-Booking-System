import { Table, Button, Spinner } from 'react-bootstrap'

export default function BookingList({ bookings, loading, onEdit, onDelete }) {
    if (loading) return <div className="text-center py-4"><Spinner animation="border" /></div>


    if (!bookings || bookings.length === 0) return <div className="p-3">No bookings yet.</div>


    return (
        <Table bordered hover responsive>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Description</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {bookings.map(b => (
                    <tr key={b.id}>
                        <td>{b.id}</td>
                        <td>{b.name}</td>
                        <td>{b.date}</td>
                        <td>{b.time}</td>
                        <td style={{ maxWidth: 240, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.description}</td>
                        <td>
                            <Button size="sm" className="me-2" onClick={() => onEdit(b)}>Edit</Button>
                            <Button size="sm" variant="danger" onClick={() => onDelete(b.id)}>Delete</Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    )
}