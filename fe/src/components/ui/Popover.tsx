import Tippy, { type TippyProps } from "@tippyjs/react";

import "tippy.js/animations/scale-subtle.css";
import "tippy.js/dist/tippy.css";

const defaultOptions: Partial<TippyProps> = {
  animation: "scale-subtle",
  arrow: false,
  delay: [120, 80],
  duration: [150, 120],
  interactive: true,
  hideOnClick: true,
  maxWidth: 360,
  offset: [0, 12],
  placement: "bottom-end",
  theme: "kinexi",
  trigger: "click",
};

function Popover(props: TippyProps) {
  return <Tippy {...defaultOptions} {...props} />;
}

export default Popover;
