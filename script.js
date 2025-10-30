// Global variables
let processedData = null;
let clusterResults = null;
let originalData = null;

// File input handling
document.getElementById('fileInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    const fileInfo = document.getElementById('fileInfo');
    const uploadBtn = document.getElementById('uploadBtn');
    
    if (file) {
        // Show file information
        fileInfo.style.display = 'block';
        fileInfo.innerHTML = `
            <strong>Selected File:</strong> ${file.name}<br>
            <strong>Size:</strong> ${(file.size / 1024).toFixed(1)} KB<br>
            <strong>Type:</strong> ${file.type || 'CSV'}
        `;
        
        // Update button text
        uploadBtn.textContent = `Process ${file.name}`;
        uploadBtn.disabled = false;
    } else {
        fileInfo.style.display = 'none';
        uploadBtn.textContent = 'Process Data';
        uploadBtn.disabled = true;
    }
});

// Load sample data function
async function loadSampleData() {
    const uploadBtn = document.getElementById('uploadBtn');
    const fileInfo = document.getElementById('fileInfo');
    
    uploadBtn.innerHTML = '<span class="loading"></span>Loading Sample Data...';
    uploadBtn.disabled = true;
    
    try {
        // Fetch sample data
        const response = await fetch('sample_data.csv');
        const csvText = await response.text();
        
        // Parse the CSV data
        Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true,
            complete: function(results) {
                originalData = results.data;
                processedData = preprocessData(results.data);
                clusterResults = performClustering(processedData);
                displayResults();
                
                // Update UI
                fileInfo.style.display = 'block';
                fileInfo.innerHTML = `
                    <strong>Using Sample Data:</strong> sample_data.csv<br>
                    <strong>Records:</strong> ${results.data.length} customers<br>
                    <strong>Status:</strong> ✅ Ready for analysis
                `;
                
                uploadBtn.innerHTML = 'Process Data';
                uploadBtn.disabled = false;
            }
        });
    } catch (error) {
        alert('Error loading sample data: ' + error.message);
        uploadBtn.innerHTML = 'Process Data';
        uploadBtn.disabled = false;
    }
}

// Main data processing function
async function processData() {
    const fileInput = document.getElementById('fileInput');
    const uploadBtn = document.getElementById('uploadBtn');
    
    if (!fileInput.files[0]) {
        alert('Please select a CSV file first!');
        return;
    }
    
    uploadBtn.innerHTML = '<span class="loading"></span>Processing...';
    uploadBtn.disabled = true;
    
    try {
        // Parse CSV file
        const file = fileInput.files[0];
        const text = await file.text();
        
        Papa.parse(text, {
            header: true,
            skipEmptyLines: true,
            complete: function(results) {
                originalData = results.data;
                processedData = preprocessData(results.data);
                clusterResults = performClustering(processedData);
                displayResults();
                uploadBtn.innerHTML = 'Process Data';
                uploadBtn.disabled = false;
            }
        });
    } catch (error) {
        alert('Error processing file: ' + error.message);
        uploadBtn.innerHTML = 'Process Data';
        uploadBtn.disabled = false;
    }
}

