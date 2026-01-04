//import React from 'react';
//import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
//
//const KPIChart = ({ data, metric }) => {
//  if (!data || data.length === 0) return <p>No data available for {metric}</p>;
//
//  return (
//    <ResponsiveContainer width="100%" height={300}>
//      <LineChart data={data}>
//        <CartesianGrid strokeDasharray="3 3" />
//        <XAxis dataKey="month" />
//        <YAxis />
//        <Tooltip />
//        <Line type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={2} />
//      </LineChart>
//    </ResponsiveContainer>
//  );
//};
//
//export default KPIChart;


import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

const KPIChart = ({ data, metric }) => {
  if (!data || data.length === 0) {
    return (
      <p style={{ color: '#ffe600', backgroundColor: '#333333', padding: '10px', borderRadius: '8px' }}>
        No data available for {metric}
      </p>
    );
  }

  return (
    <div style={{ backgroundColor: '#333333', padding: '16px', borderRadius: '12px' }}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid stroke="#555555" strokeDasharray="3 3" /> {/* subtle grid on dark bg */}
          <XAxis
            dataKey="month"
            stroke="#ffe600"
            tick={{ fill: '#ffe600' }}
          />
          <YAxis
            stroke="#ffe600"
            tick={{ fill: '#ffe600' }}
          />
          <Tooltip
            contentStyle={{ backgroundColor: '#333333', border: '1px solid #ffe600', color: '#ffe600' }}
            labelStyle={{ color: '#ffe600' }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#ffe600"
            strokeWidth={2}
            dot={{ stroke: '#ffe600', strokeWidth: 2, fill: '#ffe600' }}
            activeDot={{ r: 6, stroke: '#ffe600', strokeWidth: 2, fill: '#ffe600' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default KPIChart;
