import { ComponentPropsWithoutRef, ElementType } from "react";
import React, { ReactNode } from "react";

type ElementPropType<
  E extends ElementType,
  K extends keyof ComponentPropsWithoutRef<E>
> = ComponentPropsWithoutRef<E>[K];

type ButtonPropType<K extends keyof ComponentPropsWithoutRef<"button">> =
  ElementPropType<"button", K>;

// Definisikan tipe props khusus untuk `CustomButton`
type CustomButtonProps2 = {
  children: ReactNode;
  size: "small" | "medium" | "large";
  variant: "primary" | "secondary";
  onClick?: ButtonPropType<"onClick">;
  onFocus?: ButtonPropType<"onFocus">;
  onBlur?: ButtonPropType<"onBlur">;
  onMouseEnter?: ButtonPropType<"onMouseEnter">;
  onMouseLeave?: ButtonPropType<"onMouseLeave">;
  disabled?: ButtonPropType<"disabled">;
};

export const CustomButton2: React.FC<CustomButtonProps2> = ({
  children,
  size,
  ...rest
}) => {
  console.log(size);

  return <button {...rest}>{children}</button>;
};
export default CustomButton2;
