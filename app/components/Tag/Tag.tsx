import styles from "./Tag.module.css";

type TagProps = {
  label: string;
  onRemove?: () => void;
};

export function Tag({ label, onRemove }: TagProps) {
  return (
    <span className={styles.tag}>
      {label}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className={styles.remove}
          aria-label={`Remove ${label}`}
        >
          ×
        </button>
      )}
    </span>
  );
}
