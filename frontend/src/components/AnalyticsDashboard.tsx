import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { BarChart3, Clock, ShieldCheck, Users } from "lucide-react";

const sessionData = [
  { day: "Mon", sessions: 4, mood: 62, confidence: 82, duration: 18 },
  { day: "Tue", sessions: 6, mood: 68, confidence: 86, duration: 22 },
  { day: "Wed", sessions: 5, mood: 64, confidence: 79, duration: 19 },
  { day: "Thu", sessions: 8, mood: 72, confidence: 91, duration: 28 },
  { day: "Fri", sessions: 7, mood: 76, confidence: 88, duration: 25 },
  { day: "Sat", sessions: 3, mood: 70, confidence: 76, duration: 15 },
];

const riskData = [
  { name: "Low", value: 68 },
  { name: "Medium", value: 22 },
  { name: "High", value: 10 },
];

export default function AnalyticsDashboard() {
  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div>
          <h2>Analytics Dashboard</h2>
          <p>Therapy session trends and clinical insights</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <Users size={20} />
          <div>
            <p>Total Sessions</p>
            <h3>128</h3>
          </div>
        </div>

        <div className="stat-card">
          <Clock size={20} />
          <div>
            <p>Avg Duration</p>
            <h3>42 min</h3>
          </div>
        </div>

        <div className="stat-card">
          <ShieldCheck size={20} />
          <div>
            <p>Low Risk</p>
            <h3>68%</h3>
          </div>
        </div>

        <div className="stat-card">
          <BarChart3 size={20} />
          <div>
            <p>Mood Score</p>
            <h3>72%</h3>
          </div>
        </div>
      </div>

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Sessions per Day</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={sessionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sessions" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Mood Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={sessionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="mood" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={riskData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label
              >
                {riskData.map((_entry, index) => (
                  <Cell key={index} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>AI Confidence Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={sessionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="confidence" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Average Duration</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={sessionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="duration" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Clinical Insights</h3>
          <div className="insight-list">
            <p>Sleep-related issues appeared in 42% of sessions.</p>
            <p>Anxiety triggers were detected most often during weekday sessions.</p>
            <p>High-risk alerts remained low this week.</p>
            <p>Average session quality improved by 14% this week.</p>
          </div>
        </div>
      </div>
    </div>
  );
}