// Data preprocessing and cleaning
function preprocessData(data) {
    console.log('Preprocessing data...');
    
    // Remove rows with all null values
    let cleanedData = data.filter(row => {
        return Object.values(row).some(value => value !== '' && value !== null && value !== undefined);
    });
    
    // Handle missing values and convert to appropriate types
    cleanedData = cleanedData.map(row => {
        const processedRow = {};
        
        // Process each column
        Object.keys(row).forEach(key => {
            let value = row[key];
            
            // Convert to appropriate type
            if (!isNaN(value) && value !== '') {
                processedRow[key] = parseFloat(value);
            } else if (value === '' || value === null || value === undefined) {
                // Fill missing values with appropriate defaults
                processedRow[key] = getDefaultValue(key);
            } else {
                processedRow[key] = value;
            }
        });
        
        return processedRow;
    });
    
    // Feature engineering for digital detox analysis
    cleanedData = cleanedData.map(row => {
        const features = {};
        
        // Core features for clustering
        features.age = row.age || 30;
        features.daily_social_media_time = row.daily_social_media_time || 0;
        features.work_hours_per_day = row.work_hours_per_day || 8;
        features.actual_productivity_score = row.actual_productivity_score || 5;
        features.stress_level = row.stress_level || 5;
        features.sleep_hours = row.sleep_hours || 7;
        features.weekly_offline_hours = row.weekly_offline_hours || 20;
        
        // Categorical features converted to numeric
        features.gender_numeric = row.gender === 'Male' ? 1 : 0;
        features.job_stress_level = getJobStressLevel(row.job_type);
        features.social_platform_addiction = getSocialPlatformAddiction(row.social_platform_preference);
        
        // Composite features
        features.digital_overload_score = calculateDigitalOverload(row);
        features.work_life_balance = calculateWorkLifeBalance(row);
        features.detox_urgency = calculateDetoxUrgency(row);
        
        // Add original data for reference
        features.originalData = row;
        
        return features;
    });
    
    console.log(`Preprocessed ${cleanedData.length} records`);
    return cleanedData;
}

// Helper functions for data preprocessing
function getDefaultValue(columnName) {
    const defaults = {
        'age': 30,
        'daily_social_media_time': 0,
        'work_hours_per_day': 8,
        'actual_productivity_score': 5,
        'stress_level': 5,
        'sleep_hours': 7,
        'weekly_offline_hours': 20,
        'gender': 'Unknown',
        'job_type': 'Unknown',
        'social_platform_preference': 'Unknown'
    };
    return defaults[columnName] || 0;
}

function getJobStressLevel(jobType) {
    const stressLevels = {
        'Software Engineer': 7,
        'Marketing Manager': 6,
        'Graphic Designer': 5,
        'Project Manager': 8,
        'Student': 4,
        'Data Analyst': 6,
        'Content Creator': 7,
        'Consultant': 8,
        'UX Designer': 6,
        'Executive': 9,
        'Marketing Coordinator': 5,
        'Developer': 7,
        'Teacher': 6,
        'Sales Manager': 7,
        'Intern': 3,
        'Architect': 6,
        'HR Specialist': 5,
        'Financial Analyst': 6,
        'Journalist': 7,
        'Doctor': 9,
        'Photographer': 5,
        'Engineer': 6,
        'Writer': 5,
        'Manager': 7,
        'Artist': 4,
        'Lawyer': 8,
        'Nurse': 7,
        'Accountant': 5,
        'Social Worker': 6,
        'Director': 8
    };
    return stressLevels[jobType] || 5;
}

function getSocialPlatformAddiction(platform) {
    const addictionLevels = {
        'TikTok': 9,
        'Instagram': 8,
        'Snapchat': 8,
        'Facebook': 7,
        'Twitter': 6,
        'LinkedIn': 5,
        'Pinterest': 6,
        'Reddit': 7
    };
    return addictionLevels[platform] || 5;
}

function calculateDigitalOverload(row) {
    const socialTime = row.daily_social_media_time || 0;
    const workHours = row.work_hours_per_day || 8;
    const stressLevel = row.stress_level || 5;
    
    return (socialTime * 2 + workHours + stressLevel) / 4;
}

function calculateWorkLifeBalance(row) {
    const workHours = row.work_hours_per_day || 8;
    const offlineHours = row.weekly_offline_hours || 20;
    const sleepHours = row.sleep_hours || 7;
    
    return (offlineHours / 7 + sleepHours - workHours / 5) / 3;
}

function calculateDetoxUrgency(row) {
    const socialTime = row.daily_social_media_time || 0;
    const stressLevel = row.stress_level || 5;
    const sleepHours = row.sleep_hours || 7;
    const productivity = row.actual_productivity_score || 5;
    
    return (socialTime + stressLevel + (8 - sleepHours) + (10 - productivity)) / 4;
}

