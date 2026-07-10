import React from 'react';

import QuickActionModal from './QuickActionModal/QuickActionModal.jsx';
import ProfileEditModal from './ProfileEditModal/ProfileEditModal.jsx';
import DocumentViewModal from './DocumentViewModal/DocumentViewModal.jsx';
import AddDocumentModal from './AddDocumentModal/AddDocumentModal.jsx';
import EditDocumentModal from './EditDocumentModal/EditDocumentModal.jsx';
import BookFlightModal from './BookFlightModal/BookFlightModal.jsx';
import BookAccommodationModal from './BookAccommodationModal/BookAccommodationModal.jsx';
import AddFundsModal from './AddFundsModal/AddFundsModal.jsx';
import AddAccountModal from './AddAccountModal/AddAccountModal.jsx';
import BuyAirtimeModal from './BuyAirtimeModal/BuyAirtimeModal.jsx';
import BuyElectricityModal from './BuyElectricityModal/BuyElectricityModal.jsx';
import BuyVoucherModal from './BuyVoucherModal/BuyVoucherModal.jsx';
import PayAccountModal from './PayAccountModal/PayAccountModal.jsx';
import AddSubModal from './AddSubModal/AddSubModal.jsx';
import PostJobModal from './PostJobModal/PostJobModal.jsx';
import FindGigModal from './FindGigModal/FindGigModal.jsx';
import ApplyUniversityModal from './ApplyUniversityModal/ApplyUniversityModal.jsx';
import ListHousingModal from './ListHousingModal/ListHousingModal.jsx';
import SearchHousingModal from './SearchHousingModal/SearchHousingModal.jsx';
import HousingDetailModal from './HousingDetailModal/HousingDetailModal.jsx';
import EditHousingModal from './EditHousingModal/EditHousingModal.jsx';
import EditWorkModal from './EditWorkModal/EditWorkModal.jsx';
import EditEducationModal from './EditEducationModal/EditEducationModal.jsx';

export default function ModalHost() {
  return (
    <>
      <QuickActionModal />
      <ProfileEditModal />
      <DocumentViewModal />
      <AddDocumentModal />
      <EditDocumentModal />
      <BookFlightModal />
      <BookAccommodationModal />
      <AddFundsModal />
      <AddAccountModal />
      <BuyAirtimeModal />
      <BuyElectricityModal />
      <BuyVoucherModal />
      <PayAccountModal />
      <AddSubModal />
      <PostJobModal />
      <FindGigModal />
      <ApplyUniversityModal />
      <ListHousingModal />
      <SearchHousingModal />
      <HousingDetailModal />
      <EditHousingModal />
      <EditWorkModal />
      <EditEducationModal />
    </>
  );
}
