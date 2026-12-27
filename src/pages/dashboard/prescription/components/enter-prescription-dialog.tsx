import { useState } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Minus, Plus, Search, Trash2 } from "lucide-react";
import z from "zod";

import { BaseDatePicker } from "@/components/re-useable/base-date-picker";
import { FormField } from "@/components/re-useable/base-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import { useSearchDrugs } from "@/hooks/use-drug";
import { useCreatePrescription } from "@/hooks/use-prescriptoin";

import { DialogFormWrapper } from "../../shared/dialog-form-wrapper";

export function EnterPrescriptionDialog({
  open,
  setOpen,
}: IEnterPrescriptionDialog) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedDrugs, setSelectedDrugs] = useState<Record<string, Drug>>({});

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data: searchResults, isFetching } = useSearchDrugs({
    query: debouncedSearchQuery.trim(),
    page: 1,
  });

  const { mutate, isPending } = useCreatePrescription();

  const drugs = [...((searchResults?.data?.drugs ?? []) as Drug[])].sort(
    (a, b) => Date.parse(a.expiryDate) - Date.parse(b.expiryDate),
  );

  const form = useForm<PrescriptionValues>({
    resolver: zodResolver(ENTER_PRESCRIPTION_SCHEMA),
    defaultValues: {
      patientName: "",
      patientEmail: "",
      doctorName: "",
      issueDate: undefined,
      drugs: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "drugs",
  });

  const items = useWatch({ control: form.control, name: "drugs" });

  const drugsError =
    form.formState.errors.drugs?.root?.message ??
    form.formState.errors.drugs?.message;

  function handleSelectDrug(drug: Drug) {
    setSelectedDrugs((prev) => ({ ...prev, [drug.id]: drug }));
    append({ drugId: drug.id, quantity: 1, dosage: "" });
    form.clearErrors("drugs");
    setSearchQuery("");
    setShowDropdown(false);
  }

  function setQuantity(index: number, quantity: number) {
    form.setValue(`drugs.${index}.quantity`, quantity, {
      shouldValidate: true,
    });
  }

  function resetDialog() {
    form.reset();
    setSearchQuery("");
    setSelectedDrugs({});
    setShowDropdown(false);
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) resetDialog();
    setOpen(nextOpen);
  }

  function onSubmit(data: PrescriptionValues) {
    const payload = {
      ...data,
      issueDate: toISODate(data.issueDate),
      drugs: data.drugs.map((item) => ({
        ...item,
        dosage: item.dosage?.trim() || undefined,
      })),
    };

    mutate(payload, {
      onSuccess: () => {
        handleOpenChange(false);
      },
    });
  }

  return (
    <DialogFormWrapper
      open={open}
      setOpen={handleOpenChange}
      form={form}
      onSubmit={onSubmit}
      title="Enter prescription"
      description="Copy the details from the paper slip. A pharmacist verifies it after you save."
      confirmText="Save for verification"
      isLoading={isPending}
    >
      <div className="space-y-3">
        <div>
          <p className="text-sm font-medium text-[#111827]">Medicines</p>
          <p className="text-xs text-[#6B7280]">
            Results are listed by earliest expiry first.
          </p>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
          <Input
            value={searchQuery}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setShowDropdown(false)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowDropdown(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.preventDefault();
            }}
            placeholder="Search medicine by name"
            aria-label="Search medicine by name"
            className="h-10 w-full border-[#E5E7EB] pl-9"
          />

          {showDropdown && (
            <div
              // Stops the input blurring while the list is clicked or scrolled
              onMouseDown={(e) => e.preventDefault()}
              className="absolute z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-[#E5E7EB] bg-white py-1 shadow-md"
            >
              {drugs.length === 0 && (
                <p className="px-3 py-2 text-sm text-[#6B7280]">
                  {isFetching ? "Searching..." : "No medicines found"}
                </p>
              )}

              {drugs.map((drug) => {
                const added = fields.some((field) => field.drugId === drug.id);
                const expired = isExpired(drug);
                const outOfStock = drug.quantity < 1;

                return (
                  <Button
                    variant="ghost"
                    key={drug.id}
                    type="button"
                    disabled={added || expired || outOfStock}
                    onClick={() => handleSelectDrug(drug)}
                    className="flex h-auto w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm hover:bg-[#F3F4F6]"
                  >
                    <span className="truncate font-medium text-[#111827]">
                      {drug.name}
                    </span>
                    <span className="shrink-0 text-xs text-[#6B7280]">
                      {added
                        ? "Added"
                        : expired
                          ? "Expired"
                          : outOfStock
                            ? "Out of stock"
                            : `${drug.type.toUpperCase()} · ${drug.quantity} in stock`}
                    </span>
                  </Button>
                );
              })}
            </div>
          )}
        </div>

        {fields.map((field, index) => {
          const drug = selectedDrugs[field.drugId];
          if (!drug) return null;

          const quantity = items?.[index]?.quantity ?? 1;
          const daysLeft = getDaysLeft(drug.expiryDate);

          return (
            <div
              key={field.id}
              className="space-y-3 rounded-xl bg-[#F3F4F6] px-4 py-3.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-[#111827]">
                      {drug.name}
                    </p>
                    <span className="rounded-md bg-[#EDE9FE] px-2 py-0.5 text-xs font-medium text-[#6D28D9]">
                      {drug.type.toUpperCase()}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    Batch {drug.batchNumber} · exp{" "}
                    {formatExpiry(drug.expiryDate)}{" "}
                    <span
                      className={
                        drug.condition === "sell_first"
                          ? "font-medium text-[#B45309]"
                          : undefined
                      }
                    >
                      · {daysLeft}d left
                    </span>
                  </p>
                </div>

                <Button
                  variant="ghost"
                  type="button"
                  aria-label={`Remove ${drug.name}`}
                  onClick={() => remove(index)}
                  className="h-9 w-9 shrink-0 text-[#6B7280] hover:text-[#B91C1C]"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <Input
                  {...form.register(`drugs.${index}.dosage`)}
                  placeholder="Dosage, e.g. 1 capsule 3 times daily"
                  aria-label={`Dosage for ${drug.name}`}
                  className="h-9 min-w-0 flex-1 border-[#E5E7EB] bg-white"
                />

                <div className="flex shrink-0 items-center rounded-lg border border-[#E5E7EB] bg-white">
                  <Button
                    variant="ghost"
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity(index, quantity - 1)}
                    className="h-9 w-9 text-[#6B7280] hover:text-[#111827] disabled:opacity-40"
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
                    disabled={quantity >= drug.quantity}
                    onClick={() => setQuantity(index, quantity + 1)}
                    className="h-9 w-9 text-[#6B7280] hover:text-[#111827] disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}

        {drugsError && <p className="text-sm text-red-600">{drugsError}</p>}
      </div>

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

      <FormField form={form} name="patientEmail" label="Patient email">
        {(field) => (
          <Input
            {...field}
            type="email"
            value={(field.value as string) ?? ""}
            placeholder="robert.hale@example.com"
            className="h-10 w-full border-[#E5E7EB]"
          />
        )}
      </FormField>

      <FormField form={form} name="doctorName" label="Prescribing doctor">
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
        name="issueDate"
        label="Date on slip"
        description="Prescriptions are valid for 6 months"
      >
        {(field) => (
          <BaseDatePicker date={field.value as Date} setDate={field.onChange} />
        )}
      </FormField>
    </DialogFormWrapper>
  );
}

// Local date parts, so the day doesn't shift when converted to UTC
function toISODate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function getDaysLeft(expiryDate: string) {
  return Math.max(
    0,
    Math.ceil((Date.parse(expiryDate) - Date.now()) / 86_400_000),
  );
}

function isExpired(drug: Drug) {
  return (
    drug.condition === "expired" || Date.parse(drug.expiryDate) < Date.now()
  );
}

function formatExpiry(expiryDate: string) {
  return new Date(expiryDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function isWithinSixMonths(date: Date) {
  const now = new Date();
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - 6);
  cutoff.setHours(0, 0, 0, 0);
  return date >= cutoff && date <= now;
}

const nameSchema = (label: string) =>
  z
    .string()
    .trim()
    .min(3, { message: `${label} must be at least 3 characters` })
    .max(100, { message: `${label} must be 100 characters or fewer` });

const ENTER_PRESCRIPTION_SCHEMA = z.object({
  patientName: nameSchema("Patient name"),
  patientEmail: z.string().email({ message: "Enter a valid email address" }),
  doctorName: nameSchema("Doctor name"),
  issueDate: z
    .date({ message: "Date on slip is required" })
    .refine(isWithinSixMonths, {
      message: "Date must be within the last 6 months",
    }),
  drugs: z
    .array(
      z.object({
        drugId: z.string().min(1),
        quantity: z.number().int().min(1),
        dosage: z.string(),
      }),
    )
    .min(1, { message: "Add at least one medicine" }),
});

type PrescriptionValues = z.infer<typeof ENTER_PRESCRIPTION_SCHEMA>;

type Drug = {
  id: string;
  name: string;
  expiryDate: string;
  quantity: number;
  batchNumber: string;
  type: "pom" | "otc";
  reorderAt: number;
  pricePerUnit: number;
  condition: "safe" | "sell_first" | "expired";
};

interface IEnterPrescriptionDialog {
  open: boolean;
  setOpen: (open: boolean) => void;
}