// Improved K-means clustering implementation
function performClustering(data) {
    console.log('Performing clustering...');
    
    const k = 3; // Number of clusters (0=Low, 1=Moderate, 2=High)
    const maxIterations = 100;
    const tolerance = 0.001;
    
    // Extract feature vectors for clustering
    const features = [
        'daily_social_media_time', 'work_hours_per_day', 'actual_productivity_score',
        'stress_level', 'sleep_hours', 'weekly_offline_hours', 'digital_overload_score',
        'work_life_balance', 'detox_urgency', 'social_platform_addiction'
    ];
    
    const featureMatrix = data.map(row => 
        features.map(feature => row[feature] || 0)
    );
    
    // Normalize features
    const normalizedMatrix = normalizeFeatures(featureMatrix);
    
    // Initialize centroids using k-means++ method
    let centroids = initializeCentroidsKMeansPlusPlus(normalizedMatrix, k);
    let assignments = new Array(data.length);
    let prevCentroids = null;
    
    for (let iter = 0; iter < maxIterations; iter++) {
        // Assign points to closest centroid
        for (let i = 0; i < normalizedMatrix.length; i++) {
            let minDistance = Infinity;
            let closestCentroid = 0;
            
            for (let j = 0; j < k; j++) {
                const distance = euclideanDistance(normalizedMatrix[i], centroids[j]);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestCentroid = j;
                }
            }
            assignments[i] = closestCentroid;
        }
        
        // Update centroids
        prevCentroids = centroids.map(centroid => [...centroid]);
        centroids = updateCentroids(normalizedMatrix, assignments, k);
        
        // Check convergence
        let converged = true;
        for (let i = 0; i < k; i++) {
            if (euclideanDistance(centroids[i], prevCentroids[i]) > tolerance) {
                converged = false;
                break;
            }
        }
        
        if (converged) break;
    }
    
    // Calculate cluster statistics
    const clusterStats = calculateClusterStats(data, assignments, features);
    // Apply fixed risk/name mapping by cluster ID
    applyFixedClusterLabels(clusterStats);
    
    return {
        assignments: assignments,
        centroids: centroids,
        stats: clusterStats,
        features: features
    };
}

// Helper functions for clustering
function normalizeFeatures(matrix) {
    const normalized = [];
    const numFeatures = matrix[0].length;
    
    for (let j = 0; j < numFeatures; j++) {
        const column = matrix.map(row => row[j]);
        const min = Math.min(...column);
        const max = Math.max(...column);
        const range = max - min;
        
        if (range === 0) {
            normalized.push(column.map(() => 0));
        } else {
            normalized.push(column.map(val => (val - min) / range));
        }
    }
    
    // Transpose back to original format
    return normalized[0].map((_, i) => normalized.map(row => row[i]));
}

function initializeCentroidsKMeansPlusPlus(matrix, k) {
    const centroids = [];
    const numFeatures = matrix[0].length;
    
    // Choose first centroid randomly
    const firstIndex = Math.floor(Math.random() * matrix.length);
    centroids.push([...matrix[firstIndex]]);
    
    // Choose remaining centroids using k-means++ method
    for (let i = 1; i < k; i++) {
        const distances = matrix.map(point => {
            let minDist = Infinity;
            for (let j = 0; j < centroids.length; j++) {
                const dist = euclideanDistance(point, centroids[j]);
                minDist = Math.min(minDist, dist);
            }
            return minDist;
        });
        
        const sumDistances = distances.reduce((a, b) => a + b, 0);
        let random = Math.random() * sumDistances;
        
        for (let j = 0; j < distances.length; j++) {
            random -= distances[j];
            if (random <= 0) {
                centroids.push([...matrix[j]]);
                break;
            }
        }
    }
    
    return centroids;
}

