import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

import { BaseDatePicker } from "@/components/re-useable/base-date-picker";
import { FormField } from "@/components/re-useable/base-form";
import { BaseRadioGroup } from "@/components/re-useable/base-radio-group";
import { Input } from "@/components/ui/input";
import { useCreateBatch } from "@/hooks/use-batch";

import { DialogFormWrapper } from "../../shared/dialog-form-wrapper";

type BatchInput = z.input<typeof ADD_STOCK_BATCH_SCHEMA>;
type BatchOutput = z.output<typeof ADD_STOCK_BATCH_SCHEMA>;

export function AddStockBatchDialog({ open, setOpen }: IAddStockBatchDialog) {
  const { mutate, isPending } = useCreateBatch();

  const form = useForm<BatchInput, unknown, BatchOutput>({
    resolver: zodResolver(ADD_STOCK_BATCH_SCHEMA),
    defaultValues: {
      name: "",
      type: "otc",
      batchNumber: "",
      supplier: "",
      fromOrder: "",
      expiryDate: new Date(),
      quantity: 0,
      capsuleQuantity: 0,
      reorderAt: 10,
      pricePerUnit: 0,
    },
  });

  function onSubmit(data: BatchOutput) {
    mutate(data, {
      onSuccess: () => {
        form.reset();
        setOpen(false);
      },
    });
  }

  return (
    <DialogFormWrapper
      open={open}
      setOpen={setOpen}
      form={form}
      onSubmit={onSubmit}
      title="Add Stock Batch"
      description="Enter what’s printed on the box. Expiry is checked every morning, and the till sells the earliest batch first."
      confirmText={`Add ${form.watch("quantity")} units`}
      isLoading={isPending}
    >
      <FormField form={form} name="name" label="Drug Name">
        {(field) => (
          <Input
            {...field}
            value={field.value as string}
            className="w-full h-10 border-[#E5E7EB]"
          />
        )}
      </FormField>
      <FormField form={form} name="type" label="Drug Type">
        {(field) => (
          <BaseRadioGroup
            value={field.value as string}
            onChange={field.onChange}
            options={[
              {
                value: "otc",
                label: "OTC",
                description: "Over the counter drugs",
              },
              {
                value: "pom",
                label: "POM",
                description: "Prescription only medicine",
              },
            ]}
          />
        )}
      </FormField>
      <FormField form={form} name="batchNumber" label="Batch Number">
        {(field) => (
          <Input
            {...field}
            value={field.value as string}
            className="w-full h-10 border-[#E5E7EB]"
          />
        )}
      </FormField>
      <FormField form={form} name="expiryDate" label="Expiry Date">
        {(field) => (
          <>
            <BaseDatePicker
              date={field.value as Date}
              setDate={field.onChange}
            />
          </>
        )}
      </FormField>
      <FormField form={form} name="quantity" label="Quantity Received">
        {(field) => (
          <Input
            {...field}
            value={field.value as number}
            type="number"
            className="w-full h-10 border-[#E5E7EB]"
          />
        )}
      </FormField>
      <FormField form={form} name="capsuleQuantity" label="Capsule Quantity">
        {(field) => (
          <Input
            {...field}
            value={field.value as number}
            type="number"
            className="w-full h-10 border-[#E5E7EB]"
          />
        )}
      </FormField>
      <FormField form={form} name="reorderAt" label="Reorder At">
        {(field) => (
          <Input
            {...field}
            value={field.value as number}
            type="number"
            className="w-full h-10 border-[#E5E7EB]"
          />
        )}
      </FormField>
      <FormField form={form} name="pricePerUnit" label="Price per unit">
        {(field) => (
          <Input
            {...field}
            value={field.value as number}
            type="number"
            className="w-full h-10 border-[#E5E7EB]"
          />
        )}
      </FormField>
      <FormField form={form} name="supplier" label="Supplier">
        {(field) => (
          <Input
            {...field}
            value={field.value as string}
            className="w-full h-10 border-[#E5E7EB]"
          />
        )}
      </FormField>
      <FormField
        form={form}
        name="fromOrder"
        label="From Order (optional)"
        description="Marks the order as received"
      >
        {(field) => (
          <Input
            {...field}
            value={field.value as string}
            className="w-full h-10 border-[#E5E7EB]"
          />
        )}
      </FormField>
    </DialogFormWrapper>
  );
}

const ADD_STOCK_BATCH_SCHEMA = z.object({
  name: z
    .string({ message: "Name must be a string." })
    .min(1, { message: "Drug name is required" }),
  type: z.enum(["otc", "pom"], { message: "Drug type is required" }),
  batchNumber: z
    .string({ message: "Batch number must be a string." })
    .min(1, { message: "Batch number is required" }),
  expiryDate: z
    .date({ message: "Expiry date must be a valid date." })
    .min(new Date(), { message: "Expiry date is required" }),
  quantity: z.coerce.number().min(1, { message: "Unit received is required" }),
  capsuleQuantity: z.coerce
    .number()
    .min(1, { message: "Unit received is required" }),
  reorderAt: z.coerce.number().min(1, { message: "Unit received is required" }),
  pricePerUnit: z.coerce
    .number()
    .min(1, { message: "Unit received is required" }),
  supplier: z.string().min(1, { message: "Supplier is required" }),
  fromOrder: z.string().optional(),
});

interface IAddStockBatchDialog {
  open: boolean;
  setOpen: (open: boolean) => void;
}
