import type { ComponentProps } from "react";
import MDXComponents from "@theme-original/MDXComponents";

function AccessibleTable(props: ComponentProps<"table">) {
  return (
    <div
      className="tableScroll"
      role="region"
      aria-label="Scrollable data table"
      tabIndex={0}
    >
      <table {...props} />
    </div>
  );
}

export default {
  ...MDXComponents,
  table: AccessibleTable,
};
