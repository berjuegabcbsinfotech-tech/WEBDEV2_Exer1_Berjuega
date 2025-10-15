import React from "react";
import { Avatar, Badge, Stack } from "@mui/material";

// This is how you can create an icon like profile or Avatar Badge
export default function AvatarBadge (){
  return(
    // Stack is used to arrange the avatars horizontally with spacing
    <Stack sx={{justifyContent: "center"}} direction="row" spacing={5}>
        {/* Badge wraps the Avatar and shows a number or indicator */}
        <Badge badgeContent={3} color="primary">
          <Avatar alt="user" src="https://th.bing.com/th/id/OIP.Y7tCGqOI29slyvJ7Mqu69gHaEK?w=285&h=180&c=7&r=0&o=7&cb=12&dpr=1.1&pid=1.7&rm=3"/>
        </Badge>

        <Badge badgeContent={6} color="secondary">
          <Avatar alt="user" src="https://th.bing.com/th/id/OIP.1xZ9nITKtSQslruVuRvgYgHaHk?w=162&h=150&c=6&o=7&cb=12&dpr=1.1&pid=1.7&rm=3"/>
        </Badge>
    </Stack>
  );
}
