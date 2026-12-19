import type { Delivery } from '../../types/delivery';
import { DeliveryRow } from './DeliveryRow';

interface DeliveryTableProps {
    deliveries: Delivery[];
}

const DeliveryTable = ({ deliveries }: DeliveryTableProps) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Driver</th>
                    <th>Fuel</th>
                    <th>Gallons</th>
                    <th>Destination</th>
                    <th>Status</th>
                </tr>
            </thead>
             {deliveries.length === 0 ? (
        <tr>
            <td colSpan={6}>No deliveries found.</td>
        </tr>
    ) : (
        deliveries.map((delivery) => (
            <DeliveryRow
                key={delivery.id}
                delivery={delivery}
            />
        ))
    )}
        </table>
    );
}

export default DeliveryTable;