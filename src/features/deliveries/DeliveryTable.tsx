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
            <tbody>
                {deliveries.map((delivery) => (
                    <DeliveryRow key={delivery.id} delivery={delivery} />
                ))}
            </tbody>
        </table>
    );
}

export default DeliveryTable;