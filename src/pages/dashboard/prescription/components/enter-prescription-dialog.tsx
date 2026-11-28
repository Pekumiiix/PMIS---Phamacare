import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Minus, Plus, Search } from "lucide-react";
import z from "zod";

import { BaseDatePicker } from "@/components/re-useable/base-date-picker";
import { FormField } from "@/components/re-useable/base-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { DialogFormWrapper } from "../../shared/dialog-form-wrapper";

interface IPomMedicineOption {
  id: string;
  name: string;
  classification: "POM";
  packaging: string;
  fefoBatch: string;
  expiryLabel: string;
  daysLeft: number;
  availableStock: number;
}

const POM_MEDICINE_CATALOG: IPomMedicineOption[] = [
  {
    id: "med-amox-500",
    name: "Amoxicillin 500mg",
    classification: "POM",
    packaging: "Capsules × 21",
    fefoBatch: "AMX-2401",
    expiryLabel: "2 Jan 2027",
    daysLeft: 53,
    availableStock: 96,
  },
  {
    id: "med-met-500",
    name: "Metformin 500mg",
    classification: "POM",
    packaging: "Tablets × 28",
    fefoBatch: "MET-1904",
    expiryLabel: "18 Mar 2027",
    daysLeft: 128,
    availableStock: 45,
  },
  {
    id: "med-ator-20",
    name: "Atorvastatin 20mg",
    classification: "POM",
    packaging: "Tablets × 28",
    fefoBatch: "ATV-8812",
    expiryLabel: "10 Apr 2027",
    daysLeft: 151,
    availableStock: 60,
  },
];

