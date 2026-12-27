import { useState } from "react";
import { useSearchParams } from "react-router";
import { Check, Plus, Stethoscope, StickyNote, User, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  useGetPrescriptionById,
  useGetPrescriptions,
  useUpdatePrescriptionStatus,
} from "@/hooks/use-prescriptoin";
import { useAuth } from "@/providers/auth-provider";
import type { IGetPrescriptionByIdResponse } from "@/types/prescription.type";
import { formatTime } from "@/utils/date-utils";

import { DashboardWrapper } from "../shared/dashboard-wrapper";
import { DrugTypeBadge } from "../shared/drug-type-badge";
import { QueryStateWrapper } from "../shared/query-state-wrapper";
import { EnterPrescriptionDialog } from "./components/enter-prescription-dialog";
import { PrescriptionItem } from "./components/prescription-item";
import { PrescriptionStatusContainer } from "./components/prescription-status-container";
import { RecordContainer } from "./components/record-container";

export default function PrescriptionPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [showEnterPrescriptionDialog, setShowEnterPrescriptionDialog] =
    useState(false);

  const {
    data: prescriptionsData,
    isLoading: isLoadingPrescriptions,
    isError: errorGettingPrescriptions,
    refetch: refetchPrescription,
  } = useGetPrescriptions();

  const prescriptionId = searchParams.get("prescriptionId") || "";

  const {
    data: prescriptionDetailsData,
    isLoading: isLoadingPrescriptionDetails,
    isError: errorGettingPrescriptionDetails,
    refetch: refetchPrescriptionDetails,
  } = useGetPrescriptionById({ prescriptionId });

  const prescription = prescriptionDetailsData?.data as
    IGetPrescriptionByIdResponse | undefined;

  const isPending = !!prescriptionsData?.data.pendingPrescriptions.some(
    (item) => item.id === prescription?.id,
  );

  function closeDetails() {
    setSearchParams((params) => {
      params.delete("prescriptionId");
      return params;
    });
  }

  return (
    <DashboardWrapper
      page="Prescriptions"
      description="Manage POM sales here"
      defaultAction={{
        icon: Plus,
        label: "Enter Prescription",
        action: () => setShowEnterPrescriptionDialog(true),
      }}
      className="px-0 pt-0"
    >
      <>
        <QueryStateWrapper
          isLoading={isLoadingPrescriptions}
          isError={errorGettingPrescriptions}
          isEmpty={
            !prescriptionsData?.data.pendingPrescriptions.length &&
            !prescriptionsData?.data.checkedPrescriptions.length
          }
          loadingText="Loading prescriptions..."
          errorTitle="Failed to fetch prescriptions"
          errorMessage="Something went wrong while fetching prescriptions. Please try again."
          emptyTitle="No prescriptions found"
          emptyMessage="There are no prescriptions available at the moment."
          onRetry={refetchPrescription}
          className="mt-7 w-[90%] ml-[5%]"
        >
          <div className="min-h-full flex flex-row">
            <div className="basis-2/6 flex flex-col border-r border-[#E3E6EB]">
              {!!prescriptionsData?.data.pendingPrescriptions.length && (
                <PrescriptionStatusContainer status="Waiting for check">
                  {prescriptionsData?.data.pendingPrescriptions.map((item) => (
                    <PrescriptionItem
                      key={item.id}
                      id={item.id}
                      name={item.patientName}
                      drug={item.drugs[0]?.name}
                      unit={item.drugs[0]?.quantity}
                      time={formatTime(item.createdAt)}
                    />
                  ))}
                </PrescriptionStatusContainer>
              )}
              <PrescriptionStatusContainer status="Checked">
                {prescriptionsData?.data.checkedPrescriptions.length ? (
                  prescriptionsData?.data.checkedPrescriptions.map((item) => (
                    <PrescriptionItem
                      key={item.id}
                      id={item.id}
                      name={item.patientName}
                      drug={item.drugs[0]?.name}
                      unit={item.drugs[0]?.quantity}
                      time={formatTime(item.createdAt)}
                      status={item.status}
                    />
                  ))
                ) : (
                  <p className="text-sm leading-5 text-[#5B6474] px-5">
                    No checked prescriptions available
                  </p>
                )}
              </PrescriptionStatusContainer>
            </div>

            <div className="basis-4/6 min-w-0 flex flex-col">
              {!prescriptionId ? (
                <p className="m-auto text-sm leading-5 text-[#5B6474]">
                  Select a prescription to see its details
                </p>
              ) : (
                <>
                  <div className="flex justify-end px-4 pt-4">
                    <Button
                      variant="ghost"
                      type="button"
                      aria-label="Close prescription details"
                      onClick={closeDetails}
                      className="h-9 w-9 text-[#5B6474]"
                    >
                      <X size={18} />
                    </Button>
                  </div>

                  <QueryStateWrapper
                    isLoading={isLoadingPrescriptionDetails}
                    isError={errorGettingPrescriptionDetails}
                    isEmpty={!prescription}
                    loadingText="Loading prescription details..."
                    errorTitle="Failed to fetch prescription details"
                    errorMessage="Something went wrong while fetching prescription details. Please try again."
                    emptyTitle="Prescription not found"
                    emptyMessage="This prescription could not be found."
                    onRetry={refetchPrescriptionDetails}
                  >
                    {prescription && (
                      <PrescriptionDetailsView
                        prescription={prescription}
                        isPending={isPending}
                      />
                    )}
                  </QueryStateWrapper>
                </>
              )}
            </div>
          </div>
        </QueryStateWrapper>

        <EnterPrescriptionDialog
          open={showEnterPrescriptionDialog}
          setOpen={setShowEnterPrescriptionDialog}
        />
      </>
    </DashboardWrapper>
  );
}

