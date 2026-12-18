import DeliveryDashboard from './features/deliveries/DeliveryDashboard';
import './App.css'
import Deliveries from './data/deliveries';

function App() {


  return (
    <>
       <DeliveryDashboard deliveries={Deliveries} />
    </>
  )
}

export default App
