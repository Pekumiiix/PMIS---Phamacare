import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

import { ROLE_CONFIG } from "@/components/constants/role-config";
import { FormField } from "@/components/re-useable/base-form";
import { PasswordInput } from "@/components/re-useable/password-input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useResetPassword } from "@/hooks/use-user";
import type { TRoleType } from "@/types/user.type";

import { DialogFormWrapper } from "../../shared/dialog-form-wrapper";

export function ResetPasswordDialog({
  open,
  setOpen,
  user,
}: IResetPasswordDialog) {
  const { mutate, isPending } = useResetPassword();

  const firstName = user.name.trim().split(/\s+/)[0] || user.name;

  const form = useForm<z.infer<typeof RESET_PASSWORD_SCHEMA>>({
    resolver: zodResolver(RESET_PASSWORD_SCHEMA),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
      signOutNow: true,
    },
  });

  function onSubmit(data: z.infer<typeof RESET_PASSWORD_SCHEMA>) {
    mutate(
      {
        userId: user.id,
        newPassword: data.newPassword,
        signUserOut: data.signOutNow,
        confirmPassword: data.confirmPassword,
      },
      {
        onSuccess: () => {
          form.reset();
          setOpen(false);
        },
      },
    );
  }

  return (
    <DialogFormWrapper
      open={open}
      setOpen={setOpen}
      form={form}
      onSubmit={onSubmit}
      title={`Reset password for ${firstName}`}
      description="Their current password stops working as soon as you reset it."
      confirmText="Reset password"
      isLoading={isPending}
    >
      <div className="flex items-center justify-between rounded-xl bg-[#F3F4F6] px-4 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-sm font-medium text-[#111827]">
            {user.initials}
          </div>
          <div>
            <p className="text-sm font-medium text-[#111827]">{user.name}</p>
            <p className="font-mono text-xs text-[#6B7280]">{user.username}</p>
          </div>
        </div>

        <span className="rounded-md bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-medium text-[#B91C1C]">
          {ROLE_CONFIG[user.role]}
        </span>
      </div>

      <FormField form={form} name="newPassword" label="New password">
        {(field) => (
          <PasswordInput
            value={field.value as string}
            onChange={field.onChange}
          />
        )}
      </FormField>

      <FormField form={form} name="confirmPassword" label="Confirm password">
        {(field) => (
          <PasswordInput
            value={field.value as string}
            onChange={field.onChange}
          />
        )}
      </FormField>

      <FormField form={form} name="signOutNow">
        {(field) => (
          <Label className="flex cursor-pointer items-start gap-3 pt-1">
            <Checkbox
              checked={field.value as boolean}
              onCheckedChange={(checked) => field.onChange(Boolean(checked))}
              className="mt-0.5 border-[#111827] data-[state=checked]:bg-[#111827] data-[state=checked]:text-white"
            />
            <div className="space-y-0.5">
              <p className="text-sm font-medium leading-none text-[#111827]">
                Sign {firstName} out of the till now
              </p>
              <p className="text-xs text-[#6B7280]">
                Any sale in progress on their session is held, not lost.
              </p>
            </div>
          </Label>
        )}
      </FormField>
    </DialogFormWrapper>
  );
}

const RESET_PASSWORD_SCHEMA = z
  .object({
    newPassword: z
      .string({ message: "Provide a valid password." })
      .min(8, { message: "Password must be at least 8 characters long" })
      .regex(/[a-z]/, {
        message: "Password must contain at least one lowercase letter",
      })
      .regex(/[A-Z]/, {
        message: "Password must contain at least one uppercase letter",
      })
      .regex(/[0-9]/, { message: "Password must contain at least one number" })
      .regex(/[^a-zA-Z0-9]/, {
        message: "Password must contain at least one special character",
      }),
    confirmPassword: z.string({ message: "Please confirm your password." }),
    signOutNow: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
    }
  });

interface IResetPasswordDialog {
  open: boolean;
  setOpen: (open: boolean) => void;
  user: {
    id: string;
    name: string;
    username: string;
    role: TRoleType;
    initials: string;
  };
}
