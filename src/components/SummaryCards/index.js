import React from 'react'
import './index.css'

const SummaryCards = ({ selected, allData, language }) => {
  const toNum = v => (isNaN(parseFloat(v)) ? 0 : parseFloat(v))

  const avg = key =>
    allData.reduce((sum, d) => sum + toNum(d[key]), 0) / allData.length

  const compareText = (value, avgVal, lang) => {
    if (!avgVal || isNaN(value)) return lang === 'te' ? 'N/A' : 'N/A'
    if (value > avgVal * 1.05)
      return lang === 'te' ? '↑ సగటు కంటే మెరుగ్గా' : '↑ above average'
    if (value < avgVal * 0.95)
      return lang === 'te' ? '↓ సగటు కంటే తక్కువగా' : '↓ below average'
    return lang === 'te' ? '→ రాష్ట్ర సగటుతో సమంగా' : '→ on par'
  }

  const metrics = {
    en: [
      { key: 'Total_Individuals_Worked', label: 'Employment Generated', unit: '' },
      { key: 'Total_Households_Worked', label: 'Households Worked', unit: '' },
      {
        key: 'Average_days_of_employment_provided_per_Household',
        label: 'Avg. Days per Household',
        unit: 'days',
      },
      { key: 'Total_Exp', label: 'Total Expenditure', unit: '₹ Cr' },
      { key: 'Women_Persondays', label: 'Women Participation', unit: '' },
    ],
    te: [
      { key: 'Total_Individuals_Worked', label: 'ఉద్యోగాలు సృష్టించబడ్డాయి', unit: '' },
      { key: 'Total_Households_Worked', label: 'పని చేసిన గృహాలు', unit: '' },
      {
        key: 'Average_days_of_employment_provided_per_Household',
        label: 'ప్రతి గృహానికి సగటు పని రోజులు',
        unit: 'రోజులు',
      },
      { key: 'Total_Exp', label: 'మొత్తం వ్యయం', unit: '₹ కోట్లు' },
      { key: 'Women_Persondays', label: 'మహిళల పాల్గొనడం', unit: '' },
    ],
  }

  return (
    <div className="summary-cards">
      {metrics[language].map(({ key, label, unit }) => {
        const value = toNum(selected[key])
        const avgVal = avg(key)
        const compare = compareText(value, avgVal, language)

        return (
          <div className="summary-card" key={key}>
            <h3>{label}</h3>
            <p className="metric-value">
              {value ? `${value.toLocaleString()} ${unit}` : 'N/A'}
            </p>
            <p className="comparison-text">{compare}</p>
          </div>
        )
      })}
    </div>
  )
}

export default SummaryCards

