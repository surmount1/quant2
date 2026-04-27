import ReactEChartsCoreModule from 'echarts-for-react/lib/core';
import { BarChart, LineChart, PieChart } from 'echarts/charts';
import { GridComponent, TooltipComponent } from 'echarts/components';
import type { EChartsCoreOption } from 'echarts/core';
import * as echarts from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';

export type SurfaceChartOption = EChartsCoreOption;

const ReactEChartsCore = (() => {
  let candidate: unknown = ReactEChartsCoreModule;

  while (candidate && typeof candidate === 'object' && 'default' in candidate) {
    candidate = (candidate as { default: unknown }).default;
  }

  return candidate as any;
})();

const registeredCharts = [BarChart, LineChart, PieChart, GridComponent, TooltipComponent, CanvasRenderer];

echarts.use(registeredCharts);

interface ChartProps {
  option: SurfaceChartOption;
  className?: string;
}

export function Chart({ option, className }: ChartProps) {
  return <ReactEChartsCore echarts={echarts} option={option} className={className} notMerge lazyUpdate />;
}
