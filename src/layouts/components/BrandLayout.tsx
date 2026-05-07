import DarkModeToggle from "@/components/DarkModeToggle";
import {
  CloseButton,
  Drawer,
  Portal,
  Box,
  Stack,
  For,
  Text,
  Flex,
  Image,
} from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { navigationlists, type NavItem } from "../defaultPaths";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import Logout from "@/components/Logout";
import Account from "@/components/Account";
import { useAppAbility } from "@/ability/AppAbilityProvider";
import { SidebarSquircleToggle } from "./SidebarToggleButton";

function isSegmentActive(pathname: string, segment: string) {
  if (pathname === "/" && segment === "dashboard") {
    return true;
  }
  return pathname.startsWith(`/${segment}`);
}

function NavItemRow(props: {
  item: NavItem;
  pathname: string;
  onNavigate: (segment: string) => void;
  compact?: boolean;
}) {
  const { item, pathname, onNavigate, compact = false } = props;
  const active = isSegmentActive(pathname, item.segment);

  return (
    <Box
      as="button"
      type="button"
      border="none"
      w={compact ? "full" : undefined}
      textAlign={compact ? "center" : "start"}
      mx={compact ? "8px" : "12px"}
      px={compact ? "0" : "14px"}
      py={compact ? "10px" : "12px"}
      cursor="pointer"
      display="flex"
      justifyContent={compact ? "center" : "start"}
      alignItems="center"
      gap={compact ? "0" : "10px"}
      borderRadius="8px"
      bg={active ? "layoutNavActiveBg" : "transparent"}
      color={active ? "layoutNavActiveFg" : "layoutNavFg"}
      fontWeight={active ? "semibold" : "medium"}
      transition="background 0.15s ease"
      title={compact ? item.title : undefined}
      aria-label={item.title}
      _hover={{
        bg: active ? "layoutNavActiveBg" : "layoutNavHoverBg",
      }}
      onClick={() => onNavigate(item.segment)}
    >
      <Box opacity={active ? 1 : 0.85}>{item.icon}</Box>
      {!compact && <Text fontSize="15px">{item.title}</Text>}
    </Box>
  );
}

const BrandLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const ability = useAppAbility();
  const [isOpen, setIsOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const visibleNav = useMemo(
    () =>
      navigationlists.filter(
        (item) =>
          !item.requiredPermission ||
          ability.can("execute", item.requiredPermission),
      ),
    [ability],
  );

  const handleNavigation = (segment: string) => {
    navigate(`/${segment}`);
    setIsOpen(false);
  };

  return (
    <Flex minH="100vh" bg="layoutShellBg">
      <Flex
        display={{ base: "none", lg: "flex" }}
        direction="column"
        w={sidebarCollapsed ? "72px" : "260px"}
        flexShrink={0}
        transition="width 0.2s ease"
        overflow="hidden"
        bg="layoutSidebarBg"
        borderRightWidth="1px"
        borderColor="layoutSidebarBorder"
        pt={sidebarCollapsed ? "20px" : "28px"}
        pb="24px"
      >
        {!sidebarCollapsed ? (
          <Flex
            pb="22px"
            mb="18px"
            mx="26px"
            borderBottomWidth="1px"
            borderColor="layoutSidebarBorder"
            align="center"
            justify="space-between"
            gap="12px"
          >
            <Flex align="center" gap="12px" minW={0} flex={1}>
              <Image
                src="/images/host-logo.png"
                alt=""
                boxSize="36px"
                rounded="full"
                objectFit="cover"
                flexShrink={0}
              />
              <Stack gap={0} minW={0}>
                <Text
                  fontSize="15px"
                  fontWeight="semibold"
                  lineHeight="1.25"
                  color="layoutNavFg"
                  whiteSpace="nowrap"
                  overflow="hidden"
                  textOverflow="ellipsis"
                >
                  Inno E-Ticket
                </Text>
                <Text
                  fontSize="10px"
                  fontWeight="semibold"
                  lineHeight="1.25"
                  letterSpacing="0.06em"
                  color="layoutHeaderMutedFg"
                  textTransform="uppercase"
                >
                  Host Console
                </Text>
              </Stack>
            </Flex>
            <SidebarSquircleToggle
              aria-label="Collapse sidebar"
              onClick={() => setSidebarCollapsed(true)}
            >
              <LuChevronLeft />
            </SidebarSquircleToggle>
          </Flex>
        ) : (
          <Flex
            pb="22px"
            mb="18px"
            px="18px"
            borderBottomWidth="1px"
            borderColor="layoutSidebarBorder"
            align="center"
            justify="center"
          >
            <SidebarSquircleToggle
              aria-label="Expand sidebar"
              onClick={() => setSidebarCollapsed(false)}
            >
              <LuChevronRight />
            </SidebarSquircleToggle>
          </Flex>
        )}

        <Stack gap="4px">
          <For each={visibleNav}>
            {(item, index) => (
              <NavItemRow
                key={index}
                item={item}
                pathname={location.pathname}
                onNavigate={handleNavigation}
                compact={sidebarCollapsed}
              />
            )}
          </For>
        </Stack>
      </Flex>

      <Flex direction="column" flex="1" minW={0}>
        <Flex
          as="header"
          h="70px"
          flexShrink={0}
          px="24px"
          bg="layoutHeaderBg"
          borderBottomWidth="1px"
          borderColor="layoutHeaderBorder"
          align="center"
          justify="space-between"
        >
          <Box display={{ base: "block", lg: "none" }}>
            <Drawer.Root
              placement="start"
              open={isOpen}
              onOpenChange={(e) => setIsOpen(e.open)}
            >
              <Drawer.Trigger asChild>
                <SidebarSquircleToggle aria-label="Open navigation menu">
                  <LuChevronRight />
                </SidebarSquircleToggle>
              </Drawer.Trigger>
              <Portal>
                <Drawer.Backdrop />
                <Drawer.Positioner>
                  <Drawer.Content
                    bg="layoutSidebarBg"
                    borderRightWidth="1px"
                    borderColor="layoutSidebarBorder"
                  >
                    <Drawer.Header borderBottomWidth="1px">
                      <Flex align="center" gap="12px">
                        <Image
                          src="/images/host-logo.png"
                          alt=""
                          boxSize="36px"
                          rounded="full"
                          objectFit="cover"
                        />
                        <Stack gap={0}>
                          <Drawer.Title>Inno E-Ticket</Drawer.Title>
                          <Text
                            fontSize="10px"
                            fontWeight="semibold"
                            letterSpacing="0.06em"
                            color="layoutHeaderMutedFg"
                            textTransform="uppercase"
                          >
                            Host Console
                          </Text>
                        </Stack>
                      </Flex>
                    </Drawer.Header>
                    <Drawer.Body p="8px">
                      <Stack gap="4px">
                        <For each={visibleNav}>
                          {(item, index) => (
                            <NavItemRow
                              key={index}
                              item={item}
                              pathname={location.pathname}
                              onNavigate={handleNavigation}
                            />
                          )}
                        </For>
                      </Stack>
                    </Drawer.Body>
                    <Drawer.CloseTrigger asChild>
                      <CloseButton size="sm" aria-label="Close menu" />
                    </Drawer.CloseTrigger>
                  </Drawer.Content>
                </Drawer.Positioner>
              </Portal>
            </Drawer.Root>
          </Box>

          <Box display={{ base: "none", lg: "block" }} flex={1} />

          <Flex align="center" gap="10px">
            <Account />
            <DarkModeToggle />
            <Logout />
          </Flex>
        </Flex>

        <Box flex="1" bg="pageBg" overflow="auto">
          <Outlet />
        </Box>
      </Flex>
    </Flex>
  );
};

export default BrandLayout;
