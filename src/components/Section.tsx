type Props = {
  title: string;
  id?: string;
  /** Optional link or control shown on the right of the section title. */
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

/** A page section: one divider above it, the same spacing on every page. */
export default function Section({ title, id, action, className = "", children }: Props) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="section-header">
        <h2 className="section-label">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
