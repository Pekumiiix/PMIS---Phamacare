import { Download, Printer, TrendingUp } from "lucide-react";
import { Bar, BarChart, XAxis } from "recharts";

import {
  BaseTable,
  type TableColumn,
} from "@/components/re-useable/base-table";
import { type ChartConfig, ChartContainer } from "@/components/ui/chart";
import { useGetReport } from "@/hooks/use-report";

import { DashboardWrapper } from "../shared/dashboard-wrapper";
import { QueryStateWrapper } from "../shared/query-state-wrapper";
import { PerformanceContainer } from "./components/perfomance-container";
import { StatsContainer } from "./components/stats-container";
import { DrugNameColumn, StaffNameColumn } from "./components/table-columns";

export default function DailyReportPage() {
  const { data, isLoading, isError, refetch } = useGetReport();

  const TOP_SELLER_DATA: ITopSellerData[] = (data?.data.topSellers || []).map(
    (item) => ({
      id: item.name,
      drug: <DrugNameColumn name={item.name} type={item.type} />,
      unit: item.units,
      takings: `£${item.takings}`,
    }),
  );

  const TOP_STAFF_DATA: ITopStaffData[] = (data?.data.byStaffMember || []).map(
    (item) => ({
      id: item.id,
      name: <StaffNameColumn name={item.name} role={item.role} />,
      sales: item.salesCount,
      takings: `£${item.takings}`,
    }),
  );

  const chartData = (data?.data.salesByHour || []).map((item) => ({
    hour: item.hour,
    sales: item.salesCount,
  }));

  return (
    <DashboardWrapper
      page="Daily report"
      description="View your daily report here."
      outlineAction={{
        icon: Download,
        label: "Export CSV",
        action: () => console.log("Button clicked"),
      }}
      defaultAction={{
        icon: Printer,
        label: "Print report",
        action: () => console.log("Button clicked"),
      }}
    >
      <QueryStateWrapper
        isLoading={isLoading}
        isError={isError}
        isEmpty={false}
        loadingText="Loading report..."
        errorTitle="Failed to load report"
        errorMessage="Something went wrong while fetching report. Please try again."
        onRetry={refetch}
      >
        <div className="flex gap-8">
          <div className="basis-2/6 flex flex-col gap-7">
            <div className="flex flex-col">
              <p className="text-sm leading-5 text-[#5B6474] mb-1">
                Takings so far today
              </p>
              <p className="text-5xl leading-12 font-semibold text-[#101828] mb-2">
                £{data?.data.takings}
              </p>

              <div className="flex items-center gap-1.5">
                <TrendingUp size={16} strokeWidth={2} color="#067647" />
                <p className="text-sm leading-5 text-[#067647]">
                  {data?.data.percentageChange || 0}% vs. yesterday’s £
                  {data?.data.yesterdayTakings}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <StatsContainer name="Sales" value={data?.data.salesCount || 0} />
              <StatsContainer
                name="Items sold"
                value={data?.data.itemsSoldCount || 0}
              />
              <StatsContainer
                name="POM sales"
                value={data?.data.pomSalesCount || 0}
              />
              <StatsContainer
                name="Blocked (expired)"
                value={data?.data.blockedExpiredCounts || 0}
                className="text-[#B42318]"
              />
            </div>
          </div>
          <div className="basis-4/6 flex flex-col gap-5">
            <p className="text-base leading-6 font-semibold text-[#1A2A44]">
              Sales by hour
            </p>

            <ChartContainer config={chartConfig} className="h-53 w-full">
              <BarChart
                accessibilityLayer
                data={
                  !data?.data.salesByHour.length ? fallbackChartData : chartData
                }
              >
                <XAxis
                  dataKey="hour"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={true}
                  // tickFormatter={(value) => value.slice(0, 3)}
                />
                <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
              </BarChart>
            </ChartContainer>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10">
          <PerformanceContainer name="Top sellers">
            <QueryStateWrapper
              isLoading={false}
              isError={false}
              isEmpty={!data?.data.topSellers.length}
              emptyMessage="There are no data available at the moment."
            >
              <BaseTable
                columns={TOP_SELLER_COLUMNS}
                data={TOP_SELLER_DATA}
                keyExtractor={(row) => row.id}
                classNames={{
                  tableHeader: "[&_tr]:border-[#E3E6EB]",
                  tableHead: "text-xs font-medium leading-4 text-[#5B6474]",
                  tableRow: "border-[#E3E6EB]",
                }}
              />
            </QueryStateWrapper>
          </PerformanceContainer>
          <PerformanceContainer name="By staff member">
            <QueryStateWrapper
              isLoading={false}
              isError={false}
              isEmpty={!data?.data.byStaffMember.length}
              emptyMessage="There are no data available at the moment."
            >
              <BaseTable
                columns={TOP_STAFF_COLUMNS}
                data={TOP_STAFF_DATA}
                keyExtractor={(row) => row.id}
                classNames={{
                  tableHeader: "[&_tr]:border-[#E3E6EB]",
                  tableHead: "text-xs font-medium leading-4 text-[#5B6474]",
                  tableRow: "border-[#E3E6EB]",
                }}
              />
            </QueryStateWrapper>
          </PerformanceContainer>
        </div>
      </QueryStateWrapper>
    </DashboardWrapper>
  );
}

const chartConfig = {
  sales: {
    label: "Sales",
    color: "#1A2A44",
  },
} satisfies ChartConfig;

const fallbackChartData = [
  { hour: 8, sales: 0 },
  { hour: 9, sales: 0 },
  { hour: 10, sales: 0 },
  { hour: 11, sales: 0 },
  { hour: 12, sales: 0 },
  { hour: 13, sales: 0 },
  { hour: 14, sales: 0 },
  { hour: 15, sales: 0 },
  { hour: 16, sales: 0 },
  { hour: 17, sales: 0 },
];

const TOP_SELLER_COLUMNS: TableColumn<ITopSellerData>[] = [
  { key: "drug", label: "Drug" },
  { key: "unit", label: "Unit" },
  { key: "takings", label: "Takings" },
];

const TOP_STAFF_COLUMNS: TableColumn<ITopStaffData>[] = [
  { key: "name", label: "Name" },
  { key: "sales", label: "Sales" },
  { key: "takings", label: "Takings" },
];

interface ITopSellerData {
  id: string;
  drug: React.ReactElement;
  unit: number;
  takings: string;
}

interface ITopStaffData {
  id: string;
  name: React.ReactElement;
  sales: number;
  takings: string;
}
