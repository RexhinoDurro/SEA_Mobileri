import styles from "./faq.module.css";

/** Questions as a hairline list of native disclosures. Works without JavaScript. */
export function FaqList({ items, className = "" }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <div className={`border-t border-ink ${className}`}>
      {items.map((item) => (
        <details key={item.q} className={`faq ${styles.item}`}>
          <summary className={`type-h3 ${styles.summary}`}>
            <span className={styles.question}>{item.q}</span>
            <span aria-hidden="true" className={styles.plus}>
              <span className={styles.bar} />
              <span className={styles.bar} />
            </span>
          </summary>
          <div className={styles.answer}>
            <p className="type-lead max-w-[60ch] text-muted">{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
