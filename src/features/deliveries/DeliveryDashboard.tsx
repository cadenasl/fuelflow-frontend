
import DeliverySummary from './DeliverySummary';
import type { Delivery } from '../../types/delivery';
import DeliveryTable from './DeliveryTable';
 interface DeliveryDashboardProps {
     deliveries: Delivery[];
 }
const DeliveryDashboard = ({ deliveries }: DeliveryDashboardProps) => {
    return (
        <main>
            <DeliverySummary deliveries={deliveries} />
            <DeliveryTable deliveries={deliveries} />
        </main>
    );
}
export default DeliveryDashboard;