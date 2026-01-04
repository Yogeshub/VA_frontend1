export default function About() {
  return (
    <div
      style={{
        padding: "32px",
        minHeight: "100vh",
        backgroundColor: "#333333",
        color: "#f0f0f0",
        lineHeight: "1.75rem",
      }}
    >
      <h2 style={{ fontSize: "1.8rem", fontWeight: 600, marginBottom: "16px" }}>
        Financial KPI Analyzer – Help & User Guide
      </h2>

      <section style={{ marginBottom: "24px" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          🔍 What does this application do?
        </h3>
        <p>
          This application helps you analyze financial and operational KPIs,
          identify variances, understand trends, and interact with an AI analyst
          to gain actionable insights from your data.
        </p>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          📂 Step 1: Upload Data
        </h3>
        <ul>
          <li>Click <strong>Upload Files</strong></li>
          <li>Upload Excel or CSV files containing KPI data</li>
          <li>Multiple files can be uploaded for comparison</li>
        </ul>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          📊 Step 2: Analyze Data
        </h3>
        <ul>
          <li>Click <strong>Analyze</strong> after uploading files</li>
          <li>The system automatically calculates KPI summaries</li>
          <li>Variances, trends, and anomalies are detected</li>
          <li>Charts and tables are generated</li>
        </ul>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          📈 Dashboard Overview
        </h3>
        <ul>
          <li><strong>KPI Summary:</strong> High-level performance metrics</li>
          <li><strong>KPI Trends:</strong> Time-based visual analysis</li>
          <li><strong>Variance Analysis:</strong> Deviations and impact insights</li>
        </ul>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          🤖 AI Chat Assistant
        </h3>
        <p>
          Use the chat panel to ask questions about the analyzed data. The AI
          understands KPI summaries, trends, and variance analysis.
        </p>
        <p><strong>Example questions:</strong></p>
        <ul>
          <li>Explain the variance for revenue</li>
          <li>Which KPI has the highest deviation?</li>
          <li>Summarize key risks in the data</li>
          <li>Compare current and previous performance</li>
        </ul>
        <p>
          The chat supports follow-up questions and maintains session-based memory.
        </p>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          🧠 Auto-Suggested Prompts
        </h3>
        <p>
          Predefined prompts such as <em>Explain Variance</em> and
          <em>Summarize KPI Trends</em> help you get insights quickly without typing.
        </p>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          📥 Download Reports
        </h3>
        <ul>
          <li>Download KPI summaries, variance analysis, and charts</li>
          <li>Supported formats: <strong>PDF</strong> and <strong>DOCX</strong></li>
          <li>Charts are included automatically</li>
        </ul>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          📧 Send via Email
        </h3>
        <p>
          Use the email icon to send KPI insights and reports directly via email.
          Attachments are added automatically—no manual work required.
        </p>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          🔄 Reset / Start Over
        </h3>
        <p>
          The Reset option clears uploaded files, analysis results, and chat
          history so you can begin a new analysis session.
        </p>
      </section>

      <section>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
          ⚠️ Common Tips
        </h3>
        <ul>
          <li>Upload data before clicking Analyze</li>
          <li>Ask chat questions only after analysis completes</li>
          <li>Large files may take longer to process</li>
        </ul>
      </section>
    </div>
  );
}
