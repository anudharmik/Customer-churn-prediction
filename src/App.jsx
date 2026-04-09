import React, { useState } from 'react';
import './App.css';
import { 
  Users, Activity, MonitorSmartphone, CreditCard, 
  ChevronDown, ChevronUp, CheckCircle, BarChart3, Database,
  Settings, LineChart, Target
} from 'lucide-react';
import Phase2Visualizations from './components/Phase2Visualizations';
import Dashboard from './components/Dashboard';
import PredictionForm from './components/PredictionForm';

const churnFeatures = [
  {
    icon: <Users size={28} />,
    title: 'Tenure',
    desc: 'The most critical signal. Shorter tenure drastically increases the probability of churn.'
  },
  {
    icon: <Activity size={28} />,
    title: 'Complaints',
    desc: 'Customers who have logged complaints in the last 30 days are at a very high risk.'
  },
  {
    icon: <MonitorSmartphone size={28} />,
    title: 'App / Devices',
    desc: 'Low engagement metrics, such as few registered devices or long periods of inactivity.'
  },
  {
    icon: <CreditCard size={28} />,
    title: 'Payment Method',
    desc: 'Cash on Delivery (COD) users tend to churn significantly higher than Credit Card users.'
  }
];

const workflowPhases = [
  {
    id: 1,
    title: 'Loading & Auditing',
    subtitle: 'Phase 1',
    description: 'Import data and perform initial inspection to understand structure and find anomalies.',
    details: (
      <>
        <ul>
          <li>Use <code>pd.read_excel("data.xlsx", sheet_name="E Comm")</code></li>
          <li>Check shapes, data types, and initial missing value counts</li>
          <li>Identify target variable (<code>Churn</code>) and unique ID</li>
        </ul>
      </>
    )
  },
  {
    id: 2,
    title: 'Exploratory Data Analysis (EDA)',
    subtitle: 'Phase 2',
    description: 'Uncover patterns and visually analyze the relationship of features with churn.',
    details: (
      <>
        <ul>
          <li>Calculate Churn Rate (16.8%)</li>
          <li>Visualize categorical vs target (e.g., Tenure distributions, Marital Status)</li>
          <li>Create correlation heatmaps to drop redundant features</li>
        </ul>
        <Phase2Visualizations />
      </>
    )
  },
  {
    id: 3,
    title: 'Data Preprocessing',
    subtitle: 'Phase 3',
    description: 'Clean data by handling nulls, outliers, and preparing for modeling.',
    details: (
      <>
        <ul>
          <li>Impute missing values using column medians instead of means</li>
          <li>Handle categorical variables via One-Hot Encoding</li>
          <li>Scale numerical features using <code>StandardScaler</code></li>
        </ul>
      </>
    )
  },
  {
    id: 4,
    title: 'Feature Engineering',
    subtitle: 'Phase 4',
    description: 'Create new powerful risk signals to boost model performance.',
    details: (
      <>
        <ul>
          <li>Create <code>Inactivity_Risk_Flag</code> for inactive users</li>
          <li>Create interaction terms like <code>Complaint_NewCustomer</code></li>
          <li>Bin tenure into discrete risk cohorts</li>
        </ul>
      </>
    )
  },
  {
    id: 5,
    title: 'Handling Imbalance',
    subtitle: 'Phase 5',
    description: 'Ensure the model learns to identify minority churners effectively.',
    details: (
      <>
        <ul>
          <li>Apply SMOTE on the training set to synthetically generate minority class (Churn=1) examples</li>
          <li>Leave test data untouched to prevent data leakage</li>
        </ul>
      </>
    )
  },
  {
    id: 6,
    title: 'Training Baseline Models',
    subtitle: 'Phase 6',
    description: 'Compare multiple classification algorithms.',
    details: (
      <>
        <ul>
          <li>Train Logistic Regression, Random Forest, and Gradient Boosting</li>
          <li>XGBoost typically yields the best performance with high ROC-AUC</li>
        </ul>
      </>
    )
  },
  {
    id: 7,
    title: 'Hyperparameter Tuning',
    subtitle: 'Phase 7',
    description: 'Optimize the best performing model (XGBoost) for maximum recall and ROC-AUC.',
    details: (
      <>
        <ul>
          <li>Perform Grid Search or Randomized Search</li>
          <li>Tune <code>max_depth</code>, <code>learning_rate</code>, and <code>n_estimators</code></li>
        </ul>
      </>
    )
  },
  {
    id: 8,
    title: 'Final Evaluation & Business Impact',
    subtitle: 'Phase 8',
    description: 'Calculate metrics and translate technical performance into business value.',
    details: (
      <>
        <ul>
          <li>Generate Confusion Matrix and Classification Report</li>
          <li>Focus on <strong>Recall</strong>: Catching as many churners as possible</li>
          <li>Achieve 0.95+ ROC-AUC</li>
        </ul>
      </>
    )
  }
];

