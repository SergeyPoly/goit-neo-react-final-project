import { useSelector } from 'react-redux';
import Tag from '../shared/Tag/Tag.jsx';
import { selectCamper } from '../../redux/campersSlice.js';
import IcDiagram from '../../assets/icons/ic-diagram.jsx';
import IcPetrol from '../../assets/icons/ic-petrol.jsx';
import IcWind from '../../assets/icons/ic-wind.jsx';
import IcShower from '../../assets/icons/ic-shower.jsx';
import IcCup from '../../assets/icons/ic-cup.jsx';
import IcTV from '../../assets/icons/ic-tv.jsx';
import IcRadio from '../../assets/icons/ic-radio.jsx';
import IcFridge from '../../assets/icons/ic-fridge.jsx';
import IcMicrowave from '../../assets/icons/ic-microwave.jsx';
import IcGas from '../../assets/icons/ic-gas.jsx';
import IcWater from '../../assets/icons/ic-water.jsx';

const Features = () => {
  const camper = useSelector(selectCamper);

  return (
    <div className='bg-inputs py-11 px-[52px] rounded-xl'>
      <div className="flex flex-wrap gap-2 mb-[100px] overflow-hidden">
        <Tag label={camper.transmission} icon={<IcDiagram className="fill-main" />} />
        <Tag label={camper.engine} icon={<IcPetrol className="fill-main" />} />
        {camper.AC && <Tag label="AC" icon={<IcWind className="fill-main" />} />}
        {camper.bathroom && <Tag label="bathroom" icon={<IcShower className="fill-main" />} />}
        {camper.kitchen && <Tag label="kitchen" icon={<IcCup className="fill-main" />} />}
        {camper.TV && <Tag label="TV" icon={<IcTV width={20} height={20} className="fill-main" />} />}
        {camper.radio && <Tag label="radio" icon={<IcRadio className="fill-main" />} />}
        {camper.refrigerator && <Tag label="refrigerator" icon={<IcFridge className="fill-main" />} />}
        {camper.microwave && <Tag label="microwave" icon={<IcMicrowave className="stroke-main" />} />}
        {camper.gas && <Tag label="gas" icon={<IcGas className="stroke-main" />} />}
        {camper.water && <Tag label="water" icon={<IcWater className="stroke-main" />} />}
      </div>
      <h3 className='font-semibold text-xl mb-6'>Vehicle details</h3>
      <hr className='text-gray-light mb-6'/>
      <div className='flex justify-between mb-4'>
        <p>Form</p>
        <p className='capitalize'>{camper.form}</p>
      </div>
      <div className='flex justify-between mb-4'>
        <p>Width</p>
        <p>{camper.width}</p>
      </div>
      <div className='flex justify-between mb-4'>
        <p>Height</p>
        <p>{camper.height}</p>
      </div>
      <div className='flex justify-between mb-4'>
        <p>Tank</p>
        <p>{camper.tank}</p>
      </div>
      <div className='flex justify-between'>
        <p>Consumption</p>
        <p>{camper.consumption}</p>
      </div>
    </div>
  );
};

export default Features;
