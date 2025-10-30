# Digital Detox Customer Segmentation Website

A comprehensive web application that analyzes customer digital behavior patterns and provides personalized digital detox strategies through advanced clustering algorithms.

## 🚀 Quick Start

### Method 1: VS Code (Recommended)
1. **Open VS Code** in the project folder (`D:\fp-2`)
2. **Press F5** or go to Run → Start Debugging
3. **Website opens automatically** at `http://localhost:8000`
4. **Click "Use Sample Data"** to test immediately

### Method 2: Python Server
```bash
cd D:\fp-2
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Method 3: Direct Browser
- **Double-click** `index.html` to open directly in browser
- **Note:** Some features may not work due to CORS restrictions

## 📊 Dataset Requirements

Your CSV file must include these **mandatory columns**:

| Column | Description | Example |
|--------|-------------|---------|
| `customer_id` | Unique identifier | 1, 2, 3... |
| `age` | Customer age | 25, 32, 28... |
| `gender` | Male/Female | Male, Female |
| `job_type` | Occupation | Software Engineer, Teacher... |
| `daily_social_media_time` | Hours per day | 4.5, 2.1, 6.8... |
| `social_platform_preference` | Preferred platform | Instagram, LinkedIn, TikTok... |
| `work_hours_per_day` | Working hours | 8, 9, 7... |
| `actual_productivity_score` | Productivity (1-10) | 7.2, 8.5, 6.8... |
| `stress_level` | Stress level (1-10) | 6, 4, 8... |
| `sleep_hours` | Sleep duration | 7, 8, 6... |
| `weekly_offline_hours` | Offline time per week | 15, 25, 8... |

## 🎯 Features

### ✅ **Data Processing**
- **Automatic cleaning** and null value handling
- **Feature engineering** with composite metrics
- **Data validation** and type conversion
- **Missing value imputation** with smart defaults

### ✅ **Advanced Clustering**
- **K-means++ algorithm** for better initialization
- **Feature normalization** for equal weighting
- **4 distinct clusters** with different risk levels
- **Convergence detection** for optimal results

### ✅ **Smart Analysis**
- **Risk level assessment** (High/Moderate/Low)
- **Cluster characteristics** analysis
- **Behavioral pattern** identification
- **Digital overload scoring**

### ✅ **Visualization**
- **Interactive charts** showing cluster distribution
- **Risk level color coding** (Red/Orange/Green/Blue)
- **Detailed statistics** for each cluster
- **Real-time updates** with new data

### ✅ **Personalized Strategies**
- **Risk-based recommendations** for each cluster
- **Targeted interventions** for specific concerns
- **Actionable steps** for digital detox
- **Progress tracking** suggestions

## 📈 How It Works

### 1. **Data Upload**
- Upload CSV file or use sample data
- Automatic validation and preprocessing
- Feature engineering for digital behavior analysis

### 2. **Clustering Analysis**
- K-means++ clustering with 4 clusters
- Feature normalization and distance calculation
- Convergence detection for optimal results

### 3. **Risk Assessment**
- **High-Risk Digital Addicts**: Heavy social media users with high stress
- **Moderate Risk Users**: Some digital overload with work-life balance issues
- **Low-Risk Balanced Users**: Healthy digital habits
- **Mixed Profile Users**: Variable behavior patterns

### 4. **Strategy Generation**
- **High Risk**: Strict limits, app blockers, meditation, phone-free zones
- **Moderate Risk**: Goal setting, mindful checking, offline activities
- **Low Risk**: Maintenance strategies, sharing tips, monitoring

## 🎨 Sample Data

The included `sample_data.csv` contains 30 realistic customer records with:
- **Diverse age groups** (22-45 years)
- **Various job types** (Engineer, Teacher, Manager, etc.)
- **Different social media preferences** (Instagram, LinkedIn, TikTok, etc.)
- **Realistic behavior patterns** for testing

## 📥 Results Export

The enhanced dataset includes:
- **Original data** with all columns
- **Cluster assignments** (1-4)
- **Cluster names** and risk levels
- **Personalized strategies** for each customer
- **Average metrics** for comparison
- **Detox urgency scores**

## 🔧 Technical Details

### **Frontend Technologies**
- **HTML5** with semantic structure
- **CSS3** with modern styling and animations
- **JavaScript ES6+** with async/await
- **Chart.js** for interactive visualizations
- **Papa Parse** for CSV processing

### **Clustering Algorithm**
- **K-means++** initialization for better centroids
- **Euclidean distance** calculation
- **Feature normalization** (min-max scaling)
- **Convergence tolerance** of 0.001
- **Maximum iterations** of 100

### **Feature Engineering**
- **Composite metrics**: Digital overload, work-life balance, detox urgency
- **Categorical encoding**: Gender, job type, platform preference
- **Smart defaults**: Missing value imputation
- **Risk scoring**: Multi-factor analysis

## 🚀 VS Code Integration

### **Launch Configuration**
- **F5** to start debugging
- **Automatic server startup**
- **Integrated terminal** output
- **Error handling** and debugging

### **File Structure**
```
├── index.html              # Main website
├── styles.css              # Styling and animations
├── script.js               # Core functionality
├── sample_data.csv         # Sample dataset
├── launch-server.js        # VS Code server
├── .vscode/launch.json     # VS Code configuration
└── README.md               # This file
```

## 🎯 Usage Examples

### **Test with Sample Data**
1. Click "Use Sample Data" button
2. Wait for processing (2-3 seconds)
3. Explore results in different tabs
4. Download enhanced dataset

### **Upload Your Own Data**
1. Click the upload area
2. Select your CSV file
3. Verify file information
4. Click "Process Data"
5. View personalized results

### **Analyze Results**
- **Overview**: Statistics and cluster distribution
- **Clusters**: Detailed analysis of each segment
- **Strategies**: Personalized recommendations
- **Download**: Enhanced dataset with assignments

## 🔍 Troubleshooting

### **Common Issues**
- **CORS errors**: Use VS Code launch or Python server
- **File upload fails**: Check CSV format and column names
- **Processing slow**: Normal for large datasets
- **Charts not showing**: Refresh page and try again

### **Browser Compatibility**
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 📊 Expected Results

With the sample data, you should see:
- **4 distinct clusters** with different characteristics
- **Risk level distribution**: Mixed across High/Moderate/Low
- **Interactive charts** showing cluster sizes
- **Personalized strategies** for each risk level
- **Enhanced dataset** ready for download

## 🎉 Success Indicators

✅ **Website loads** with beautiful gradient background  
✅ **File upload** shows file information  
✅ **Sample data** processes in 2-3 seconds  
✅ **Charts display** with proper colors  
✅ **Different cluster numbers** assigned correctly  
✅ **Strategies generated** based on risk levels  
✅ **Download works** with enhanced CSV  

---

## 🚀 **Ready to Launch!**

**Press F5 in VS Code** or run `python -m http.server 8000` to start your Digital Detox Customer Segmentation website!

The website is now fully functional with proper clustering, beautiful visualizations, and personalized digital detox strategies based on your customer data.