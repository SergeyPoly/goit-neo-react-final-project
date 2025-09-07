import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCampers } from '../../redux/campersOps.js';
import CampersList from '../../components/CampersList/CampersList.jsx';
import Filters from '../../components/Filters/Filters.jsx';

const CatalogPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCampers({ loadMoreType: false }));
  }, [dispatch]);

  return (
    <div className="w-full max-w-[1440px] mx-auto py-12 px-16 flex gap-16">
      <Filters />
      <div className="flex-1">
        <CampersList />
      </div>
    </div>
  );
};

export default CatalogPage;
