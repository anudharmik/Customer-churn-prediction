import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Shield } from 'lucide-react';

const PredictionForm = () => {
  const [tenure, setTenure] = useState('');
  const [complaints, setComplaints] = useState('0');
  const [contract, setContract] = useState('Month-to-month');
  
  const [score, setScore] = useState(null);
  const [riskLevel, setRiskLevel] = useState(null); // 'low', 'medium', 'high'

  const handlePredict = (e) => {
    e.preventDefault();
    
    // Hardcoded Prediction Logic
    let calculatedScore = 10; // Base 10%
    
    const tenureNum = parseInt(tenure) || 0;
    const complaintsNum = parseInt(complaints) || 0;

    if (tenureNum < 5) calculatedScore += 40;
    if (complaintsNum > 0) calculatedScore += 30;
    
    if (contract === 'Month-to-month') calculatedScore += 20;
    else if (contract === 'One year') calculatedScore += 5;
    else calculatedScore -= 5;

    // Bound between 1 and 99
    calculatedScore = Math.max(1, Math.min(99, calculatedScore));

    setScore(calculatedScore);

    if (calculatedScore >= 70) {
      setRiskLevel('high');
    } else if (calculatedScore >= 40) {
      setRiskLevel('medium');
    } else {
      setRiskLevel('low');
    }
  };

  return (
    <div className="prediction-container">
      
      <div className="form-card glass-panel">
        <h2 style={{ marginBottom: '1.5rem', fontFamily: 'Outfit, sans-serif' }}>Customer Risk Evaluation</h2>
        <form onSubmit={handlePredict} className="predict-form">
          
          <div className="form-group">
            <label>Tenure (Months)</label>
            <input 
              type="number" 
              min="0"
              placeholder="e.g. 12" 
              value={tenure} 
              onChange={(e) => setTenure(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Complaints in last 30 days</label>
            <input 
              type="number" 
              min="0"
              placeholder="e.g. 0" 
              value={complaints} 
              onChange={(e) => setComplaints(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Subscription Type</label>
            <select value={contract} onChange={(e) => setContract(e.target.value)}>
              <option value="Month-to-month">Month-to-month</option>
              <option value="One year">One year</option>
              <option value="Two year">Two year</option>
            </select>
          </div>

          <button type="submit" className="submit-btn text-gradient-bg">Calculate Risk Score</button>
        </form>
      </div>

      <div className="result-card glass-panel">
        <h2 style={{ marginBottom: '1.5rem', fontFamily: 'Outfit, sans-serif' }}>Segmentation Panel</h2>
        
        {!score ? (
          <div className="empty-state">
            <Shield size={48} color="var(--color-text-muted)" opacity={0.5} />
            <p>Enter details to assess churn risk.</p>
          </div>
        ) : (
          <div className={`risk-panel risk-${riskLevel}`}>
            <div className="risk-score">
              <span className="value">{score}%</span>
              <span className="label">Probability</span>
            </div>
            
            <div className="risk-indicator">
              {riskLevel === 'high' && <><ShieldAlert size={32} /> <span>High Risk Zone</span></>}
              {riskLevel === 'medium' && <><Shield size={32} /> <span>Medium Risk Zone</span></>}
              {riskLevel === 'low' && <><ShieldCheck size={32} /> <span>Low Risk Zone</span></>}
            </div>

            <p className="risk-desc">
              {riskLevel === 'high' && "Immediate retention efforts required. Customer exhibits strong churn characteristics."}
              {riskLevel === 'medium' && "Monitor this account. Consider sending promotional offers to extend tenure."}
              {riskLevel === 'low' && "Looks good! The customer shows healthy engagement and loyalty markers."}
            </p>
          </div>
        )}
      </div>

    </div>
  );
};

export default PredictionForm;
