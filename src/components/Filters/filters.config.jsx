import IcWind from '../../assets/icons/ic-wind.jsx';
import IcShower from '../../assets/icons/ic-shower.jsx';
import IcCup from '../../assets/icons/ic-cup.jsx';
import IcTV from '../../assets/icons/ic-tv.jsx';
import IcRadio from '../../assets/icons/ic-radio.jsx';
import IcFridge from '../../assets/icons/ic-fridge.jsx';
import IcMicrowave from '../../assets/icons/ic-microwave.jsx';
import IcGas from '../../assets/icons/ic-gas.jsx';
import IcWater from '../../assets/icons/ic-water.jsx';
import IcDiagram from '../../assets/icons/ic-diagram.jsx';
import IcAlcove from '../../assets/icons/ic-alcove.jsx';
import IcFull from '../../assets/icons/ic-full.jsx';
import IcVan from '../../assets/icons/ic-van.jsx';

export const vehicleEquipmentConfig = [
  { id: "AC", label: "AC", icon: <IcWind className='fill-main'/> },
  { id: "automatic", label: "Automatic", icon: <IcDiagram className='fill-main'/> },
  { id: "kitchen", label: "Kitchen", icon: <IcCup className='fill-main'/> },
  { id: "TV", label: "TV", icon: <IcTV className='fill-main'/> },
  { id: "bathroom", label: "Bathroom", icon: <IcShower className='fill-main'/> },
  // TODO not implemented in design but provided in the API
  // { id: "radio", label: "Radio", icon: <IcRadio className='fill-main'/> },
  // { id: "refrigerator", label: "Refrigerator", icon: <IcFridge className='fill-main'/> },
  // { id: "microwave", label: "Microwave", icon: <IcMicrowave className='stroke-main'/> },
  // { id: "gas", label: "Gas", icon: <IcGas className='stroke-main'/> },
  // { id: "water", label: "Water", icon: <IcWater className='stroke-main'/> },
];

export const vehicleTypeConfig = [
  { id: "panelTruck", label: "Van", icon: <IcVan className='fill-main'/> },
  { id: "fullyIntegrated", label: "Fully Integrated", icon: <IcFull className='fill-main'/> },
  { id: "alcove", label: "Alcove", icon: <IcAlcove className='fill-main'/> },
];
