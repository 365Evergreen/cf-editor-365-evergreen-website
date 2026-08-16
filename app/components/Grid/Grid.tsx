import styles from "./Grid.module.css";

type GridProps = {
  columns?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
  children: React.ReactNode;
};

export function Grid({ columns = 3, gap = "md", children }: GridProps) {
  return (
    <div className={`${styles.grid} ${styles[`col-${columns}`]} ${styles[`gap-${gap}`]}`}>
      {children}
    </div>
  );
}
