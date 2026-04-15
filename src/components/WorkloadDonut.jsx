import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import './WorkloadDonut.css';

// need this constant to convert degrees → radians for the label positioning
const RADIAN = Math.PI / 180;

/*
  Custom label renderer that places percentage text inside each
  donut segment. We position it at the midpoint of the arc so
  it stays centred even when the chart resizes.
*/
function renderLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }) {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x} y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize="11"
      fontWeight="600"
    >
      {`${(percent * 100).toFixed(1)}%`}
    </text>
  );
}

// custom legend on the right side of the chart — stacked vertically
function DonutLegend({ payload }) {
  return (
    <div className="donut-legend">
      {payload.map((entry, i) => (
        <div className="donut-legend-item" key={i}>
          <span
            className="donut-legend-color"
            style={{ backgroundColor: entry.color }}
          />
          <span className="donut-legend-label">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

/*
  Donut chart wrapper — receives data from the dashboard
  (array of { name, value, color }).
  cx="35%" shifts the pie leftward so the legend fits on the right.
*/
export default function WorkloadDonut({ data }) {
  return (
    <div className="donut-container" id="workload-donut-chart">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="35%"
            cy="50%"
            innerRadius={50}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
            labelLine={false}
            label={renderLabel}
            animationBegin={0}
            animationDuration={800}
          >
            {data.map((entry, idx) => (
              <Cell key={idx} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            formatter={(val) => [`${val}%`, '']}
            contentStyle={{
              borderRadius: '8px',
              border: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,.12)',
              fontSize: '12px'
            }}
          />
          <Legend
            content={<DonutLegend />}
            verticalAlign="middle"
            align="right"
            layout="vertical"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
