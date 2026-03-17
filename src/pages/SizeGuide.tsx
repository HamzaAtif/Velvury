import Layout from '@/components/layout/Layout';
import { SIZE_CHART } from '@/lib/data';

export default function SizeGuide() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-[-0.03em] mb-4">Size Guide</h1>
        <p className="text-sm text-muted-foreground mb-8">Find your perfect fit with our comprehensive size chart. All measurements are in inches.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-3 font-semibold">Size</th>
                <th className="text-left py-3 font-semibold">Chest</th>
                <th className="text-left py-3 font-semibold">Waist</th>
                <th className="text-left py-3 font-semibold">Hip</th>
                <th className="text-left py-3 font-semibold">Length</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(SIZE_CHART).map(([size, m]) => (
                <tr key={size} className="border-b border-border">
                  <td className="py-3 font-medium">{size}</td>
                  <td className="py-3 text-muted-foreground">{m.chest}</td>
                  <td className="py-3 text-muted-foreground">{m.waist}</td>
                  <td className="py-3 text-muted-foreground">{m.hip}</td>
                  <td className="py-3 text-muted-foreground">{m.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 p-4 bg-secondary rounded-lg text-sm">
          <p className="font-medium mb-2">How to Measure</p>
          <ul className="space-y-1 text-muted-foreground">
            <li><strong>Chest:</strong> Measure around the fullest part of your chest.</li>
            <li><strong>Waist:</strong> Measure around your natural waistline.</li>
            <li><strong>Hip:</strong> Measure around the widest part of your hips.</li>
            <li><strong>Length:</strong> Measure from shoulder to desired hemline.</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
