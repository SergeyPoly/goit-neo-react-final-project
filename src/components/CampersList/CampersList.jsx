import { useDispatch, useSelector } from 'react-redux';
import { selectCampers, selectLoading, selectTotal } from '../../redux/campersSlice.js';
import CamperCard from '../CamperCard/CamperCard.jsx';
import Loader from '../shared/Loader/Loader.jsx';
import Button from '../shared/Button/Button.jsx';
import { fetchCampers } from '../../redux/campersOps.js';

const CampersList = () => {
  const dispatch = useDispatch();
  const filteredCampers = useSelector(selectCampers);
  const total = useSelector(selectTotal);
  const isLoading = useSelector(selectLoading);

  const contactCards = filteredCampers.map(({
                                              id,
                                              name,
                                              gallery,
                                              price,
                                              rating,
                                              reviews,
                                              location,
                                              description,
                                              AC,
                                              bathroom,
                                              kitchen,
                                              TV,
                                              radio,
                                              refrigerator,
                                              microwave,
                                              gas,
                                              water,
                                              transmission,
                                              engine,
                                            }) => (
    <li key={id}>
      <CamperCard
        id={id}
        src={gallery[0].original}
        name={name}
        price={price}
        rating={rating}
        reviews={reviews.length}
        location={location}
        description={description}
        features={{
          AC, bathroom, kitchen, TV, radio, refrigerator, microwave, gas, water, transmission, engine,
        }}
      />
    </li>
  ));

  return (
    <>
      <ul className="flex flex-col gap-8">{contactCards}</ul>
      {isLoading && <Loader />}
      {total > filteredCampers.length && !isLoading && (
        <Button
          label="Load more"
          styleType="secondary"
          className="w-[145px] block !mt-10 !mx-auto"
          onClick={() => dispatch(fetchCampers({ loadMoreType: true }))} />
      )}
    </>
  );
};

export default CampersList;
