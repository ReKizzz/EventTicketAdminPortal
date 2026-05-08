import { Box, Card, Flex, Heading, Icon, Text } from "@chakra-ui/react";
import { BsTicketPerforated } from "react-icons/bs";

const TicketSoldCard = () => {
  return (
    <Card.Root width={"300px"} height={"160px"} borderRadius={"12px"}>
      <Card.Body>
        <Flex alignItems={"center"} justifyContent={"space-between"}>
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
            padding={"3px"}
            bg={"eventsSegmentTrackBg"}
            width={"32px"}
            height={"32px"}
            borderRadius={"l2"}
          >
            <Icon size={"md"} color={"eventsSegmentActiveLabel"}>
              <BsTicketPerforated />
            </Icon>
          </Box>
          <Box display={"flex"} alignItems={"center"} gap={"2px"}>
            <Icon size={"xs"}>
              <img src="/UpArrowBlue.svg" alt="" width={5} height={5} />
            </Icon>
            <Text
              textStyle={"xs"}
              fontWeight={"bold"}
              color={"eventsSegmentActiveLabel"}
            >
              12%
            </Text>
          </Box>
        </Flex>

        <Heading size={"md"} mt={"auto"} fontWeight={"bold"}>
          4,280
        </Heading>

        <Text textStyle={"xs"} color={"gray.500"}>
          Tickets Sold
        </Text>
      </Card.Body>
    </Card.Root>
  );
};

export default TicketSoldCard;
