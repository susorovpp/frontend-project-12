import { NavLink } from "@mantine/core";

export const ChannelItem = ({ name, onClick }) => {
  return (
    <NavLink
      component="button"
      type="button"
      label={`# ${name}`}
      onClick={onClick}
      variant="filled"
      style={{ cursor: "pointer" }}
    />
  );
};
