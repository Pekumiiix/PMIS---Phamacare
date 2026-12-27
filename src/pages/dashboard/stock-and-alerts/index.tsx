import { useState } from "react";
import { CircleOff, Plus, Truck } from "lucide-react";

import { useGetAlert } from "@/hooks/use-alert";
import { formatTime } from "@/utils/date-utils";

import { DashboardWrapper } from "../shared/dashboard-wrapper";
import { QueryStateWrapper } from "../shared/query-state-wrapper";
import { AddStockBatchDialog } from "./components/add-stock-batch-dialog";
import { AlertContainer } from "./components/alert-container";
import { ExpiredItems } from "./components/expired-items";
import { LowStockItem } from "./components/low-stock-item";
import { NearExpiryItem } from "./components/near-expiry-item";
import { OrderNewDrugsDialog } from "./components/order-new-drug-dialog";

export default function StockAndAlertsPage() {
  const [openStockBatchDialog, setOpenStockBatchDialog] = useState(false);
  const [openOrderNewDrugDialog, setOpenOrderNewDrugDialog] = useState(false);

  const { data: alertData, isLoading, isError, refetch } = useGetAlert();

  return (
    <DashboardWrapper
      page="Stock & alerts"
      description="Tuesday 10 November 2026 · checked against expiry every morning"
      outlineAction={{
        icon: Truck,
        label: "Order new drugs",
        action: () => setOpenOrderNewDrugDialog(true),
      }}
      defaultAction={{
        icon: Plus,
        label: "Add stock batch",
        action: () => setOpenStockBatchDialog(true),
      }}
    >
      <>
        <QueryStateWrapper
          isLoading={isLoading}
          isError={isError}
          isEmpty={false}
          loadingText="Loading alerts and stock report..."
          errorTitle="Failed to load alerts and stock reports"
          errorMessage="Something went wrong. Please try again."
          onRetry={refetch}
        >
          {!!alertData?.data.expiredDrugs.length && (
            <div className="w-full flex flex-col bg-white rounded-[12px] overflow-hidden">
              <div className="flex items-center gap-3 py-4 px-5 bg-[#FDECEA]">
                <CircleOff strokeWidth={2} color="#B42318" size={17} />
                <span className="font-semibold text-base leading-6 text-[#B42318]">
                  {alertData.data.expiredDrugs.length} expired batches on the
                  shelf
                </span>
                <span className="text-sm leading-5 text-[#B42318]">
                  Sales are blocked. Take them off the shelf today.
                </span>
              </div>

              {alertData.data.expiredDrugs.map((item) => (
                <ExpiredItems
                  key={item.id}
                  batch={item.batchNumber}
                  unit={item.quantity}
                  drug={item.name}
                  expired_at={formatTime(item.expiryDate)}
                />
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-8">
            <AlertContainer
              isLowStock={false}
              title="Near expiry — sell these first"
              count={alertData?.data.nearExpiryDrugs.length || 0}
              caption="Within 60 days. FEFO already offers them first at the till."
            >
              <QueryStateWrapper
                isError={false}
                isLoading={false}
                isEmpty={!alertData?.data.nearExpiryDrugs.length}
                emptyMessage="There are currently no drugs that'll expire soon"
              >
                <div className="flex flex-col">
                  {alertData?.data.nearExpiryDrugs.map((item) => (
                    <NearExpiryItem
                      key={item.id}
                      id={item.batchNumber}
                      drug={item.name}
                      unit={item.quantity}
                      days_left={formatTime(item.expiryDate)}
                      expires_at={item.expiryDate}
                    />
                  ))}
                </div>
              </QueryStateWrapper>
            </AlertContainer>

            <AlertContainer
              title="Low stock — reorder"
              count={alertData?.data.lowStockDrugs.length || 0}
              caption="Within 60 days. FEFO already offers them first at the till."
            >
              <QueryStateWrapper
                isError={false}
                isLoading={false}
                isEmpty={!alertData?.data.lowStockDrugs.length}
                emptyMessage="There are currently no low stock drugs"
              >
                <div className="flex flex-col">
                  {alertData?.data.lowStockDrugs.map((item) => (
                    <LowStockItem
                      key={item.id}
                      drug={item.name}
                      suggestion={item.reorderAt}
                      unit_left={item.quantity}
                    />
                  ))}
                </div>
              </QueryStateWrapper>
            </AlertContainer>
          </div>
        </QueryStateWrapper>

        <AddStockBatchDialog
          open={openStockBatchDialog}
          setOpen={setOpenStockBatchDialog}
        />

        <OrderNewDrugsDialog
          open={openOrderNewDrugDialog}
          setOpen={setOpenOrderNewDrugDialog}
        />
      </>
    </DashboardWrapper>
  );
}

const EXPIRED_ITEMS = [
  {
    drug: "Amoxicillin 500mg",
    batch: "AMX-2305",
    unit: 14,
    expired_at: "Expired 4 Nov 2026 · 6d ago",
  },
  {
    drug: "Omeprazole 20mg",
    batch: "OME-2308",
    unit: 9,
    expired_at: "Expired 28 Oct 2026 · 13d ago",
  },
  {
    drug: "Vitamin C 1000mg",
    batch: "VTC-2303",
    unit: 20,
    expired_at: "Expired 8 Nov 2026 · 2d ago",
  },
];

const NEAR_EXPIRY_ITEMS = [
  {
    drug: "Loratadine 10mg",
    id: "LOR-2312",
    unit: 12,
    days_left: "20 days",
    expires_at: "30 Nov 2026",
  },
  {
    drug: "Paracetamol 500mg",
    id: "PCM-2311",
    unit: 48,
    days_left: "22 days",
    expires_at: "2 Dec 2026",
  },
  {
    drug: "Cetirizine 10mg",
    id: "CTZ-2310",
    unit: 25,
    days_left: "40 days",
    expires_at: "20 Dec 2026",
  },
  {
    drug: "Amoxicillin 500mg",
    id: "AMX-2401",
    unit: 36,
    days_left: "53 days",
    expires_at: "2 Jan 2027",
  },
];

const LOW_STOCK_ITEMS = [
  {
    drug: "Loratadine 10mg",
    suggestion: 30,
    unit_left: 12,
  },
  {
    drug: "Metformin 500mg",
    suggestion: 25,
    unit_left: 8,
  },
  {
    drug: "Vitamin C 1000mg",
    suggestion: 20,
    unit_left: 0,
  },
];