function euclideanDistance(a, b) {
    let sum = 0;
    for (let i = 0; i < a.length; i++) {
        sum += Math.pow(a[i] - b[i], 2);
    }
    return Math.sqrt(sum);
}

function updateCentroids(matrix, assignments, k) {
    const centroids = [];
    const numFeatures = matrix[0].length;
    
    for (let i = 0; i < k; i++) {
        const clusterPoints = matrix.filter((_, idx) => assignments[idx] === i);
        const centroid = [];
        
        for (let j = 0; j < numFeatures; j++) {
            const sum = clusterPoints.reduce((acc, point) => acc + point[j], 0);
            centroid.push(sum / clusterPoints.length);
        }
        
        centroids.push(centroid);
    }
    
    return centroids;
}

function calculateClusterStats(data, assignments, features) {
    const k = Math.max(...assignments) + 1;
    const stats = [];
    
    for (let i = 0; i < k; i++) {
        const clusterData = data.filter((_, idx) => assignments[idx] === i);
        const clusterStat = {
            clusterId: i,
            size: clusterData.length,
            averages: {},
            characteristics: {}
        };
        
        // Calculate averages for each feature
        features.forEach(feature => {
            const values = clusterData.map(row => row[feature] || 0);
            clusterStat.averages[feature] = values.reduce((a, b) => a + b, 0) / values.length;
        });
        
        // Determine cluster characteristics
        clusterStat.characteristics = analyzeClusterCharacteristics(clusterStat.averages, clusterData);
        
        stats.push(clusterStat);
    }
    
    return stats;
}

function applyFixedClusterLabels(stats) {
    const labelById = {
        0: { name: 'Low-Risk Balanced Users', riskLevel: 'Low', description: 'Healthy digital habits with good balance' },
        1: { name: 'Moderate Risk Users', riskLevel: 'Moderate', description: 'Some digital overload and balance issues' },
        2: { name: 'High-Risk Digital Addicts', riskLevel: 'High', description: 'Heavy usage with high stress and low sleep' }
    };
    stats.forEach(s => {
        const lbl = labelById[s.clusterId] || labelById[1];
        s.characteristics.name = lbl.name;
        s.characteristics.riskLevel = lbl.riskLevel;
        s.characteristics.description = lbl.description;
    });
}

function analyzeClusterCharacteristics(averages, clusterData) {
    const characteristics = {
        name: '',
        description: '',
        riskLevel: '',
        primaryConcerns: []
    };
    
    // Analyze based on averages
    const socialTime = averages.daily_social_media_time;
    const stressLevel = averages.stress_level;
    const sleepHours = averages.sleep_hours;
    const productivity = averages.actual_productivity_score;
    const detoxUrgency = averages.detox_urgency;
    
    if (socialTime > 6 && stressLevel > 7) {
        characteristics.name = 'High-Risk Digital Addicts';
        characteristics.description = 'Heavy social media users with high stress levels';
        characteristics.riskLevel = 'High';
        characteristics.primaryConcerns = ['Social Media Addiction', 'High Stress', 'Poor Sleep'];
    } else if (socialTime > 4 && detoxUrgency > 6) {
        characteristics.name = 'Moderate Risk Users';
        characteristics.description = 'Moderate social media usage with some digital overload';
        characteristics.riskLevel = 'Moderate';
        characteristics.primaryConcerns = ['Digital Overload', 'Work-Life Balance'];
    } else if (socialTime < 3 && stressLevel < 5) {
        characteristics.name = 'Low-Risk Balanced Users';
        characteristics.description = 'Minimal social media usage with good stress management';
        characteristics.riskLevel = 'Low';
        characteristics.primaryConcerns = ['Maintain Current Habits'];
    } else {
        characteristics.name = 'Mixed Profile Users';
        characteristics.description = 'Variable digital behavior patterns';
        characteristics.riskLevel = 'Moderate';
        characteristics.primaryConcerns = ['Targeted Interventions'];
    }
    
    return characteristics;
}

