// import { Breadcrumb } from "@/components/BreadCrumb";
import TicketSoldCard from "@/components/EventStatusCard";
import GrossRevenueCard from "@/components/GrossRevenueCard";
import HostANewEventCard from "@/components/HostANewEventCard";
import UpComingPeak from "@/components/UpComingPeak";
import {
  Box,
  Button,
  Container,
  Flex,
  For,
  Heading,
  SegmentGroup,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import { LuSlidersHorizontal } from "react-icons/lu";

const SEGMENTS = ["All Events", "Active", "Drafts"] as const;

const Events = () => {
  const [activeTab, setActiveTab] = useState<string>("All Events");

  return (
    <Container>
      {/* <Breadcrumb /> */}
      <Heading size="2xl" mt={"6"}>
        Events
      </Heading>
      <Flex
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap="16px"
      >
        <Text textStyle={"xs"} color={"gray.600"}>
          Manage and monitor your upcoming and past productions.
        </Text>

        <Flex alignItems="center" gap="12px">
          <SegmentGroup.Root
            value={activeTab}
            onValueChange={(e) => setActiveTab(e.value ?? "All Events")}
            bg="eventsSegmentTrackBg"
            boxShadow="none"
            p="1"
          >
            <SegmentGroup.Indicator bg="eventsSegmentIndicatorBg" shadow="sm" />
            <For each={[...SEGMENTS]}>
              {(item) => (
                <SegmentGroup.Item
                  key={item}
                  value={item}
                  color="eventsSegmentInactiveLabel"
                  fontWeight="medium"
                  _checked={{
                    color: "eventsSegmentActiveLabel",
                    fontWeight: "bold",
                  }}
                >
                  <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
                  <SegmentGroup.ItemHiddenInput />
                </SegmentGroup.Item>
              )}
            </For>
          </SegmentGroup.Root>

          <Button
            variant="outline"
            size="sm"
            borderRadius="l2"
            borderColor={{ base: "gray.300", _dark: "gray.600" }}
            bg={{ base: "white", _dark: "gray.900" }}
            color={{ base: "gray.900", _dark: "gray.100" }}
            fontWeight="bold"
          >
            <LuSlidersHorizontal />
            Filters
          </Button>
        </Flex>
      </Flex>
      <Box mt={"6"}>
        <Flex gap={"16px"}>
          <Box display={"flex"} justifyContent={"space-between"} gap={"16px"}>
            <TicketSoldCard />
            <GrossRevenueCard />
          </Box>
          <UpComingPeak />
        </Flex>
      </Box>
      {/** Start Host Event Section **/}
      <Box mt={"10"}>
        <HostANewEventCard />
      </Box>
    </Container>
  );
};

export default Events;
