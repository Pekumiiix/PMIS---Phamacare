import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function PasswordInput({ value, onChange }: IPasswordInput) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full h-fit">
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={showPassword ? "text" : "password"}
        className="h-11"
      />
      <Button
        variant="ghost"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm leading-5 text-[#5B6474] cursor-pointer p-0 size-fit"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? (
          <EyeOff className="size-4" />
        ) : (
          <Eye className="size-4" />
        )}
      </Button>
    </div>
  );
}

interface IPasswordInput {
  value: string;
  onChange: (value: string) => void;
}
