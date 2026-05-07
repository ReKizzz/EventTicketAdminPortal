"use client";

import { IconButton } from "@chakra-ui/react";
import type { ComponentProps } from "react";
import * as React from "react";

type IconButtonProps = ComponentProps<typeof IconButton>;

/**
 * Figma-aligned squircle toggle: light fill, hairline border, ~36px hit target.
 */
export const SidebarSquircleToggle = React.forwardRef<
  HTMLButtonElement,
  IconButtonProps
>(function SidebarSquircleToggle(props, ref) {
  const { children, ...rest } = props;

  return (
    <IconButton
      ref={ref}
      variant="ghost"
      fontSize="18px"
      bg="layoutSidebarToggleBg"
      borderWidth="1px"
      borderColor="layoutSidebarToggleBorder"
      color="layoutSidebarToggleIconFg"
      rounded="10px"
      boxSize="36px"
      minW="36px"
      flexShrink={0}
      _hover={{
        bg: "layoutNavHoverBg",
        borderColor: "layoutSidebarBorder",
      }}
      _active={{
        bg: "layoutNavHoverBg",
      }}
      {...rest}
    >
      {children}
    </IconButton>
  );
});
