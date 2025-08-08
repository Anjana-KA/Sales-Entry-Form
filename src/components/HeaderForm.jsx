import React, { useState } from 'react';

function HeaderForm() {
  const [formData, setFormData] = useState({
    vr_no: '',
    vr_date: new Date().toISOString().split('T')[0],
    ac_name: '',
    status: 'A',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <h2>Header Section</h2>
      <label>
        VR No:
        <input name="vr_no" value={formData.vr_no} onChange={handleChange} />
      </label><br /><br />

      <label>
        Date:
        <input type="date" name="vr_date" value={formData.vr_date} onChange={handleChange} />
      </label><br /><br />

      <label>
        Account Name:
        <input name="ac_name" value={formData.ac_name} onChange={handleChange} />
      </label><br /><br />

      <label>
        Status:
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="A">Active</option>
          <option value="I">Inactive</option>
        </select>
      </label>
    </div>
  );
}

export default HeaderForm;
