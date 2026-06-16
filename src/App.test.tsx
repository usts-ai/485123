import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("framer-motion", () => {
  const React = require("react");

  const strip = (props: any) => {
    const {
      initial,
      animate,
      exit,
      transition,
      whileHover,
      whileTap,
      whileInView,
      viewport,
      layout,
      layoutId,
      onAnimationStart,
      onAnimationComplete,
      ...rest
    } = props ?? {};
    return rest;
  };

  const passthrough =
    (Tag: any) =>
    React.forwardRef(({ children, ...props }: any, ref: any) =>
      React.createElement(Tag, { ref, ...strip(props) }, children)
    );

  const motionProxy = new Proxy(
    {},
    {
      get: (_t, key: string) => {
        const tag = typeof key === "string" ? key : "div";
        return passthrough(tag);
      },
    }
  );

  const fakeValue = {
    get: () => 0,
    set: () => undefined,
  };

  return {
    __esModule: true,
    motion: motionProxy,
    AnimatePresence: ({ children }: any) => React.createElement(React.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: fakeValue }),
    useMotionValue: () => fakeValue,
    useSpring: (_v: any) => fakeValue,
    useTransform: (_v: any) => fakeValue,
    useMotionValueEvent: () => undefined,
  };
});

test("affiche le titre VocaPulse", () => {
  render(<App />);
  expect(screen.getAllByText("VocaPulse").length).toBeGreaterThan(0);
});
