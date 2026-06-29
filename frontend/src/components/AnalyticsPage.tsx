import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Clock3,
  Brain,
} from "lucide-react";
import { getSessions } from "../services/api";

export default function AnalyticsPage() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await getSessions();
    setSessions(data);
  }

  const analytics = useMemo(() => {
    const total = sessions.length;

    const highRisk = sessions.filter(
      (s: any) => s.risk?.level === "High"
    ).length;

    const avgDuration =
      total === 0
        ? 0
        : Math.round(
            sessions.reduce(
              (sum: number, s: any) => sum + (s.duration || 0),
              0
            ) / total
          );

    const avgConfidence =
      total === 0
        ? 0
        : Math.round(
            sessions.reduce(
              (sum: number, s: any) => sum + (s.risk?.confidence || 0),
              0
            ) / total
          );

    return {
      total,
      highRisk,
      avgDuration,
      avgConfidence,
    };
  }, [sessions]);

  return (
    <div className="analytics-page">

      <div className="analytics-header">
        <h1>Clinical Analytics</h1>
        <p>Overview of therapy sessions and AI insights.</p>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <Activity />
          <h2>{analytics.total}</h2>
          <p>Total Sessions</p>
        </div>

        <div className="stat-card">
          <AlertTriangle />
          <h2>{analytics.highRisk}</h2>
          <p>High Risk Sessions</p>
        </div>

        <div className="stat-card">
          <Clock3 />
          <h2>{analytics.avgDuration}s</h2>
          <p>Average Duration</p>
        </div>

        <div className="stat-card">
          <Brain />
          <h2>{analytics.avgConfidence}%</h2>
          <p>AI Confidence</p>
        </div>

      </div>

    </div>
  );
}