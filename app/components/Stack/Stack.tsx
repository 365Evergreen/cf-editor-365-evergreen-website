import styles from "./Stack.module.css";

type StackProps = {
  direction?: "row" | "column";
  gap?: "none" | "sm" | "md" | "lg" | "xl";
  align?: "start" | "center" | "end" | "stretch";
  children: React.ReactNode;
};

export function Stack({
  direction = "column",
  gap = "md",
  align = "stretch",
  children,
}: StackProps) {
  return (
    <div
      className={`${styles.stack} ${styles[direction]} ${styles[`gap-${gap}`]} ${styles[`align-${align}`]}`}
    >
      {children}
    </div>
  );
}
