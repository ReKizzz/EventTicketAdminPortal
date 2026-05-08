import {
  Avatar,
  AvatarGroup,
  Box,
  Card,
  Flex,
  Heading,
  Stack,
  Text,
} from "@chakra-ui/react";

const UpComingPeak = () => {
  const items = [
    {
      src: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd",
      name: "Uchiha Sasuke",
    },
    {
      src: "https://cdn.myanimelist.net/r/84x124/images/characters/7/284129.webp?s=a8998bf668767de58b33740886ca571c",
      name: "Baki Ani",
    },
    {
      src: "https://cdn.myanimelist.net/r/84x124/images/characters/9/105421.webp?s=269ff1b2bb9abe3ac1bc443d3a76e863",
      name: "Uchiha Chan",
    },
  ];

  return (
    <Card.Root
      width={"full"}
      height={"160px"}
      borderRadius={"12px"}
      bgColor={"upComingPeakBg"}
    >
      <Card.Body>
        <Heading color={"white"}>Upcoming Peak</Heading>
        <Text color={"gray.300"} textStyle={"sm"}>
          Electronic Beats Festival starts in 48h
        </Text>

        <Flex
          gap={"16px"}
          mt={"6"}
          alignItems={"center"}
          justifyContent={"flex-start"}
        >
          <Stack>
            <AvatarGroup size="lg" stacking="last-on-top">
              {items.map((item) => (
                <Avatar.Root key={item.name}>
                  <Avatar.Fallback name={item.name} />
                  <Avatar.Image src={item.src} />
                </Avatar.Root>
              ))}
              <Avatar.Root
                textStyle={"sm"}
                bgColor={"upComingPeakActiveCount"}
                color={"white"}
              >
                <Avatar.Fallback textStyle={"sm"}>+1.2k</Avatar.Fallback>
              </Avatar.Root>
            </AvatarGroup>
          </Stack>
          <Box>
            <Text color={"white"} textStyle={"sm"} fontWeight={"bold"}>
              92% Sold Out
            </Text>
          </Box>
        </Flex>
      </Card.Body>
    </Card.Root>
  );
};

export default UpComingPeak;
