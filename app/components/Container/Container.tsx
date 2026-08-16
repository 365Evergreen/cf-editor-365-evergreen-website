import styles from "./Container.module.css";

type ContainerProps = {
  size?: "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
};

export function Container({ size = "lg", children }: ContainerProps) {
  return (
    <div className={`${styles.container} ${styles[size]}`}>
      {children}
    </div>
  );
}
