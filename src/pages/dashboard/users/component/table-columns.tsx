import { useState } from "react";
import { Ellipsis, Key, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { TableCell } from "@/components/ui/table";
import { useRemoveUser, useUpdateProfile } from "@/hooks/use-user";
import type { TRoleType } from "@/types/user.type";

import { ResetPasswordDialog } from "./reset-password-dialog";

export function NameColumn({
  initials,
  fullName,
  username,
}: {
  initials: string;
  fullName: string;
  username: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <p className="size-8 rounded-full flex items-center justify-center bg-[#F5F6F8] text-xs font-semibold leading-4 text-[#101828]">
        {initials}
      </p>

      <div className="flex flex-col">
        <p className="text-sm font-medium leading-5 text-[#101828]">
          {fullName}
        </p>
        <p className="text-xs leading-4 text-[#5B6474]">{username}</p>
      </div>
    </div>
  );
}

const ROLE_CONFIG: Record<TRoleType, IRoleConfig> = {
  cashier: { bg: "#FDECEA", text: "#B42318", label: "Cashier" },
  pharmacist: { bg: "#EAF2FF", text: "#175CD3", label: "Pharmacist" },
  store_manager: { bg: "#FFF6E0", text: "#A15C07", label: "Store Manager" },
  system_admin: { bg: "#F2EEFC", text: "#6941C6", label: "System Admin" },
};

export function RoleColumn({ role }: { role: TRoleType }) {
  return (
    <p
      className="size-fit px-2 py-0.5 rounded-full"
      style={{
        backgroundColor: ROLE_CONFIG[role].bg,
        color: ROLE_CONFIG[role].text,
      }}
    >
      {ROLE_CONFIG[role].label}
    </p>
  );
}

export function StatusColumn({ status, id }: { status: boolean; id: string }) {
  const [isActive, setIsActive] = useState<boolean>(status);

  const { mutate, isPending } = useUpdateProfile();

  function handleStatusChange(newStatus: boolean) {
    setIsActive(newStatus);
    mutate(
      {
        userId: id,
        isActive: newStatus,
      },
      {
        onError: () => {
          setIsActive(!newStatus);
        },
      },
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Switch
        checked={isActive}
        onCheckedChange={handleStatusChange}
        disabled={isPending}
        className="data-checked:bg-[#067647]!"
      />
      <p className="text-xs leading-4 text-[#5B6474]">
        {isActive ? "Active" : "Inactive"}
      </p>
    </div>
  );
}

export function ActionColumn({
  id,
  fullName,
  username,
  role,
  initials,
}: IActionColumnProps) {
  const [open, setOpen] = useState<boolean>(false);

  const { mutate, isPending } = useRemoveUser();

  return (
    <>
      <TableCell className="align-middle">
        <div className="flex items-center justify-end gap-3">
          <div
            onClick={() => {
              setOpen(true);
              console.log(id);
            }}
            className="flex items-center gap-1.5 cursor-pointer"
          >
            <Key size={14} strokeWidth={2} color="#5B6474" />
            <p className="text-xs leading-4 font-medium text-[#5B6474]">
              Reset Password
            </p>
          </div>

          <Popover>
            <PopoverTrigger render={<Button variant="ghost" />}>
              <Ellipsis color="#5B6474" />
            </PopoverTrigger>
            <PopoverContent className="w-fit p-0">
              <Button
                variant="ghost"
                className="w-fit justify-start gap-2 text-[#B42318] hover:bg-[#FDECEA] hover:text-[#B42318]"
                onClick={() => mutate({ userId: id })}
                disabled={isPending}
              >
                <Trash2 size={16} />
                Delete user
              </Button>
            </PopoverContent>
          </Popover>
        </div>
      </TableCell>

      <ResetPasswordDialog
        open={open}
        setOpen={setOpen}
        user={{ name: fullName, username, role, initials, id }}
      />
    </>
  );
}

interface IRoleConfig {
  bg: string;
  text: string;
  label: string;
}

interface IActionColumnProps {
  id: string;
  fullName: string;
  username: string;
  role: TRoleType;
  initials: string;
}