// Display results
function displayResults() {
    document.getElementById('resultsSection').style.display = 'block';
    
    // Update overview stats
    document.getElementById('totalCustomers').textContent = processedData.length;
    document.getElementById('clusterCount').textContent = clusterResults.stats.length;
    document.getElementById('featureCount').textContent = clusterResults.features.length;
    
    // Create cluster chart
    createClusterChart();
    
    // Display cluster details
    displayClusterDetails();
    
    // Display strategies
    displayStrategies();
}

// Create visualization chart
function createClusterChart() {
    const ctx = document.getElementById('clusterChart').getContext('2d');
    // Order by clusterId 0,1,2
    const ordered = [...clusterResults.stats].sort((a,b) => a.clusterId - b.clusterId);
    const clusterLabels = ordered.map(stat => `Cluster ${stat.clusterId} - ${stat.characteristics.riskLevel} (${stat.size})`);
    const clusterSizes = ordered.map(stat => stat.size);
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: clusterLabels,
            datasets: [{
                data: clusterSizes,
                backgroundColor: [
                    '#66bb6a', // Cluster 0 - Low
                    '#ffa726', // Cluster 1 - Moderate
                    '#ff6b6b'  // Cluster 2 - High
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                }
            }
        }
    });
}

// Display cluster details
function displayClusterDetails() {
    const container = document.getElementById('clusterDetails');
    container.innerHTML = '';
    
    // Show in order Cluster 0,1,2
    const ordered = [...clusterResults.stats].sort((a,b) => a.clusterId - b.clusterId);
    ordered.forEach(stat => {
        const clusterCard = document.createElement('div');
        clusterCard.className = 'cluster-card';
        
        clusterCard.innerHTML = `
            <h4>Cluster ${stat.clusterId} - ${stat.characteristics.name}</h4>
            <p><strong>Description:</strong> ${stat.characteristics.description}</p>
            <p><strong>Risk Level:</strong> <span class="risk-${stat.characteristics.riskLevel.toLowerCase()}">${stat.characteristics.riskLevel}</span></p>
            <p><strong>Size:</strong> ${stat.size} customers</p>
            
            <div class="cluster-stats">
                <div class="cluster-stat">
                    <div class="label">Social Media Time</div>
                    <div class="value">${stat.averages.daily_social_media_time.toFixed(1)}h</div>
                </div>
                <div class="cluster-stat">
                    <div class="label">Stress Level</div>
                    <div class="value">${stat.averages.stress_level.toFixed(1)}</div>
                </div>
                <div class="cluster-stat">
                    <div class="label">Sleep Hours</div>
                    <div class="value">${stat.averages.sleep_hours.toFixed(1)}h</div>
                </div>
                <div class="cluster-stat">
                    <div class="label">Productivity</div>
                    <div class="value">${stat.averages.actual_productivity_score.toFixed(1)}</div>
                </div>
                <div class="cluster-stat">
                    <div class="label">Offline Hours</div>
                    <div class="value">${stat.averages.weekly_offline_hours.toFixed(1)}h</div>
                </div>
                <div class="cluster-stat">
                    <div class="label">Detox Urgency</div>
                    <div class="value">${stat.averages.detox_urgency.toFixed(1)}</div>
                </div>
            </div>
            
            <div class="concerns-section">
                <h5>Primary Concerns:</h5>
                <ul>
                    ${stat.characteristics.primaryConcerns.map(concern => `<li>${concern}</li>`).join('')}
                </ul>
            </div>
        `;
        
        container.appendChild(clusterCard);
    });
}

