# Customer Churn Prediction Dashboard

A comprehensive React-based dashboard for visualizing, predicting, and managing customer churn in an e-commerce context. This project combines an interactive frontend for dynamic data visualization and a complete data science workflow for building the underlying predictive models.

## Features

### 📊 Interactive Dashboard
- **Key Metrics Overview**: Real-time display of active revenue vs. revenue lost to churn.
- **Dynamic Visualizations**: 
  - Pie charts showing the proportion of Active vs. Churned users based on revenue.
  - Line charts illustrating monthly churn trends to identify seasonal spikes.
- **Global Filters**: Slice and dice the data dynamically by Age Group, Region (North America, Europe, Asia Pacific), and Subscription/Contract type (Month-to-month, Annual).

### 🤖 Predictive Modeling & Workflows
- **Prediction Form**: A user interface component designed for inputting customer data to get real-time churn probability scores and risk segmentation (Low/Medium/High risk).
- **Data Science Workflow**: The complete end-to-end Machine Learning process (EDA, Feature Engineering, SMOTE for handling class imbalance, Model Comparison, and Hyperparameter Tuning using XGBoost/Random Forest) is provided as a downloadable Jupyter Notebook. 
- You can directly download the compiled `ecommerce_churn_workflow.ipynb` from the dashboard interface.

## Tech Stack

- **Frontend Framework**: React.js with Vite for fast HMR and optimized builds
- **Styling**: Context CSS, Glassmorphism design elements
- **Icons**: Lucide React
- **Data Visualization**: Recharts
- **Data Science Workflow**: Python, Pandas, Seaborn, Scikit-learn, XGBoost, Imbalanced-learn (SMOTE)

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd "dsp mini project"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**: The application will typically be available at `http://localhost:5173`.

## Folder Structure

- `src/components/`: Contains all the modular React components (`Dashboard.jsx`, `PredictionForm.jsx`, `Phase2Visualizations.jsx`, etc.)
- `public/`: Static assets, including the downloadable data science workflow notebook (`ecommerce_churn_workflow.ipynb`).
- `E Commerce Dataset.xlsx`: The raw dataset used for EDA and model training.

## Accessing the Jupyter Notebook

To explore the step-by-step data science process:
1. Run the React app and click the **"Download Colab Notebook"** button on the Dashboard.
2. Open the downloaded `.ipynb` file using Jupyter Notebook, JupyterLab, or upload it directly to [Google Colab](https://colab.research.google.com/).
