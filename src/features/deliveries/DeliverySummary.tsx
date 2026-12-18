import type { Delivery } from '../../types/delivery';
import StatCard from '../../components/statCard';

interface DeliverySummaryProps {
    deliveries:readonly Delivery[];
}

export default function DeliverySummary({ deliveries }: DeliverySummaryProps) {
  
    const inTransitCount = deliveries.filter(
        (delivery) => delivery.status === 'In Transit'
    ).length;
    const TotalDeliveries = deliveries.length;
    const delayedCount = deliveries.filter(
        (delivery) => delivery.status === 'Delayed'
    ).length;
    const totalGallons = deliveries.reduce(
        (total, delivery) => total + delivery.gallons,
        0
    );

    return (
        <div>
            <h1>FuelFlow Dashboard</h1>
             <div>
            <StatCard title="Total deliveries" value={TotalDeliveries} />
            <StatCard title="In Transit" value={inTransitCount} />
            <StatCard title="Delayed" value={delayedCount} />
            <StatCard title="Total Gallons" value={totalGallons} />
        </div></div>
       
    );
}
