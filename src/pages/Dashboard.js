import React, { useState } from 'react';
import axios from 'axios';
import KPIChart from './KPIChart';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import FloatingChat from "../components/FloatingChat";
import Toast from "./Toast";
import '../styles/app.css';
import  '../styles/theme.css';
import { RiMailSendLine } from "react-icons/ri";
import { FaFilePdf } from "react-icons/fa6";
import { FaRegFileWord } from "react-icons/fa";

const Dashboard = () => {
  const [file, setFile] = useState(null);
  const [rules, setRules] = useState(null);
  const [kpiSummary, setKpiSummary] = useState([]);
  const [kpiTrends, setKpiTrends] = useState({});
  const [varianceData, setVarianceData] = useState([]);
  const [aiInsight, setAiInsight] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState('Total Unique Transactions');
  const [toastMessage, setToastMessage] = useState('');

  // ------------------ File Analysis ------------------
  const handleAnalyze = async () => {
    if (!file) {
      setToastMessage('⚠️ Please upload a data CSV file.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    if (rules) formData.append('rules', rules);

    setLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:8001/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setKpiSummary(res.data.kpi_summary || []);
      setKpiTrends(res.data.kpi_trends || {});
      setVarianceData(res.data.variance || []);
      setAiInsight('');
    } catch (err) {
      console.error(err);
      setToastMessage('❌ Error analyzing file. Check backend logs.');
    } finally {
      setLoading(false);
    }
  };

  // ------------------ AI Insights ------------------
  const handleGenerateAI = async () => {
    if (!varianceData.length) {
      setToastMessage("⚠️ Please analyze the data first.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:8001/api/generate-ai', {
        variance: varianceData,
      });

      setAiInsight(res.data.text || "No AI insights generated.");
    } catch (err) {
      console.error(err);
      setAiInsight("⚠️ Failed to generate AI insights.");
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Send Mail ------------------
  const handleSendMail = async () => {
    try {
      await axios.post("http://127.0.0.1:8001/api/send-mail", {
        subject: "Financial KPI Variance Report",
        body: "Please find attached the KPI variance report with AI insights.",
        kpi_summary: kpiSummary,
        variance: varianceData,
        ai_insight: aiInsight || "No AI insights available."
      });
      setToastMessage("📧 Email sent successfully!");
    } catch (err) {
      console.error(err);
      setToastMessage("❌ Failed to send email");
    }
  };

  // ------------------ Download Report ------------------
  const handleDownload = async (format) => {
    try {
      const res = await axios.post(
        'http://127.0.0.1:8001/api/download-report',
        {
          kpi_summary: kpiSummary,
          variance: varianceData,
          ai_insight: aiInsight || "No AI insights available."
        },
        {
          responseType: 'blob',
          params: { format }
        }
      );

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      setToastMessage(`✅ Report downloaded (${format.toUpperCase()})`);
    } catch (err) {
      console.error(err);
      setToastMessage("❌ Failed to download report");
    }
  };

  const hasKpiData =
    kpiTrends &&
    kpiTrends.ReportingMonth &&
    kpiTrends.ReportingMonth.length > 0;

  const metrics = [
    'Total Unique Transactions',
    'Cumulative Transaction Value',
    'Mean Account Balance',
    'Aggregate Loan Disbursed',
  ];

  return (
    <div className="dashboard-container">

{/* Upload Section */}
<div className="upload-section">
  <h2>Upload Data Files</h2>
  <div className="upload-controls">

    {/* CSV Upload */}
    <div className="file-upload-wrapper">
      <label htmlFor="csv-upload" className="file-upload-label">
        Choose CSV File
      </label>
      <input
        id="csv-upload"
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
        className="file-upload-input"
      />
      {/* Display file name next to the button */}
      {file && <span className="file-name">{file.name}</span>}
    </div>

    {/* JSON Upload */}
    <div className="file-upload-wrapper">
      <label htmlFor="json-upload" className="file-upload-label">
        Choose JSON File
      </label>
      <input
        id="json-upload"
        type="file"
        accept=".json"
        onChange={(e) => setRules(e.target.files[0])}
        className="file-upload-input"
      />
      {/* Display file name next to the button */}
      {rules && <span className="file-name">{rules.name}</span>}
    </div>

    {/* Analyze Button */}
    <button
      onClick={handleAnalyze}
      className="analyze-button"
      disabled={loading}
    >
      {loading ? "Processing..." : "Analyze Data"}
    </button>

  </div>
</div>

      {/* KPI Tiles */}
      {kpiSummary.length > 0 && (
        <div className="kpi-tiles">
          {kpiSummary.map((kpi) => (
            <div key={kpi.label} className="kpi-tile">
              <h3>{kpi.label}</h3>
              <p>
                {typeof kpi.value === 'number'
                  ? kpi.value.toLocaleString('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      minimumFractionDigits: 2,
                    })
                  : kpi.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* KPI Tabs + Chart */}
      {hasKpiData ? (
        <div className="kpi-trends-section">
          <h2>📈 Monthly KPI Trends</h2>
          <div className="metric-buttons">
            {metrics.map((metric) => (
              <button
                key={metric}
                onClick={() => setSelectedMetric(metric)}
                className={selectedMetric === metric ? 'metric-btn selected' : 'metric-btn'}
              >
                {metric}
              </button>
            ))}
          </div>

          <KPIChart
            data={kpiTrends.ReportingMonth.map((month, i) => ({
              month,
              value: kpiTrends[selectedMetric]?.[i] || 0,
            }))}
            metric={selectedMetric}
          />
        </div>
      ) : (
        <p className="no-kpi-message">No KPI data available.</p>
      )}

      {/* Variance Table */}
      {varianceData.length > 0 && (
        <div className="variance-section">
          <h2>📋 Variance Analysis</h2>
          <table className="variance-table">
            <thead>
              <tr>
                {Object.keys(varianceData[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {varianceData.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'row-even' : 'row-odd'}>
                  {Object.values(row).map((val, j) => (
                    <td key={j}>{String(val)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* AI Insights */}
      {varianceData.length > 0 && (
        <div className="ai-insights-section">
          <h2>🤖 AI Insights</h2>
          <button onClick={handleGenerateAI} className="generate-ai-btn" disabled={loading}>
            {loading ? "Generating..." : "Generate AI Insights"}
          </button>

          {aiInsight && (
            <div className="ai-insight-text">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {aiInsight}
              </ReactMarkdown>
            </div>
          )}

          {/* Email & Download Buttons */}
          <div className="action-buttons">
            <button title="Send via Email" onClick={handleSendMail} className="icon-btn email-btn"><RiMailSendLine />
            </button>
            <button title="Download PDF" onClick={() => handleDownload("pdf")} className="icon-btn pdf-btn"><FaFilePdf /></button>
            <button title="Download Word" onClick={() => handleDownload("docx")} className="icon-btn word-btn"><FaRegFileWord />
            </button>
          </div>

          {/* Floating AI Chat Bubble */}
          <FloatingChat
            context={{
              kpi_summary: kpiSummary,
              kpi_trends: kpiTrends,
              variance: varianceData,
            }}
          />
        </div>
      )}

      {/* Toast popup */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage("")}
        duration={4000}
      />
    </div>
  );
};

export default Dashboard;
