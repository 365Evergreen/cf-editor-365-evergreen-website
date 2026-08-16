import styles from "./Card.module.css";

type CardProps = {
  title: string;
  description?: string;
  href?: string;
  badge?: string;
  children?: React.ReactNode;
};

export function Card({ title, description, href, badge, children }: CardProps) {
  const content = (
    <>
      {badge && <span className={styles.badge}>{badge}</span>}
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {children && <div className={styles.body}>{children}</div>}
    </>
  );

  if (href) {
    return (
      <a href={href} className={styles.card}>
        {content}
      </a>
    );
  }

  return <div className={styles.card}>{content}</div>;
}
