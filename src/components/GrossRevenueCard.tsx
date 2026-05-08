import { Box, Card, Flex, Heading, Icon, Text } from "@chakra-ui/react";
import { MdOutlinePayments } from "react-icons/md";

const GrossRevenueCard = () => {
  return (
    <Card.Root width={"300px"} height={"160px"} borderRadius={"12px"}>
      <Card.Body>
        <Flex alignItems={"center"} justifyContent={"space-between"}>
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
            padding={"3px"}
            bg={"grossBgColor"}
            width={"32px"}
            height={"32px"}
            borderRadius={"l2"}
          >
            <Icon size={"md"} color={"grosscolor"}>
              <MdOutlinePayments />
            </Icon>
          </Box>
          <Box display={"flex"} alignItems={"center"} gap={"2px"}>
            <Icon size={"xs"}>
              <img src="/UpArrowGreen.svg" alt="" width={5} height={5} />
            </Icon>
            <Text textStyle={"xs"} fontWeight={"bold"} color={"grosscolor"}>
              8.4%
            </Text>
          </Box>
        </Flex>

        <Heading size={"md"} mt={"auto"} fontWeight={"bold"}>
          $142.5 MMK
        </Heading>

        <Text textStyle={"xs"} color={"gray.500"}>
          Gross Revenue
        </Text>
      </Card.Body>
    </Card.Root>
  );
};

export default GrossRevenueCard;