export function EnterPrescriptionDialog({
  open,
  setOpen,
}: IEnterPrescriptionDialog) {
  const [searchQuery, setSearchQuery] = useState("Amoxicillin 500mg");
  const [showDropdown, setShowDropdown] = useState(false);

  const form = useForm<z.infer<typeof ENTER_PRESCRIPTION_SCHEMA>>({
    resolver: zodResolver(ENTER_PRESCRIPTION_SCHEMA),
    defaultValues: {
      medicineId: "med-amox-500",
      quantity: 1,
      patientName: "",
      patientDob: undefined,
      prescribingDoctor: "",
      dateOnSlip: new Date("2026-11-06"),
      surgeryOrPractice: "",
    },
  });

  const selectedMedicineId = form.watch("medicineId");
  const quantity = form.watch("quantity");

  const selectedMedicine = useMemo(
    () =>
      POM_MEDICINE_CATALOG.find((med) => med.id === selectedMedicineId) ??
      POM_MEDICINE_CATALOG[0],
    [selectedMedicineId],
  );

  const filteredMedicines = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return POM_MEDICINE_CATALOG;
    return POM_MEDICINE_CATALOG.filter((med) =>
      med.name.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  function handleSelectMedicine(medicine: IPomMedicineOption) {
    form.setValue("medicineId", medicine.id, { shouldValidate: true });
    form.setValue("quantity", 1, { shouldValidate: true });
    setSearchQuery(medicine.name);
    setShowDropdown(false);
  }

  function onSubmit(data: z.infer<typeof ENTER_PRESCRIPTION_SCHEMA>) {
    console.log(data);
    setOpen(false);
  }

  return (
    <DialogFormWrapper
      open={open}
      setOpen={setOpen}
      form={form}
      onSubmit={onSubmit}
      title="Enter prescription"
      description="Copy the details from the paper slip. It saves as RX-0419 and waits for a pharmacist to verify it."
      confirmText="Save for verification"
    >
      <FormField
        form={form}
        name="medicineId"
        label="Medicine"
        description="Batch picked by FEFO — the earliest in-date expiry on the shelf."
      >
        {() => (
          <div className="space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
              <Input
                value={searchQuery}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowDropdown(true);
                }}
                placeholder="Search medicine by name"
                className="h-10 w-full border-[#E5E7EB] pl-9"
              />

              {showDropdown && filteredMedicines.length > 0 && (
                <div className="absolute z-20 mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white py-1 shadow-md">
                  {filteredMedicines.map((med) => (
                    <Button
                      variant="ghost"
                      key={med.id}
                      type="button"
                      onMouseDown={() => handleSelectMedicine(med)}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-[#F3F4F6]"
                    >
                      <span className="font-medium text-[#111827]">
                        {med.name}
                      </span>
                      <span className="text-xs text-[#6B7280]">
                        {med.packaging} · {med.availableStock} in stock
                      </span>
                    </Button>
                  ))}
                </div>
              )}
            </div>

            {selectedMedicine && (
              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F3F4F6] px-4 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-[#111827]">
                      {selectedMedicine.name}
                    </p>
                    <span className="rounded-md bg-[#EDE9FE] px-2 py-0.5 text-xs font-medium text-[#6D28D9]">
                      {selectedMedicine.classification}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    {selectedMedicine.packaging} · batch{" "}
                    {selectedMedicine.fefoBatch} · exp{" "}
                    {selectedMedicine.expiryLabel}{" "}
                    <span className="font-medium text-[#B45309]">
                      · {selectedMedicine.daysLeft}d left
                    </span>
                  </p>
                </div>

                <div className="flex shrink-0 items-center rounded-lg border border-[#E5E7EB] bg-white">
                  <Button
                    variant="ghost"
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() =>
                      form.setValue("quantity", Math.max(1, quantity - 1), {
                        shouldValidate: true,
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center text-[#6B7280] transition-colors hover:text-[#111827] disabled:opacity-40"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </Button>
                  <span className="w-8 text-center text-sm font-medium text-[#111827]">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    type="button"
                    aria-label="Increase quantity"
                    disabled={quantity >= selectedMedicine.availableStock}
                    onClick={() =>
                      form.setValue(
                        "quantity",
                        Math.min(selectedMedicine.availableStock, quantity + 1),
                        { shouldValidate: true },
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center text-[#6B7280] transition-colors hover:text-[#111827] disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </FormField>

      <FormField form={form} name="patientName" label="Patient name">
        {(field) => (
          <Input
            {...field}
            value={(field.value as string) ?? ""}
            placeholder="Robert Hale"
            className="h-10 w-full border-[#E5E7EB]"
          />
        )}
      </FormField>

      <FormField
        form={form}
        name="patientDob"
        label="Patient date of birth (optional)"
      >
        {(field) => (
          <BaseDatePicker date={field.value as Date} setDate={field.onChange} />
        )}
      </FormField>

      <FormField
        form={form}
        name="prescribingDoctor"
        label="Prescribing doctor"
      >
        {(field) => (
          <Input
            {...field}
            value={(field.value as string) ?? ""}
            placeholder="Dr. S. Okoye"
            className="h-10 w-full border-[#E5E7EB]"
          />
        )}
      </FormField>

      <FormField
        form={form}
        name="dateOnSlip"
        label="Date on slip"
        description="Prescriptions are valid for 6 months"
      >
        {(field) => (
          <BaseDatePicker date={field.value as Date} setDate={field.onChange} />
        )}
      </FormField>

      <FormField
        form={form}
        name="surgeryOrPractice"
        label="Surgery or practice (optional)"
      >
        {(field) => (
          <Input
            {...field}
            value={(field.value as string) ?? ""}
            placeholder="Northgate Medical Centre"
            className="h-10 w-full border-[#E5E7EB]"
          />
        )}
      </FormField>
    </DialogFormWrapper>
  );
}

const ENTER_PRESCRIPTION_SCHEMA = z.object({
  medicineId: z.string().min(1, { message: "Medicine is required" }),
  quantity: z.number().min(1, { message: "Quantity must be at least 1" }),
  patientName: z.string().min(1, { message: "Patient name is required" }),
  patientDob: z.date().optional(),
  prescribingDoctor: z
    .string()
    .min(1, { message: "Prescribing doctor is required" }),
  dateOnSlip: z.date({ message: "Date on slip is required" }),
  surgeryOrPractice: z.string().optional(),
});

interface IEnterPrescriptionDialog {
  open: boolean;
  setOpen: (open: boolean) => void;
}