function App() {
  const [activeStep, setActiveStep] = useState(1);
  const [activeView, setActiveView] = useState('dashboard');

  return (
    <div className="app-container">
      {/* Hero Section */}
      <header>
        <h1 className="text-gradient">E-Commerce Customer Churn Prediction</h1>
        <p>An industry-standard data science workflow to identify at-risk customers, understand churn signals, and optimize retention strategies.</p>
        
        <div className="stats-container">
          <div className="stat-card glass-panel">
            <div className="value">16.8%</div>
            <div className="label">Overall Churn Rate</div>
          </div>
          <div className="stat-card glass-panel">
            <div className="value">5,630</div>
            <div className="label">Total Customers</div>
          </div>
          <div className="stat-card glass-panel text-gradient">
            <div className="value">0.95+</div>
            <div className="label">Target ROC-AUC</div>
          </div>
        </div>
      </header>

      <nav className="top-nav">
        <button className={`nav-btn ${activeView === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveView('dashboard')}>Dashboard</button>
        <button className={`nav-btn ${activeView === 'predict' ? 'active' : ''}`} onClick={() => setActiveView('predict')}>Predict Risk</button>
        <button className={`nav-btn ${activeView === 'workflow' ? 'active' : ''}`} onClick={() => setActiveView('workflow')}>Workflow Viewer</button>
      </nav>

      <main className="main-content">
        {activeView === 'dashboard' && <Dashboard />}
        {activeView === 'predict' && <PredictionForm />}
        
        {activeView === 'workflow' && (
          <div className="workflow-view">
            {/* Primary Signals Section */}
      <section>
        <h2 className="section-title">Key Churn Signals</h2>
        <div className="features-grid">
          {churnFeatures.map((feature, idx) => (
            <div key={idx} className="feature-card glass-panel">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <div className="feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Stepper */}
      <section>
        <h2 className="section-title">8-Phase Implementation Workflow</h2>
        <div className="stepper-container">
          {workflowPhases.map((phase) => (
            <div key={phase.id} className="step-item">
              <div className="step-icon">
                {phase.id}
              </div>
              <div 
                className={`step-content glass-panel ${activeStep === phase.id ? 'active' : ''}`}
                onClick={() => setActiveStep(phase.id === activeStep ? null : phase.id)}
              >
                <div className="step-header">
                  <div>
                    <span className="step-subtitle">{phase.subtitle}</span>
                    <h3>{phase.title}</h3>
                  </div>
                  {activeStep === phase.id ? <ChevronUp /> : <ChevronDown />}
                </div>
                <p style={{ margin: '0.5rem 0 0', color: 'var(--color-text-muted)' }}>
                  {phase.description}
                </p>
                
                {activeStep === phase.id && (
                  <div className="step-details">
                    {phase.details}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
          </div>
        )}
      </main>
      
      {/* Footer / Objectives */}
      <footer style={{ textAlign: 'center', paddingBottom: '3rem', opacity: 0.7 }}>
        <p>© 2026 DSP Mini Project - Built on Claude Actionable Insights</p>
      </footer>
    </div>
  );
}

export default App;
