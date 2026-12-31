import { lazy, Suspense, type ComponentProps } from "react";
const Parser = lazy(() => import("react-markdown"));
export default function Markdown(props: ComponentProps<typeof Parser>) {
  return (
    <Suspense fallback={<p>{props.children}</p>}>
      <Parser {...props} />
    </Suspense>
  );
}
