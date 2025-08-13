import React from "react";
import type { ComponentType } from "react";

export function withPreserve3d<P extends { style?: React.CSSProperties }>(
  WrappedComponent: ComponentType<P>
): ComponentType<Omit<P, "style"> & { style?: React.CSSProperties }> {
  return function Preserve3dWrapper(props) {
    const { style, ...rest } = props;
    return (
      <WrappedComponent
        {...(rest as P)}
        style={{
          ...(style || {}),
          transformStyle: "preserve-3d",
        }}
      />
    );
  };
}
