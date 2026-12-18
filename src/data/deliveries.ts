import type { Delivery } from '../types/delivery';

const Deliveries: Delivery[] = [
    {
        id: 'DEL-001',
        driver: 'James Wilson',
        fuelType: 'Diesel',
        gallons: 8400,
        destination: 'Chicago',
        status: 'In Transit'
    },
    {
        id: 'DEL-002',
        driver: 'Maria Garcia',
        fuelType: 'Gasoline',
        gallons: 9200,
        destination: 'Milwaukee',
        status: 'Scheduled'
    },
    {
        id: 'DEL-003',
        driver: 'Robert Smith',
        fuelType: 'Diesel',
        gallons: 7500,
        destination: 'Madison',
        status: 'Delayed'
    },
    {
        id: 'DEL-004',
        driver: 'David Lee',
        fuelType: 'Gasoline',
        gallons: 6000,
        destination: 'Kenosha',
        status: 'Delivered'
    },
    {
        id: 'DEL-005',
        driver: 'Carlos Martinez',
        fuelType: 'Diesel',
        gallons: 8200,
        destination: 'Rockford',
        status: 'In Transit'
    }
];

export default Deliveries;