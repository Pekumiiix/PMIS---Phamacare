import { useState } from "react";
import { PlusIcon } from "lucide-react";

import {
  BaseTable,
  type TableColumn,
} from "@/components/re-useable/base-table";
import { useGetUsers } from "@/hooks/use-user";
import { formatTime } from "@/utils/date-utils";

import { DashboardWrapper } from "../shared/dashboard-wrapper";
import { QueryStateWrapper } from "../shared/query-state-wrapper";
import { AddUserDialog } from "./component/add-user-dialog";
import {
  ActionColumn,
  NameColumn,
  RoleColumn,
  StatusColumn,
} from "./component/table-columns";

export default function UsersPage() {
  const [openUserDialog, setOpenUserDialog] = useState(false);

  const { data, isLoading, isError, refetch } = useGetUsers();

  const TABLE_DATA: UserRow[] = (data?.data.users || []).map((user) => ({
    id: user.id,
    name: (
      <NameColumn
        initials={user.initials}
        fullName={user.fullName}
        username={user.username}
      />
    ),
    role: <RoleColumn role={user.role} />,
    "last-sign-in": formatTime(user.lastLoginAt || ""),
    status: <StatusColumn status={user.isActive} id={user.id} />,
  }));

  return (
    <DashboardWrapper
      page="Users"
      description="Manage users and their access to the system."
      defaultAction={{
        icon: PlusIcon,
        label: "Add User",
        action: () => {
          setOpenUserDialog(true);
        },
      }}
    >
      <>
        <QueryStateWrapper
          isLoading={isLoading}
          isError={isError}
          isEmpty={!TABLE_DATA.length}
          loadingText="Loading audit logs..."
          errorTitle="Failed to load users"
          errorMessage="Something went wrong while fetching users. Please try again."
          emptyTitle="No users found"
          emptyMessage="There are no users available at the moment."
          onRetry={refetch}
        >
          <BaseTable
            columns={TABLE_COLUMNS}
            data={TABLE_DATA}
            keyExtractor={(row) => row.id}
            extraCell={(row) => {
              const user = data?.data.users.find((user) => user.id === row.id);
              if (!user) return null;
              return (
                <ActionColumn
                  id={row.id}
                  fullName={user.fullName}
                  username={user.username}
                  role={user.role}
                  initials={user.initials}
                />
              );
            }}
            classNames={{
              table: "border-2 border-[#E3E6EB] bg-white rounded-[12px]",
              tableHeader: "[&_tr]:border-[#E3E6EB]",
              tableHead: "text-xs font-medium leading-4 text-[#5B6474]",
              tableRow: "border-[#E3E6EB]",
            }}
          />
        </QueryStateWrapper>

        <div className="flex flex-col gap-3">
          <p className="text-base font-semibold leading-6 text-[#101828]">
            What each role can do
          </p>

          {ROLE_DETAILS.map((item) => (
            <div
              key={item.role}
              className="flex items-center py-2.5 border-t border-[#E3E6EB]"
            >
              <p className="w-40 text-sm font-medium leading-5 text-[#101828]">
                {item.role}
              </p>
              <p className="text-sm leading-5 text-[#5B6474]">{item.acess}</p>
            </div>
          ))}
        </div>

        <AddUserDialog open={openUserDialog} setOpen={setOpenUserDialog} />
      </>
    </DashboardWrapper>
  );
}

const TABLE_COLUMNS: TableColumn<UserRow>[] = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "last-sign-in", label: "Last Sign In" },
  { key: "status", label: "Status" },
];

const ROLE_DETAILS = [
  {
    role: "Cashier",
    acess: "Sell, scan, print receipts, enter POM details",
  },
  {
    role: "Pharmacist",
    acess: "Everything a cashier can, plus verify prescriptions",
  },
  {
    role: "Store Manager",
    acess: "Stock alerts, add batches, order drugs, daily reports",
  },
  {
    role: "System Admin",
    acess: "Manage users and read the audit trail",
  },
];

interface UserRow {
  id: string;
  name: React.ReactNode;
  role: React.ReactNode;
  "last-sign-in": string;
  status: React.ReactNode;
}
