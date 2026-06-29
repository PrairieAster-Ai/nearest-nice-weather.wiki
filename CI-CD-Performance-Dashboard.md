# CI/CD Performance Dashboard

*GitHub Actions workflow monitoring and performance analytics*

**Dashboard URL**: https://prairieaster-ai.github.io/nearest-nice-weather/performance-dashboard.html
**Page Last Reviewed**: June 29, 2026
**Data Source**: Last 50 workflow runs from the CI/CD pipeline (auto-generated daily at 10 AM UTC)

> 🟡 **Project paused.** Nearest Nice Weather is currently paused and maintained as an engineering work sample (see [Project Status Dashboard](Project-Status-Dashboard)). CI/CD still runs on every change, but workflow volume is low while no active development is underway, so the metrics below reflect occasional rather than continuous runs. The monitoring infrastructure described on this page remains in place and functional.

---

## 🚀 Live Dashboard Access

### **📊 Interactive Performance Dashboard**
📁 **[Download Latest Dashboard](https://github.com/PrairieAster-Ai/nearest-nice-weather/actions/workflows/performance-dashboard.yml)** (Access artifacts from latest run)

The dashboard provides:
- **Real-time Performance Metrics**: Average duration, success rate, fastest/slowest runs
- **Trend Analysis**: 30-day performance trends with dual-axis charts
- **Job Breakdown**: Individual job performance analysis
- **Recent Runs**: Last 10 workflow executions with direct GitHub links

---

## 📈 Key Performance Indicators

### **Performance Targets**
- **🎯 Target Duration**: <180 seconds (3 minutes)
- **⚠️ Warning Threshold**: 300 seconds (5 minutes) 
- **🚨 Critical Threshold**: 420 seconds (7 minutes)
- **✅ Success Rate Target**: >95%

### **Current Status** *(Auto-updated)*
The dashboard shows real-time status with color-coded performance indicators:
- **Green**: Performance within target (<180s)
- **Yellow**: Warning zone (180-300s) 
- **Red**: Critical performance issues (>300s)

---

## 🔔 Automated Monitoring

### **Performance Alerts**
The system automatically creates GitHub issues when performance degrades:

**Warning Alert Triggers**:
- 3+ recent runs exceed 5-minute warning threshold
- Creates issue with `performance`, `ci-cd`, `monitoring` labels

**Critical Alert Triggers**:
- Any run exceeds 7-minute critical threshold  
- Creates issue with `critical`, `performance`, `ci-cd`, `urgent` labels

### **Alert Response Process**
When performance alerts are triggered:
1. **Review Recent Changes**: Check commits for performance-impacting modifications
2. **Verify Dependencies**: Ensure caching is working effectively
3. **Monitor Resources**: Check GitHub Actions runner availability
4. **Consider Optimizations**: Review parallelization opportunities

---

## 🛠️ Technical Implementation

### **Data Collection**
- **Frequency**: Daily at 10 AM UTC + after each CI/CD completion
- **Scope**: Last 50 completed workflow runs
- **Metrics**: Duration, success rate, job-level performance, daily aggregation
- **Storage**: GitHub Actions artifacts (30-day retention)

### **Dashboard Features**
- **Interactive Charts**: Chart.js visualization with dual-axis performance trends
- **Responsive Design**: Mobile-friendly interface with modern UI
- **Real-time Data**: JSON data loading with error handling
- **Historical Analysis**: 30-day rolling window with trend detection

### **GitHub Pages Deployment**
- **Trigger**: Automatically on main branch updates
- **CDN**: Global content delivery via GitHub Pages
- **SSL**: HTTPS-secured dashboard access
- **Cache**: Browser caching for optimal performance

---

## 📊 Dashboard Components

### **1. Performance Metrics Grid**
Four key metrics displayed with status color coding:
- Average Duration (with target comparison)
- Success Rate (last 50 runs)
- Fastest Run (best performance)
- Total Runs (analysis scope)

### **2. Performance Trends Chart**
Dual-axis line chart showing:
- **Primary Axis**: Average duration per day (seconds)
- **Secondary Axis**: Success rate percentage
- **Time Range**: Last 30 days of daily aggregated data

### **3. Job Performance Breakdown** 
Bar chart analyzing individual job durations:
- Security & Quality Gates
- Advanced Security Analysis  
- Preview/Production Deployments
- Post-Deployment Validation

### **4. Recent Runs List**
Table of last 10 workflow runs showing:
- Run number with GitHub link
- Branch and commit SHA
- Duration and status
- Trigger event type

---

## 🎯 Business Impact

### **Development Velocity**
- **Baseline Tracking**: Establish performance benchmarks for optimization
- **Bottleneck Identification**: Pinpoint slow jobs for targeted improvement  
- **Trend Monitoring**: Track improvement/degradation over time
- **Team Visibility**: Transparent performance metrics for all stakeholders

### **Cost Optimization**
- **Resource Efficiency**: Identify over-provisioned workflow steps
- **Alert Prevention**: Catch performance degradation before critical impact
- **Optimization ROI**: Quantify improvement benefits with historical comparison

---

## 🔧 Configuration

### **Workflow Triggers**
The dashboard updates via three trigger types:
- **Scheduled**: Daily at 10 AM UTC (cron: '0 10 * * *')
- **Workflow Completion**: After each "Comprehensive CI/CD" run
- **Manual**: workflow_dispatch for on-demand updates

### **Data Sources**
- **Primary Workflow**: `ci.yml` (Comprehensive CI/CD)
- **API Integration**: GitHub Actions REST API
- **Retention**: 50 recent runs for trend analysis
- **Export Format**: JSON artifacts with metadata

---

## 🚀 Quick Links

- **[Dashboard Workflows](https://github.com/PrairieAster-Ai/nearest-nice-weather/actions/workflows/performance-dashboard.yml)** - Download latest dashboard from artifacts
- **[CI/CD Workflow](https://github.com/PrairieAster-Ai/nearest-nice-weather/actions/workflows/ci.yml)** - Source workflow being monitored  
- **[Performance Monitoring Workflow](https://github.com/PrairieAster-Ai/nearest-nice-weather/actions/workflows/performance-monitoring.yml)** - Alert system configuration
- **[Dashboard Generation Workflow](https://github.com/PrairieAster-Ai/nearest-nice-weather/actions/workflows/performance-dashboard.yml)** - Dashboard build process
- **[GitHub Actions](https://github.com/PrairieAster-Ai/nearest-nice-weather/actions)** - All workflow runs and history

---

*Dashboard automatically updates daily with the latest performance data. For immediate updates, trigger the Performance Dashboard workflow manually via GitHub Actions.*