//import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
//
//export default function KpiChart({ data }) {
//  return (
//    <div className="bg-white rounded-2xl shadow-md p-4 w-full">
//      <h3 className="text-gray-700 mb-3 font-semibold">KPI Trends</h3>
//      <ResponsiveContainer width="100%" height={300}>
//        <LineChart data={data}>
//          <XAxis dataKey="month" />
//          <YAxis />
//          <Tooltip />
//          <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} />
//        </LineChart>
//      </ResponsiveContainer>
//    </div>
//  );
//}

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function KpiChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <p style={{ color: '#ffe600', backgroundColor: '#333333', padding: '10px', borderRadius: '8px' }}>
        No KPI data available
      </p>
    );
  }

  return (
    <div
      style={{
        backgroundColor: '#333333',
        borderRadius: '16px',
        padding: '16px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
        width: '100%',
      }}
    >
      <h3 style={{ color: '#ffe600', marginBottom: '12px', fontWeight: '600' }}>KPI Trends</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="month" stroke="#ffe600" tick={{ fill: '#ffe600' }} />
          <YAxis stroke="#ffe600" tick={{ fill: '#ffe600' }} />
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
}