// Generate and display digital detox strategies
function displayStrategies() {
    const container = document.getElementById('strategiesContent');
    container.innerHTML = '';
    
    // Show in order Cluster 0,1,2
    const ordered = [...clusterResults.stats].sort((a,b) => a.clusterId - b.clusterId);
    ordered.forEach(stat => {
        const strategyCard = document.createElement('div');
        strategyCard.className = 'strategy-card';
        
        const strategies = generateStrategies(stat);
        
        strategyCard.innerHTML = `
            <h4>Cluster ${stat.clusterId} - ${stat.characteristics.name}</h4>
            <p><strong>Target Group:</strong> ${stat.size} customers with ${stat.characteristics.riskLevel.toLowerCase()} risk level</p>
            <ul class="strategy-list">
                ${strategies.map(strategy => `<li>${strategy}</li>`).join('')}
            </ul>
        `;
        
        container.appendChild(strategyCard);
    });
}

// Generate personalized strategies based on cluster characteristics
function generateStrategies(clusterStat) {
    const strategies = [];
    const avg = clusterStat.averages;
    const characteristics = clusterStat.characteristics;
    
    // High-risk strategies
    if (characteristics.riskLevel === 'High') {
        strategies.push("Implement strict social media time limits: Maximum 2 hours per day");
        strategies.push("Use app blockers during work hours and before bedtime");
        strategies.push("Practice daily meditation: 15 minutes morning and evening");
        strategies.push("Create phone-free zones: bedroom, dining room, and bathroom");
        strategies.push("Schedule regular digital detox weekends: No social media");
        strategies.push("Use blue light filters on all devices after 8 PM");
        strategies.push("Practice stress-reduction techniques: deep breathing, yoga");
        strategies.push("Establish consistent sleep routine: same bedtime every night");
    }
    // Moderate-risk strategies
    else if (characteristics.riskLevel === 'Moderate') {
        strategies.push("Set daily social media goals: Track and limit usage");
        strategies.push("Use 'Do Not Disturb' mode during focused work periods");
        strategies.push("Practice mindful social media checking: Ask 'Why am I checking?'");
        strategies.push("Schedule regular offline activities: hiking, reading, cooking");
        strategies.push("Use productivity apps to track and improve work efficiency");
        strategies.push("Practice gratitude journaling to reduce digital dependency");
        strategies.push("Create evening wind-down routine without screens");
        strategies.push("Use physical alarm clock instead of phone alarm");
    }
    // Low-risk strategies
    else {
        strategies.push("Maintain current healthy digital habits");
        strategies.push("Continue regular offline activities and hobbies");
        strategies.push("Share digital wellness tips with friends and family");
        strategies.push("Monitor digital usage to prevent future overuse");
        strategies.push("Practice digital mindfulness: Be intentional with screen time");
        strategies.push("Support others in their digital detox journey");
        strategies.push("Regularly review and adjust digital boundaries");
        strategies.push("Celebrate digital-free achievements and milestones");
    }
    
    return strategies.slice(0, 8);
}

// Tab switching functionality
function showTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Download results
function downloadResults() {
    if (!processedData || !clusterResults) {
        alert('No data to download. Please process data first.');
        return;
    }
    
    // Create enhanced dataset with cluster assignments and strategies
    const enhancedData = processedData.map((row, index) => {
        const clusterId = clusterResults.assignments[index];
        const clusterStat = clusterResults.stats[clusterId];
        const strategies = generateStrategies(clusterStat);
        
        return {
            ...row.originalData,
            cluster_number: clusterId,
            cluster_name: clusterStat.characteristics.name,
            cluster_risk_level: clusterStat.characteristics.riskLevel,
            cluster_size: clusterStat.size,
            personalized_strategies: strategies.join('; '),
            social_media_time_avg: clusterStat.averages.daily_social_media_time.toFixed(1),
            stress_level_avg: clusterStat.averages.stress_level.toFixed(1),
            sleep_hours_avg: clusterStat.averages.sleep_hours.toFixed(1),
            productivity_avg: clusterStat.averages.actual_productivity_score.toFixed(1),
            detox_urgency_score: clusterStat.averages.detox_urgency.toFixed(1)
        };
    });
    
    // Convert to CSV and download
    const csv = Papa.unparse(enhancedData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', 'digital_detox_segmentation_results.csv');
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}