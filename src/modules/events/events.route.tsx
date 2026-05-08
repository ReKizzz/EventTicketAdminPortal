import { Icon } from "@chakra-ui/react";
import { paths } from "../../constants/paths";
import Events from "./view/Events";
import { CiCirclePlus } from "react-icons/ci";

export const EventsRoute = [
  {
    id: "events",
    path: paths.events,
    element: <Events />,
    loader: () => {
      return {
        breadcrumbs: [
          { label: "Dashboard", url: paths.dashboard },
          { label: "Event", url: paths.events },
          {
            label: (
              <Icon size={"md"} cursor={"pointer"}>
                <CiCirclePlus />
              </Icon>
            ),
            url: paths.userCreate,
          },
        ],
      };
    },
  },
];
