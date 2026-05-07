import { keys } from "@/constants/config";
import { getData } from "@/helpers/localStorage";
import { Avatar, Flex, Text } from "@chakra-ui/react";

const fontInter =
  '"Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif';

const Account = () => {
  const user = getData(keys.USER) as
    | Record<string, string | undefined>
    | undefined
    | null;

  const email = user?.email ?? "";
  const displayName =
    (typeof user?.name === "string" && user.name) ||
    (email ? email.split("@")[0] : "Admin");
  const roleLabel =
    (typeof user?.role === "string" && user.role) || "Administrator";

  return (
    <Flex align="center" gap="10px" fontFamily={fontInter}>
      <Avatar.Root size="sm" bg="layoutAvatarAccentBg" color="white">
        <Avatar.Fallback name={displayName} />
        <Avatar.Image />
      </Avatar.Root>
      <Flex direction="column" gap={0}>
        <Text
          fontSize="12px"
          fontWeight="semibold"
          lineHeight="18px"
          color="layoutNavFg"
          whiteSpace="nowrap"
          maxW="140px"
          overflow="hidden"
          textOverflow="ellipsis"
        >
          {displayName}
        </Text>
        <Text
          fontSize="10px"
          fontWeight="medium"
          lineHeight="15px"
          color="layoutHeaderMutedFg"
          whiteSpace="nowrap"
        >
          {roleLabel}
        </Text>
      </Flex>
    </Flex>
  );
};

export default Account;
