// import React, { useState } from "react";
// import axios from "axios";
// import Navbar from "./components/Navbar";
// import FileUpload from "./components/FileUpload";
// import KPISection from "./components/KPISection";
// import KPITrends from "./components/KPITrends";
// import VarianceTable from "./components/VarianceTable";
// import AIInsights from "./components/AIInsights";
// import "./index.css";
//
// function App() {
//   const [kpiData, setKpiData] = useState([]);
//   const [varianceData, setVarianceData] = useState([]);
//
//   const handleUpload = async (file, rulesFile) => {
//     const formData = new FormData();
//     formData.append("file", file);
//     if (rulesFile) formData.append("rules_file", rulesFile);
//     const res = await axios.post("http://localhost:8000/analyze", formData);
//     setKpiData(res.data.kpi_data);
//     setVarianceData(res.data.variance_data);
//   };
//
//   return (
//     <div className="bg-[#0E1117] min-h-screen text-white font-sans">
//       <Navbar />
//       <div className="p-6">
//         <FileUpload onUpload={handleUpload} />
//         {kpiData.length > 0 && (
//           <>
//             <KPISection kpi={kpiData} />
//             <KPITrends kpi={kpiData} />
//             <VarianceTable variance={varianceData} />
//             <AIInsights variance={varianceData} />
//           </>
//         )}
//       </div>
//     </div>
//   );
// }
//
// export default App;


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Typography, Button, Grid, Paper, TextField } from '@mui/material';
import UploadSection from './components/UploadSection';
import RulesEditor from './components/RulesEditor';
import KPICards from './components/KPICards';
import KPIChart from './components/KPIChart';
import VarianceTable from './components/VarianceTable';

function App(){
  const [csvFile, setCsvFile] = useState(null);
  const [rulesFile, setRulesFile] = useState(null);
  const [rules, setRules] = useState([]);
  const [kpi, setKpi] = useState(null);
  const [variance, setVariance] = useState(null);
  const [apiKey, setApiKey] = useState('');
  const [aiResult, setAiResult] = useState('');

  useEffect(()=>{
    if(rulesFile){
      const reader = new FileReader();
      reader.onload = e => {
        try{ setRules(JSON.parse(e.target.result)); }catch(e){ console.error(e); }
      }
      reader.readAsText(rulesFile);
    }
  },[rulesFile]);

  const handleAnalyze = async ()=>{
    if(!csvFile) return alert('Upload CSV first');
    const form = new FormData();
    form.append('file', csvFile);
    form.append('rules', new Blob([JSON.stringify(rules || [])], {type:'application/json'}), 'rules.json');

    try{
      const res = await axios.post('/api/analyze', form, { headers: {'Content-Type': 'multipart/form-data'} });
      setKpi(res.data.kpi);
      setVariance(res.data.variance);
    }catch(err){ console.error(err); alert('Analysis failed') }
  }

  const handleGenerateAI = async ()=>{
    if(!apiKey) return alert('Provide API key');
    try{
      const res = await axios.post('/api/generate-ai', { api_key: apiKey, variance }, { timeout: 120000 });
      setAiResult(res.data.text);
    }catch(err){ console.error(err); alert('AI generation failed') }
  }

  return (
    <Box sx={{background:'#0E1117', minHeight:'100vh', color:'#FAFAFA', p:3}}>
      <Box sx={{display:'flex', justifyContent:'space-between', alignItems:'center', mb:3}}>
        <Box sx={{display:'flex', alignItems:'center'}}>
          <img src="https://cdn-icons-png.flaticon.com/512/2331/2331966.png" alt="logo" style={{height:38, marginRight:12}}/>
          <Typography variant="h6">Financial KPI Variance Analyzer</Typography>
        </Box>
        <Typography sx={{color:'#A0A0A0'}}>💡 Powered by AI Analytics</Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Paper sx={{p:2, background:'#161B22'}}>
            <UploadSection setCsvFile={setCsvFile} setRulesFile={setRulesFile} />
            <RulesEditor rules={rules} setRules={setRules} />
            <Button variant="contained" onClick={handleAnalyze} sx={{mt:2}}>Analyze</Button>

            <Box sx={{mt:3}}>
              <TextField placeholder="Enter GROQ API Key" fullWidth value={apiKey} onChange={e=>setApiKey(e.target.value)} type="password" />
              <Button variant="contained" onClick={handleGenerateAI} sx={{mt:1}}>Generate AI Insights</Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{p:2, minHeight:200, background:'#1C1F26'}}>
            {kpi && <KPICards kpi={kpi} />}
            {kpi && <KPIChart kpi={kpi} />}
            {variance && <VarianceTable variance={variance} />}
            {aiResult && (
              <Box sx={{mt:2,p:2, background:'#111417', borderRadius:2}}>
                <Typography variant="h6">AI Insights</Typography>
                <pre style={{whiteSpace:'pre-wrap'}}>{aiResult}</pre>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      <Box sx={{textAlign:'center', mt:4, color:'#888'}}>© 2025 Banking Analytics Dashboard</Box>
    </Box>
  )
}

export default App;