function PrescriptionDetailsView({
  prescription,
  isPending,
}: {
  prescription: IGetPrescriptionByIdResponse;
  isPending: boolean;
}) {
  const { user } = useAuth();

  const { mutate: updatePrescriptionStatus, isPending: isUpdating } =
    useUpdatePrescriptionStatus();

  function handleClick(status: "verified" | "rejected") {
    updatePrescriptionStatus({
      prescriptionId: prescription.id,
      status,
    });
  }

  return (
    <div className="flex flex-col gap-7 pb-8 px-10">
      <div className="flex flex-col">
        <div className="flex items-center gap-3 mb-2">
          <p className="text-sm leading-5 text-[#5B6474]">{prescription.id}</p>
          <p className="bg-[#F2EEFC] rounded-full px-2 py-0.75 text-xs leading-4 font-medium text-[#6941C6] capitalize">
            {isPending ? "Awaiting check" : prescription.status}
          </p>
        </div>
        <p className="text-2xl leading-8 font-semibold text-[#101828] mb-1">
          {prescription.patientName}
        </p>
        <p className="text-sm leading-5 text-[#5B6474]">
          Entered
          {prescription.createdBy && ` by ${prescription.createdBy.fullName}`}
          {" at "}
          {formatTime(prescription.createdAt)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-5 py-6.25 border-t border-[#E3E6EB]">
        <RecordContainer icon={User} title="Patient">
          <p className="text-base leading-6 font-medium text-[#101828]">
            {prescription.patientName}
          </p>
          <p className="text-sm leading-5 text-[#5B6474] -mt-2 break-all">
            {prescription.patientEmail}
          </p>
        </RecordContainer>
        <RecordContainer icon={Stethoscope} title="Prescribing doctor">
          <p className="text-base leading-6 font-medium text-[#101828]">
            {prescription.doctorName}
          </p>
        </RecordContainer>

        <div className="col-span-2">
          <RecordContainer icon={StickyNote} title="Medicines">
            <div className="flex flex-col divide-y divide-[#E3E6EB]">
              {prescription.drugs.map((drug) => (
                <div
                  key={drug.id}
                  className="flex items-start justify-between gap-6 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <p className="text-base leading-6 font-medium text-[#101828]">
                        {drug.name}
                      </p>
                      <DrugTypeBadge type={drug.type} />
                    </div>
                    <p className="text-sm leading-5 text-[#5B6474]">
                      {!!drug.capsuleQuantity &&
                        `Capsules × ${drug.capsuleQuantity} · `}
                      qty {drug.quantity}
                    </p>
                    {drug.dosage && (
                      <p className="text-sm leading-5 text-[#5B6474]">
                        {drug.dosage}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-base leading-6 font-medium text-[#101828]">
                      {drug.batchNumber}
                    </p>
                    <p className="text-sm leading-5 text-[#5B6474]">
                      Exp {formatExpiry(drug.expiryDate)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RecordContainer>
        </div>
      </div>

      {isPending && user?.role === "pharmacist" && (
        <div className="flex flex-col gap-2.25 py-6.25 border-t border-[#E3E6EB]">
          <div className="flex items-center gap-2">
            <Button
              onClick={() => handleClick("verified")}
              disabled={isUpdating}
              className="w-45 h-10 rounded-[8px] bg-[#067647] hover:bg-[#067647]/95 text-sm leading-5 font-medium text-white"
            >
              <Check size={16} strokeWidth={2} />
              Verify prescription
            </Button>
            <Button
              onClick={() => handleClick("rejected")}
              disabled={isUpdating}
              variant="outline"
              className="w-25 h-10 border-[#CFD4DC]"
            >
              <X strokeWidth={2} />
              Reject
            </Button>
          </div>
          <p className="text-xs leading-4 text-[#5B6474]">
            Check the paper slip matches patient, doctor and medicine.
          </p>
        </div>
      )}
    </div>
  );
}

function formatExpiry(expiryDate: string) {
  return new Date(expiryDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
