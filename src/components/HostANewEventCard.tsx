import { Box, Card, Icon, Text } from "@chakra-ui/react";
import { HiOutlinePlusCircle } from "react-icons/hi";

const HostANewEventCard = () => {
  return (
    <Box>
      <Card.Root
        width={"392px"}
        height={"472px"}
        borderRadius={"12px"}
        bgColor={"secondary"}
        borderStyle={"dashed"}
        borderWidth={"2px"}
      >
        <Card.Body
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
            flexDirection={"column"}
            gap={"12px"}
          >
            <Card.Root
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
              width={"64px"}
              height={"64px"}
              borderRadius={"full"}
            >
              <Card.Body>
                <Icon size={"xl"} color={"primary"}>
                  <HiOutlinePlusCircle />
                </Icon>
              </Card.Body>
            </Card.Root>
            <Box width={"200px"} textAlign={"center"}>
              <Text fontWeight={"bold"} textStyle={"md"}>
                Host a new Event
              </Text>
              <Text textStyle={"xs"} color={"gray.500"}>
                Ready to launch something incredible? Start planning here.
              </Text>
            </Box>
          </Box>
        </Card.Body>
      </Card.Root>
    </Box>
  );
};

export default HostANewEventCard;
