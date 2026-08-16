import styles from "./Hero.module.css";

type HeroProps = {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
};

export function Hero({ title, subtitle, children }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && <div className={styles.actions}>{children}</div>}
      </div>
    </section>
  );
}
