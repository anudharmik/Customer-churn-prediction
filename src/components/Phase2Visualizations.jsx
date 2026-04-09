import React, { useState } from 'react';
import {
  PieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';
import { Code2, BarChart2 } from 'lucide-react';

const targetData = [
  { name: 'No Churn (0)', value: 83.2, fill: '#8b5cf6' }, // primary violet variant
  { name: 'Churn (1)', value: 16.8, fill: '#ec4899' },    // secondary pink
];

// Simulated KDE distribution for tenure
const tenureData = [
  { month: '0', churn: 85, noChurn: 15 },
  { month: '10', churn: 45, noChurn: 30 },
  { month: '20', churn: 25, noChurn: 40 },
  { month: '30', churn: 15, noChurn: 45 },
  { month: '40', churn: 10, noChurn: 50 },
  { month: '50', churn: 8, noChurn: 60 },
  { month: '60', churn: 5, noChurn: 75 },
  { month: '70', churn: 2, noChurn: 90 },
];

const contractData = [
  { name: 'Month-to-month', NoChurn: 2220, Churn: 1655 },
  { name: 'One year', NoChurn: 1307, Churn: 166 },
  { name: 'Two year', NoChurn: 1647, Churn: 48 },
];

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
        <p style={{ margin: 0, marginBottom: '5px', fontWeight: 'bold' }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ margin: 0, color: entry.color || entry.fill }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const pythonCodeTarget = `import seaborn as sns
import matplotlib.pyplot as plt

plt.figure(figsize=(8, 5))
sns.countplot(x='Churn', data=df, palette='Purples')
plt.title('Target Variable Distribution (Churn vs No Churn)')
plt.show()

# Observe: Classes are imbalanced (~16.8% Churn)`;

const pythonCodeTenure = `plt.figure(figsize=(10, 6))
sns.kdeplot(df[df['Churn']==0]['tenure'], color='purple', shade=True, label='No Churn')
sns.kdeplot(df[df['Churn']==1]['tenure'], color='pink', shade=True, label='Churn')
plt.title('Tenure Distribution by Churn Status')
plt.legend()
plt.show()`;

const pythonCodeContract = `plt.figure(figsize=(10, 6))
sns.countplot(x='Contract', hue='Churn', data=df, palette='Set2')
plt.title('Churn Rate by Contract Type')
plt.show()

# Observe: Month-to-month contracts have the highest churn`;

const Phase2Visualizations = () => {
  const [activeTab, setActiveTab] = useState('target');

  return (
    <div className="phase2-visualizations" onClick={(e) => e.stopPropagation()}>
      <div className="viz-tabs">
        <button 
          className={activeTab === 'target' ? 'active' : ''} 
          onClick={() => setActiveTab('target')}
        >
          <BarChart2 size={16} /> Target Dist.
        </button>
        <button 
          className={activeTab === 'tenure' ? 'active' : ''} 
          onClick={() => setActiveTab('tenure')}
        >
          <BarChart2 size={16} /> Tenure KDE
        </button>
        <button 
          className={activeTab === 'contract' ? 'active' : ''} 
          onClick={() => setActiveTab('contract')}
        >
          <BarChart2 size={16} /> Contracts
        </button>
      </div>

      <div className="viz-content glass-panel">
        
        {/* CHART 1: TARGET DIST */}
        {activeTab === 'target' && (
          <div className="viz-layout">
            <div className="chart-container">
              <h4 style={{textAlign: 'center', marginBottom: '1rem'}}>Target Variable Distribution</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={targetData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {targetData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <p style={{textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-text-muted)'}}>
                Shows significant class imbalance (~16.8% churn rate).
              </p>
            </div>
            <div className="code-container">
              <div className="code-header"><Code2 size={16} /> <span>Python (Seaborn)</span></div>
              <pre><code>{pythonCodeTarget}</code></pre>
            </div>
          </div>
        )}

        {/* CHART 2: TENURE KDE */}
        {activeTab === 'tenure' && (
          <div className="viz-layout">
            <div className="chart-container">
              <h4 style={{textAlign: 'center', marginBottom: '1rem'}}>Tenure Distribution (KDE)</h4>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={tenureData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorNoChurn" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorChurn" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" />
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="noChurn" name="No Churn" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorNoChurn)" />
                  <Area type="monotone" dataKey="churn" name="Churn" stroke="#ec4899" fillOpacity={1} fill="url(#colorChurn)" />
                </AreaChart>
              </ResponsiveContainer>
              <p style={{textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: '1rem'}}>
                Newer customers (low tenure) have a drastically sharper churn spike.
              </p>
            </div>
            <div className="code-container">
              <div className="code-header"><Code2 size={16} /> <span>Python (Seaborn)</span></div>
              <pre><code>{pythonCodeTenure}</code></pre>
            </div>
          </div>
        )}

        {/* CHART 3: CONTRACTS */}
        {activeTab === 'contract' && (
          <div className="viz-layout">
            <div className="chart-container">
              <h4 style={{textAlign: 'center', marginBottom: '1rem'}}>Churn Rate by Contract Type</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={contractData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ paddingTop: '10px' }} />
                  <Bar dataKey="NoChurn" name="No Churn" stackId="a" fill="#8b5cf6" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="Churn" name="Churn" stackId="a" fill="#ec4899" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <p style={{textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: '0.5rem'}}>
                Month-to-month contracts lack lock-in and experience the vast majority of churn.
              </p>
            </div>
            <div className="code-container">
              <div className="code-header"><Code2 size={16} /> <span>Python (Seaborn)</span></div>
              <pre><code>{pythonCodeContract}</code></pre>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Phase2Visualizations;
