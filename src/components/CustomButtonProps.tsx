import React, { ComponentPropsWithoutRef, ReactNode } from "react";

// 1st way: Menggunakan ComponentPropsWithoutRef
interface CustomButtonProps extends ComponentPropsWithoutRef<"button"> {
  children: ReactNode; // Konten yang akan ditampilkan di dalam button
  size: "small" | "medium" | "large"; // Ukuran button
  variant: "primary" | "secondary"; // Tipe button (warna, gaya)
}

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  size,
  variant,
  onClick,
  ...rest
}) => {
  console.log(size); // Tampilkan ukuran button
  console.log(variant); // Tampilkan tipe button
  return (
    <button onClick={onClick} {...rest}>
      {children}
    </button>
  );
};
export default CustomButton;
