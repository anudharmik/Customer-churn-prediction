import React, { useState } from 'react';
import {
  PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from 'recharts';
import { Users, Activity, Filter, Download } from 'lucide-react';

const COLORS = ['#8b5cf6', '#ec4899']; // Violet, Pink

// Mock Data
const revenueData = [
  { name: 'Active Revenue', value: 450000, fill: '#8b5cf6' },
  { name: 'Revenue Lost (Churn)', value: 120000, fill: '#ec4899' }
];

const monthlyTrendData = [
  { month: 'Jan', churnRate: 12 },
  { month: 'Feb', churnRate: 14 },
  { month: 'Mar', churnRate: 15 },
  { month: 'Apr', churnRate: 13 },
  { month: 'May', churnRate: 16 },
  { month: 'Jun', churnRate: 16.8 }, // Current peak
];

const Dashboard = () => {
  const [filterAge, setFilterAge] = useState('All');
  const [filterRegion, setFilterRegion] = useState('All');
  const [filterSub, setFilterSub] = useState('All');

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: 'rgba(22, 10, 34, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '10px',
          borderRadius: '8px',
          color: '#fff'
        }}>
          <p style={{ margin: 0, fontWeight: 'bold' }}>{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ margin: 0, color: entry.color || entry.fill }}>
              {entry.name}: {entry.name.includes('Revenue') ? '$' : ''}{entry.value.toLocaleString()}{entry.name.includes('Rate') ? '%' : ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="dashboard-container">
      
      {/* Filters and Actions */}
      <div className="filters-container glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap', flex: 1 }}>
          <div className="filter-header" style={{ marginBottom: 0 }}>
            <Filter size={18} /> <span>Global Filters</span>
          </div>
          <div className="filter-dropdowns" style={{ marginBottom: 0 }}>
            <select value={filterAge} onChange={(e) => setFilterAge(e.target.value)}>
              <option value="All">All Ages</option>
              <option value="18-35">18-35 yrs</option>
              <option value="36-55">36-55 yrs</option>
              <option value="55+">55+ yrs</option>
            </select>

            <select value={filterRegion} onChange={(e) => setFilterRegion(e.target.value)}>
              <option value="All">All Regions</option>
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="Asia Pacific">Asia Pacific</option>
            </select>

            <select value={filterSub} onChange={(e) => setFilterSub(e.target.value)}>
              <option value="All">All Contracts</option>
              <option value="Month-to-month">Month-to-month</option>
              <option value="Annual">Annual</option>
            </select>
          </div>
        </div>
        
        <div>
          <a
            href="/ecommerce_churn_workflow.ipynb"
            download="ecommerce_churn_workflow.ipynb"
            style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
              backgroundColor: '#8b5cf6', color: '#ffffff', borderRadius: '8px',
              textDecoration: 'none', fontWeight: 'bold', fontSize: '14px',
              transition: 'background-color 0.2s ease', border: '1px solid rgba(255,255,255,0.1)'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#7c3aed'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#8b5cf6'}
          >
            <Download size={18} />
            <span>Download Colab Notebook</span>
          </a>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Pie Chart */}
        <div className="dash-card glass-panel">
          <h3 style={{textAlign: 'center', marginBottom: '1rem'}}>Active vs Churned Users (By Revenue)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={revenueData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
              >
                {revenueData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <RechartsTooltip content={<CustomTooltip />} />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="dash-card glass-panel">
           <h3 style={{textAlign: 'center', marginBottom: '1rem'}}>Monthly Churn Trend</h3>
           <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="month" stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" domain={[0, 25]} />
              <RechartsTooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="churnRate" name="Churn Rate %" stroke="#ec4899" strokeWidth={3} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
