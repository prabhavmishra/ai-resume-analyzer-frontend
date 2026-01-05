import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface SkillChartProps {
  matchedCount: number;
  missingCount: number;
}

export const SkillChart = ({ matchedCount, missingCount }: SkillChartProps) => {
  const data = [
    { name: 'Matched Skills', value: matchedCount, color: 'hsl(var(--matched))' },
    { name: 'Missing Skills', value: missingCount, color: 'hsl(var(--missing))' },
  ];

  return (
    <div className="bg-card rounded-xl p-5 border border-border shadow-soft">
      <h3 className="font-semibold text-foreground mb-4">Skill Distribution</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '14px'
              }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value) => (
                <span className="text-sm text-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
