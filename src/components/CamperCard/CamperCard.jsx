import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import clsx from 'clsx';
import { selectIsFavorite, toggleFavorite } from '../../redux/favoritesSlice.js';
import Tag from '../shared/Tag/Tag.jsx';
import Button from '../shared/Button/Button.jsx';
import IcHeart from '../../assets/icons/ic-heart.jsx';
import IcStar from '../../assets/icons/ic-star.jsx';
import IcMap from '../../assets/icons/ic-map.jsx';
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
import IcPetrol from '../../assets/icons/ic-petrol.jsx';

const CamperCard = ({ id, name, src, price, rating, reviews, location, description, features }) => {
  const dispatch = useDispatch();
  const isFavorite = useSelector((state) => selectIsFavorite(state, id));

  return (
    <div className="p-6 border border-gray-light rounded-[20px] flex gap-6">
      <div className="w-[299px] h-[320px] overflow-hidden rounded-xl">
        <img src={src} alt={name} className='className="w-full h-full object-cover' />
      </div>
      <div className="flex-1">
        <div className="flex justify-between mb-2">
          <h2 className="text-2xl font-semibold">{name}</h2>
          <div className="flex justify-end gap-3 items-center">
            <p className="text-2xl font-semibold">&#x20AC;{`${price}.00`}</p>
            <IcHeart className={clsx('cursor-pointer', isFavorite ? 'fill-button' : 'fill-main')}
                     onClick={() => dispatch(toggleFavorite(id))} />
          </div>
        </div>
        <div className="flex gap-4 mb-6">
          <div className="flex gap-1 items-center">
            <IcStar className="fill-rating" />
            <p>{`${rating}(${reviews} reviews)`}</p>
          </div>
          <div className="flex gap-1 items-center">
            <IcMap className="fill-main" />
            <p>{location}</p>
          </div>
        </div>
        <p className="text-text mb-6 line-clamp-1">{description}</p>
        <div className="flex flex-wrap gap-2 mb-6 max-h-[104px] overflow-hidden">
          <Tag label={features.transmission} icon={<IcDiagram className="fill-main" />} />
          <Tag label={features.engine} icon={<IcPetrol className="fill-main" />} />
          {features.AC && <Tag label="AC" icon={<IcWind className="fill-main" />} />}
          {features.bathroom && <Tag label="bathroom" icon={<IcShower className="fill-main" />} />}
          {features.kitchen && <Tag label="kitchen" icon={<IcCup className="fill-main" />} />}
          {features.TV && <Tag label="TV" icon={<IcTV width={20} height={20} className="fill-main" />} />}
          {features.radio && <Tag label="radio" icon={<IcRadio className="fill-main" />} />}
          {features.refrigerator && <Tag label="refrigerator" icon={<IcFridge className="fill-main" />} />}
          {features.microwave && <Tag label="microwave" icon={<IcMicrowave className="stroke-main" />} />}
          {features.gas && <Tag label="gas" icon={<IcGas className="stroke-main" />} />}
          {features.water && <Tag label="water" icon={<IcWater className="stroke-main" />} />}
        </div>
        <Link to={`/catalog/${id}/features`} target="_blank">
          <Button label="Show more" className="w-[166px]" />
        </Link>
      </div>
    </div>
  );
};

export default CamperCard;
