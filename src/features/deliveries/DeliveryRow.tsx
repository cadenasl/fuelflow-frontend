import type { Delivery } from '../../types/delivery';

interface DeliveryRowProps {
    delivery: Delivery;
}

export function DeliveryRow({ delivery }: DeliveryRowProps) {
    return (
        <tr>
            <td>{delivery.id}</td>
            <td>{delivery.driver}</td>
            <td>{delivery.fuelType}</td>
            <td>{delivery.gallons.toLocaleString()}</td>
            <td>{delivery.destination}</td>
            <td>{delivery.status}</td>
        </tr>
    );
}
