import { useDispatch, useSelector } from 'react-redux';
import clsx from 'clsx';
import {
  selectLocation,
  selectVehicleEquipment,
  selectVehicleType,
  setLocation, setVehicleType,
  toggleVehicleEquipment,
} from '../../redux/filtersSlice.js';
import { vehicleEquipmentConfig, vehicleTypeConfig } from './filters.config.jsx';
import { fetchCampers } from '../../redux/campersOps.js';
import FilterButton from '../shared/FilterButton/FilterButton.jsx';
import Button from '../shared/Button/Button.jsx';
import IcMap from '../../assets/icons/ic-map.jsx';

const Filters = () => {
  const location = useSelector(selectLocation);
  const vehicleType = useSelector(selectVehicleType);
  const vehicleEquipment = useSelector(selectVehicleEquipment);
  const dispatch = useDispatch();

  const handleLocationChange = (e) => {
    dispatch(setLocation(e.target.value));
  };

  return (
    <div className="w-[360px]">
      <label htmlFor="location" className="text-gray">Location</label>
      <div className="relative mb-10">
        <input
          id="location"
          className="bg-inputs h-[56px] p-[18px] pl-[46px] rounded-xl outline-none w-full"
          type="text"
          placeholder="City"
          value={location}
          onChange={handleLocationChange}
        />
        <IcMap
          className={clsx('absolute top-1/2 -translate-y-1/2 left-[18px]', location.length ? 'fill-main' : 'fill-gray')} />
      </div>
      <p className="text-text mb-8">Filters</p>
      <p className="font-semibold text-xl mb-6">Vehicle equipment</p>
      <hr className="text-gray-light mb-6" />
      <div className="grid grid-cols-3 gap-x-3 gap-y-2 mb-8">
        {vehicleEquipmentConfig.map(({ id, label, icon }) => (
          <FilterButton
            key={id}
            label={label}
            icon={icon}
            isActive={vehicleEquipment[id]}
            onClick={() => dispatch(toggleVehicleEquipment(id))}
          />
        ))}
      </div>

      <p className="font-semibold text-xl mb-6">Vehicle type</p>
      <hr className="text-gray-light mb-6" />
      <div className="grid grid-cols-3 gap-x-3 gap-y-2 mb-8">
        {vehicleTypeConfig.map(({ id, label, icon }) => (
          <FilterButton
            key={id}
            label={label}
            icon={icon}
            isActive={vehicleType === id}
            onClick={() => dispatch(setVehicleType(id))}
          />
        ))}
      </div>
      <Button label="Search" className="w-[166px]" onClick={() => dispatch(fetchCampers({ loadMoreType: false }))} />
    </div>

  );
};

export default Filters;
