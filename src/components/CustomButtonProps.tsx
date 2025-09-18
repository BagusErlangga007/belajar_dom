import styles from "./../style.module.scss";
import clsx from "clsx";
import React, { ReactNode, MouseEvent, FocusEvent, CSSProperties } from "react";

type CustomButtonProps = {
  children: ReactNode; // Konten yang ditampilkan di dalam button
  size: "small" | "medium" | "large"; // Ukuran button
  variant: "primary" | "secondary"; // Tipe button (warna dan gaya)
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  onFocus?: (e: FocusEvent<HTMLButtonElement>) => void;
  onBlur?: (e: FocusEvent<HTMLButtonElement>) => void;
  onMouseEnter?: (e: MouseEvent<HTMLButtonElement>) => void;
  onMouseLeave?: (e: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean; // Apakah button dinonaktifkan atau tidak
  className?: string; // Menambahkan custom class CSS ke button
  style?: CSSProperties; // Menambahkan style inline ke button
};

export const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  size,
  variant,
  className,
  ...rest
}) => {
  return (
    <button
      className={clsx(
        styles.button, // Style button dasar dari module SCSS
        styles[size], // Style yang bergantung pada ukuran button (`small`, `medium`, atau `large`)
        styles[variant], // Style yang bergantung pada tipe (`primary` atau `secondary`)
        className // Menggabungkan custom className jika diberikan
      )}
      {...rest} // Menggunakan `...rest` untuk mengaplikasikan props seperti `onClick`, `onFocus`, `style`, dll.
    >
      {children}
    </button>
  );
};
export default CustomButton;
