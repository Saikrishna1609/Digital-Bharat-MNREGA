import React from 'react'
import './index.css'

const DistrictCard = ({ item }) => {
  const {
    district_name,
    Total_Individuals_Worked,
    Total_Households_Worked,
    Average_days_of_employment_provided_per_Household,
    Women_Persondays,
    Total_Exp,
    Total_No_of_Active_Workers,
  } = item

  const womenParticipation =
    parseFloat(Total_Individuals_Worked) > 0 && parseFloat(Women_Persondays) > 0
      ? ((parseFloat(Women_Persondays) / parseFloat(Total_Individuals_Worked)) * 100).toFixed(2)
      : 'N/A'

  return (
    <div className="district-card">
      <h2 className="district-name">{district_name}</h2>
      <p><strong>Employment Generated:</strong> {Total_Individuals_Worked || 'N/A'}</p>
      <p><strong>Households Worked:</strong> {Total_Households_Worked || 'N/A'}</p>
      <p><strong>Avg. Days per Household:</strong> {Average_days_of_employment_provided_per_Household || 'N/A'}</p>
      <p><strong>Active Workers:</strong> {Total_No_of_Active_Workers || 'N/A'}</p>
      <p><strong>Total Expenditure:</strong> ₹{Total_Exp || 'N/A'}</p>
      <p><strong>Women Participation:</strong> {womenParticipation !== 'N/A' ? `${womenParticipation}%` : 'N/A'}</p>
    </div>
  )
}

export default DistrictCard

