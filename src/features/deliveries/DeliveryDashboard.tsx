
import DeliverySummary from './DeliverySummary';
import type { Delivery } from '../../types/delivery';
 interface DeliveryDashboardProps {
     deliveries: Delivery[];
 }
const DeliveryDashboard = ({ deliveries }: DeliveryDashboardProps) => {
    return (
        <main>
            <DeliverySummary deliveries={deliveries} />
        </main>
    );
}
export default DeliveryDashboard;