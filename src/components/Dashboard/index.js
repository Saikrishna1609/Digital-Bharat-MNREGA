import React, { useState, useEffect } from 'react'
import Papa from 'papaparse'
import SummaryCards from '../SummaryCards'
import './index.css'

const translations = {
  en: {
    heading: 'Telangana MGNREGA Dashboard',
    districtLabel: 'District',
    languageLabel: 'Language',
  },
  te: {
    heading: 'తెలంగాణ MGNREGA డాష్‌బోర్డ్',
    districtLabel: 'జిల్లా',
    languageLabel: 'భాష',
  },
}

const Dashboard = () => {
  const [data, setData] = useState([])
  const [selectedDistrict, setSelectedDistrict] = useState('')
  const [language, setLanguage] = useState('en')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Papa.parse('/data.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: results => {
        const filtered = results.data.filter(d => d.district_name)
        setData(filtered)
        setSelectedDistrict(filtered[0]?.district_name || '')
        setLoading(false)
      },
    })
  }, [])

  if (loading) return <p className="loading">Loading data...</p>

  const t = translations[language]

  const handleSelectDistrict = e => setSelectedDistrict(e.target.value)
  const handleLanguageChange = e => setLanguage(e.target.value)

  const selected = data.find(d => d.district_name === selectedDistrict)

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">{t.heading}</h1>

      <div className="selector-container">
        <div>
          <label htmlFor="district">{t.districtLabel}: </label>
          <select id="district" value={selectedDistrict} onChange={handleSelectDistrict}>
            {data.map(d => (
              <option key={d.district_name} value={d.district_name}>
                {d.district_name}
              </option>
            ))}
          </select>
        </div>

        <div className="language-select">
          <label htmlFor="language">{t.languageLabel}: </label>
          <select id="language" value={language} onChange={handleLanguageChange}>
            <option value="en">English</option>
            <option value="te">తెలుగు</option>
          </select>
        </div>
      </div>

      {selected && (
        <SummaryCards selected={selected} allData={data} language={language} />
      )}
    </div>
  )
}

export default Dashboard

