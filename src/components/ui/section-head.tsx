import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  sub?: string;
  as?: "h1" | "h2";
  /**
   * center: title and line on the page's vertical axis (the few "moment" sections).
   * split: the title and its line stacked on the left, the one action on the right, both on the
   * bottom edge (working sections: categories, recent work, the steps).
   */
  align?: "center" | "split";
  children?: ReactNode;
};

export function SectionHead({ id, title, sub, as = "h2", align = "center", children }: Props) {
  const Tag = as;
  if (align === "split") {
    return (
      <div className="flex flex-col gap-x-6 gap-y-5 md:flex-row md:items-end md:justify-between">
        <div className="v3-mark">
          <Tag id={id} className={`${as === "h1" ? "type-h1" : "type-h2"} max-w-[20ch]`}>{title}</Tag>
          {sub ? <p className="type-lead mt-4 max-w-[52ch] text-muted">{sub}</p> : null}
        </div>
        {children ? <div className="shrink-0 md:pb-2">{children}</div> : null}
      </div>
    );
  }
  return (
    <div className="v3-mark v3-mark-center mx-auto max-w-[48rem] text-center">
      <Tag id={id} className={as === "h1" ? "type-h1" : "type-h2"}>{title}</Tag>
      {sub ? <p className="type-lead mx-auto mt-4 max-w-[52ch] text-muted">{sub}</p> : null}
      {children}
    </div>
  );
}
