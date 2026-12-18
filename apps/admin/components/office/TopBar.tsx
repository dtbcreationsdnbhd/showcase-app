import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";

import { signOut } from "@/app/login/actions";
import { cardBorder, iconButtonSx } from "@/lib/ui";

export default function TopBar() {
  return (
    <Stack
      component="header"
      direction="row"
      sx={{
        height: 64,
        flexShrink: 0,
        alignItems: "center",
        justifyContent: "flex-end",
        bgcolor: "background.paper",
        borderBottom: cardBorder,
        px: 3,
      }}
    >
      <form action={signOut}>
        <IconButton type="submit" aria-label="Sign out" sx={iconButtonSx}>
          <LogoutOutlinedIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </form>
    </Stack>
  );
}
