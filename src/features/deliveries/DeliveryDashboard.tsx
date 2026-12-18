import { Deliveries } from '../../data/deliveries';
import { DeliverySummary } from './DeliverySummary';
import { DeliveryTable } from './DeliveryTable';

export function DeliveryDashboard() {
    return (
        <main>
            <DeliverySummary deliveries={Deliveries} />
            <DeliveryTable deliveries={Deliveries} />
        </main>
    );
}
