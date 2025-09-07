import { useEffect, Suspense } from 'react';
import {
  useParams,
  Outlet,
} from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectCamper, selectError, selectLoading } from '../../redux/campersSlice.js';
import { fetchCamperDetails } from '../../redux/campersOps.js';
import TabNavigation from '../../components/TabNavigation/TabNavigation.jsx';
import BookForm from '../../components/BookForm/BookForm.jsx';
import Loader from '../../components/shared/Loader/Loader.jsx';
import ErrorMessage from '../../components/shared/ErrorMessage/ErrorMessage.jsx';
import IcStar from '../../assets/icons/ic-star.jsx';
import IcMap from '../../assets/icons/ic-map.jsx';

const CamperDetailsPage = () => {
  const { camperId } = useParams();
  const dispatch = useDispatch();
  const camper = useSelector(selectCamper);
  const isLoading = useSelector(selectLoading);
  const isError = useSelector(selectError);

  useEffect(() => {
    if (!camperId) return;
    dispatch(fetchCamperDetails({ camperId }));
  }, [camperId, dispatch]);

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <ErrorMessage text="Whoops, something went wrong! Please try again!" />
    );
  if (!camper) return <ErrorMessage text="Camper not found!" />;

  return (
    <div className="w-full max-w-[1440px] mx-auto py-12 px-16">
      <h2 className="text-2xl font-semibold mb-2">{camper.name}</h2>
      <div className="flex gap-4 mb-4">
        <div className="flex gap-1 items-center">
          <IcStar className="fill-rating" />
          <p>{`${camper.rating}(${camper.reviews.length} reviews)`}</p>
        </div>
        <div className="flex gap-1 items-center">
          <IcMap className="fill-main" />
          <p>{camper.location}</p>
        </div>
      </div>
      <p className="text-2xl font-semibold mb-7">&#x20AC;{`${camper.price}.00`}</p>
      <div className="flex gap-12 mb-7">
        {camper.gallery.map(({ original }, index) => (
          <div key={index} className="w-[292px] h-[312px] overflow-hidden rounded-xl relative border border-gray-light">
            <img src={original} alt={camper.name} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
      <p className="text-text mb-[60px]">{camper.description}</p>

      <TabNavigation />

      <div className='grid grid-cols-2 gap-10'>
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
        <BookForm />
      </div>
    </div>
  );
};

export default CamperDetailsPage;
