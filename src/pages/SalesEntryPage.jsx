import React from 'react';
import HeaderForm from '../components/HeaderForm';
import DetailForm from '../components/DetailForm';

function SalesEntryPage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Sales Entry</h1>
      <HeaderForm />
      <hr />
      <DetailForm />
    </div>
  );
}

export default SalesEntryPage;
